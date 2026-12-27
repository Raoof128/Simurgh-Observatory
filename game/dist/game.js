(()=>{var wi=(i,e,t,n=0,s=-.17,r=1)=>({name:i,x:e,z:t,yaw:n,pitch:s,lab:t<-3.7,fx:e-Math.sin(n),fz:t-Math.cos(n)*r}),tn={gate:wi("Gate overlook",-4,-4.22),rail:wi("Window rail",0,-6.1,0,.06),archive:wi("Receiver archive",4,-4.22),recorder:wi("Flight recorder",-5.75,-1,Math.PI/2),main:wi("Main console",0,1.45,0,-.09,1.5),orrery:wi("Orrery",5.75,-1,-Math.PI/2),fuel:wi("Fuel pumps",-6,5,Math.PI),plane:wi("Aircraft",0,5.4,Math.PI,.08),rover:wi("Service rover",4.6,4.85,Math.PI)};function Mu(i,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","glass"];switch(i){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let n=["rail","orrery","plane","fuel"].find(s=>!t.has(s));return[n||null,"Shift complete",n?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",n==="rail"?"glass":n?"hangar":"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function Xr(i,e){return!e||tn[i].lab===(e==="rail")}var bu="You\u2019re the engineer on call. A rogue courier has taken the last dispatch slot. Find Vega and get the next shift\u2019s report home.",qi={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a little bell. I offered to fix it once."},fuel:{title:"Open mic",body:"I pulled the old pump recordings for my sister. On the day Mum died, the pumps were quiet for eleven minutes. You can hear a little bell moving across the deck, stopping every few steps."},orrery:{title:"First orbit",body:"There\u2019s a groove around the model where Vega dragged one foot while I was teaching her to walk. I got called away halfway through her first lap. When I came back she\u2019d done six."},rail:{title:"The owner\u2019s request",body:"My sister wants eleven minutes of pump audio sent home for Mum\u2019s memorial. She filed it as C. Vesper said yes before I could tell her who clears a flight."}},us={title:"At her own pace",body:"With B safely home, we play C here by the window. Between each little chime I can hear a foot scrape, then lift clean off the deck. \u201CShe said if I ever lost sight of her, I could follow the bell,\u201D Vega says. \u201CMay I record that for your sister?\u201D"};var qp=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],Yp=`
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
  </svg>`;function ds(i,e,t){let n=document.createElementNS(i.namespaceURI,e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return i.append(n),n}function Zp(i,e,t,n,s){return e?"Sealed":i===t?i===n?"Objective \xB7 Here":"Objective":i===n?"You are here":s.has(i)?i==="plane"?"Fly \xB7 Log read":"Log read":i==="plane"?"Fly + log":qi[i]?"Flight log":tn[i].lab?"Lab":i==="rover"?"Hangar":"Gallery"}function Eu(i,{player:e,yaw:t,target:n,near:s,found:r,breach:o,jump:a}){let c=document.createElement("div");c.className="deck-chart";let l=document.createElement("div");l.className="chart-face",l.innerHTML=Yp;let h=l.querySelector("svg");o&&ds(h,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let u=document.createElement("div");u.className="chart-index",qp.forEach(([x,m,p],E)=>{let{name:_,fx:v,fz:y}=tn[x],b=document.createElement("button");b.type="button",b.dataset.jump=x,b.disabled=!Xr(x,o);let F=b.disabled?"sealed":x===n?"target":x===s?"here":"";b.className=(m<0?"port ":"starboard ")+F,b.style.top=(p+9)/24*100+"%";let C=document.createElement("span");C.textContent=String(E+1).padStart(2,"0"),C.setAttribute("aria-hidden","true");let S=document.createElement("small");S.textContent=Zp(x,b.disabled,n,s,r),b.append(C,_,S),b.addEventListener("click",()=>a(x)),u.append(b);let M=ds(h,"g",{class:"chart-pin "+F}),w=m*Math.max(2,8.85-Math.abs(p-y));ds(M,"path",{class:"chart-leader",d:`M${v} ${y}H${w}L${m*8.85} ${p}H${m*10.4}`}),ds(M,"circle",{cx:v,cy:y,r:.65}),ds(M,"text",{x:v,y:y+.24,"text-anchor":"middle"}).textContent=E+1,b.disabled||(ds(M,"circle",{cx:v,cy:y,r:1.18,fill:"transparent",stroke:"none"}),M.addEventListener("click",()=>b.click()),b.onfocus=b.onpointerenter=()=>M.classList.add("lit"),b.onblur=b.onpointerleave=()=>M.classList.remove("lit"))}),ds(h,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let f=document.createElement("div");f.className="chart-key";let d=document.createElement("span");d.textContent="You";let g=document.createElement("span");g.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(g.className="sealed"),f.append(d,g),c.append(l,u,f),i.replaceChildren(c)}function Su(i,e,t,n){let s=(r,o,a)=>[r+"   /   "+tn[t].name,o,a];if(e==="recorder")return s("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return s("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return s("06","Open the return crossing","Answer Vesper at the window intercom.");switch(i.scene){case"gate":return s("04","Predict the delivery","Which gate will make room for report B?");case"trace":return s("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return s("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return s("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?s("Log "+(n.size+1).toString().padStart(2,"0"),"Read the flight logs",n.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return s("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return s("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return s("01","Check the timing","Try cancelling A before and after release.")}}function Al(i,e,t){return i?i==="main"&&i===e?"Use console":i==="rail"&&t==="rail"?"Answer intercom":i==="rover"&&t===i?"Wire the rover":i==="recorder"&&t===i?"Check recorder":tn[i].name:""}var ju=0,uh=1,Qu=2;var Ro=1,ed=2,_i=3,Li=0,$t=1,Jt=2,Ni=0,vs=1,Co=2,dh=3,fh=4,td=5,ts=100,nd=101,id=102,sd=103,rd=104,od=200,ad=201,cd=202,ld=203,Aa=204,Ra=205,hd=206,ud=207,dd=208,fd=209,pd=210,md=211,gd=212,xd=213,vd=214,tc=0,nc=1,ic=2,ys=3,sc=4,rc=5,oc=6,ac=7,cc=0,yd=1,_d=2,Bi=0,Md=1,bd=2,Ed=3,Sd=4,wd=5,lc=6,Td=7;var ph=300,Is=301,Ps=302,hc=303,uc=304,Io=306,bt=1e3,es=1001,Ca=1002,Mn=1003,Ad=1004;var Po=1005;var gt=1006,dc=1007;var Rt=1008;var oi=1009,mh=1010,gh=1011,Mr=1012,fc=1013,rs=1014,ai=1015,Mi=1016,pc=1017,mc=1018,br=1020,xh=35902,vh=35899,yh=1021,_h=1022,Wn=1023,hr=1026,Er=1027,gc=1028,xc=1029,Mh=1030,vc=1031;var yc=1033,Lo=33776,Do=33777,Uo=33778,Fo=33779,_c=35840,Mc=35841,bc=35842,Ec=35843,Sc=36196,wc=37492,Tc=37496,Ac=37808,Rc=37809,Cc=37810,Ic=37811,Pc=37812,Lc=37813,Dc=37814,Uc=37815,Fc=37816,Nc=37817,Bc=37818,Oc=37819,zc=37820,kc=37821,Hc=36492,Vc=36494,Gc=36495,Wc=36283,Xc=36284,qc=36285,Yc=36286;var so=2300,Ia=2301,Ta=2302,eh=2400,th=2401,nh=2402;var Rd=3200,Cd=3201;var Zc=0,Id=1,Oi="",Mt="srgb",_s="srgb-linear",ro="linear",dt="srgb";var xs=7680;var ih=519,Pd=512,Ld=513,Dd=514,bh=515,Ud=516,Fd=517,Nd=518,Bd=519,sh=35044,No=35048;var Eh="300 es",si=2e3,oo=2001;var Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wu=1234567,eo=Math.PI/180,ur=180/Math.PI;function Ls(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Sh(i,e){return(i%e+e)%e}function Jp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function $p(i,e,t){return i!==e?(t-i)/(e-i):0}function to(i,e,t){return(1-t)*i+t*e}function Kp(i,e,t,n){return to(i,e,1-Math.exp(-t*n))}function jp(i,e=1){return e-Math.abs(Sh(i,e*2)-e)}function Qp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function em(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function tm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function nm(i,e){return i+Math.random()*(e-i)}function im(i){return i*(.5-Math.random())}function sm(i){i!==void 0&&(wu=i);let e=wu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rm(i){return i*eo}function om(i){return i*ur}function am(i){return(i&i-1)===0&&i!==0}function cm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function lm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function un(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var rt={DEG2RAD:eo,RAD2DEG:ur,generateUUID:Ls,clamp:nt,euclideanModulo:Sh,mapLinear:Jp,inverseLerp:$p,lerp:to,damp:Kp,pingpong:jp,smoothstep:Qp,smootherstep:em,randInt:tm,randFloat:nm,randFloatSpread:im,seededRandom:sm,degToRad:rm,radToDeg:om,isPowerOfTwo:am,ceilPowerOfTwo:cm,floorPowerOfTwo:lm,setQuaternionFromProperEuler:hm,normalize:un,denormalize:cr},ye=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,E=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let y=Math.sqrt(_),b=Math.atan2(y,p*E);m=Math.sin(m*b)/y,a=Math.sin(a*b)/y}let v=a*E;if(c=c*m+f*v,l=l*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rl.copy(this).projectOnVector(e),this.sub(Rl)}reflect(e){return this.sub(Rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rl=new G,Tu=new Ln,Ke=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],E=s[1],_=s[4],v=s[7],y=s[2],b=s[5],F=s[8];return r[0]=o*x+a*E+c*y,r[3]=o*m+a*_+c*b,r[6]=o*p+a*v+c*F,r[1]=l*x+h*E+u*y,r[4]=l*m+h*_+u*b,r[7]=l*p+h*v+u*F,r[2]=f*x+d*E+g*y,r[5]=f*m+d*_+g*b,r[8]=f*p+d*v+g*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Cl.makeScale(e,t)),this}rotate(e){return this.premultiply(Cl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cl=new Ke;function wh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Od(){let i=ao("canvas");return i.style.display="block",i}var Au={};function dr(i){i in Au||(Au[i]=!0,console.warn(i))}function zd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ru=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cu=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function um(){let i={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return dr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return dr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_s]:{primaries:e,whitePoint:n,transfer:ro,toXYZ:Ru,fromXYZ:Cu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Ru,fromXYZ:Cu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),i}var at=um();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Js,Pa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Js===void 0&&(Js=ao("canvas")),Js.width=e.width,Js.height=e.height;let s=Js.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Js}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ao("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dm=0,fr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Ls(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Il(s[o].image)):r.push(Il(s[o]))}else r=Il(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fm=0,Pl=new G,dn=class i extends Di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=es,s=es,r=gt,o=Rt,a=Wn,c=oi,l=i.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Ls(),this.name="",this.source=new fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pl).x}get height(){return this.source.getSize(Pl).y}get depth(){return this.source.getSize(Pl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bt:e.x=e.x-Math.floor(e.x);break;case es:e.x=e.x<0?0:1;break;case Ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bt:e.y=e.y-Math.floor(e.y);break;case es:e.y=e.y<0?0:1;break;case Ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=ph;dn.DEFAULT_ANISOTROPY=1;var lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(d+1)/2,y=(p+1)/2,b=(h+f)/4,F=(u+x)/4,C=(g+m)/4;return _>v&&_>y?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=F/n):v>y?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=C/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=F/r,s=C/r),this.set(n,s,r,t),this}let E=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-x)/E,this.z=(f-h)/E,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},La=class extends Di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new dn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends La{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},co=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Da=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qr),ra.subVectors(this.max,qr),$s.subVectors(e.a,qr),Ks.subVectors(e.b,qr),js.subVectors(e.c,qr),Yi.subVectors(Ks,$s),Zi.subVectors(js,Ks),fs.subVectors($s,js);let t=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-fs.z,fs.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,fs.z,0,-fs.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-fs.y,fs.x,0];return!Ll(t,$s,Ks,js,ra)||(t=[1,0,0,0,1,0,0,0,1],!Ll(t,$s,Ks,js,ra))?!1:(oa.crossVectors(Yi,Zi),t=[oa.x,oa.y,oa.z],Ll(t,$s,Ks,js,ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new G,new G,new G,new G,new G,new G,new G,new G],ti=new G,sa=new xi,$s=new G,Ks=new G,js=new G,Yi=new G,Zi=new G,fs=new G,qr=new G,ra=new G,oa=new G,ps=new G;function Ll(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ps.fromArray(i,r);let a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),c=e.dot(ps),l=t.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var pm=new xi,Yr=new G,Dl=new G,vi=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):pm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yr.subVectors(e,this.center);let t=Yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Yr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yr.copy(e.center).add(Dl)),this.expandByPoint(Yr.copy(e.center).sub(Dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ai=new G,Ul=new G,aa=new G,Ji=new G,Fl=new G,ca=new G,Nl=new G,Ua=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ul.copy(e).add(t).multiplyScalar(.5),aa.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(Ul);let r=e.distanceTo(t)*.5,o=-this.direction.dot(aa),a=Ji.dot(this.direction),c=-Ji.dot(aa),l=Ji.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ul).addScaledVector(aa,f),d}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,s,r){Fl.subVectors(t,e),ca.subVectors(n,e),Nl.crossVectors(Fl,ca);let o=this.direction.dot(Nl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,e);let c=a*this.direction.dot(ca.crossVectors(Ji,ca));if(c<0)return null;let l=a*this.direction.dot(Fl.cross(Ji));if(l<0||c+l>o)return null;let h=-a*Ji.dot(Nl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Qs.setFromMatrixColumn(e,0).length(),r=1/Qs.setFromMatrixColumn(e,1).length(),o=1/Qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mm,e,gm)}lookAt(e,t,n){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),$i.crossVectors(n,In),$i.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),$i.crossVectors(n,In)),$i.normalize(),la.crossVectors(In,$i),s[0]=$i.x,s[4]=la.x,s[8]=In.x,s[1]=$i.y,s[5]=la.y,s[9]=In.y,s[2]=$i.z,s[6]=la.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],E=n[3],_=n[7],v=n[11],y=n[15],b=s[0],F=s[4],C=s[8],S=s[12],M=s[1],w=s[5],T=s[9],R=s[13],P=s[2],D=s[6],U=s[10],I=s[14],L=s[3],z=s[7],k=s[11],H=s[15];return r[0]=o*b+a*M+c*P+l*L,r[4]=o*F+a*w+c*D+l*z,r[8]=o*C+a*T+c*U+l*k,r[12]=o*S+a*R+c*I+l*H,r[1]=h*b+u*M+f*P+d*L,r[5]=h*F+u*w+f*D+d*z,r[9]=h*C+u*T+f*U+d*k,r[13]=h*S+u*R+f*I+d*H,r[2]=g*b+x*M+m*P+p*L,r[6]=g*F+x*w+m*D+p*z,r[10]=g*C+x*T+m*U+p*k,r[14]=g*S+x*R+m*I+p*H,r[3]=E*b+_*M+v*P+y*L,r[7]=E*F+_*w+v*D+y*z,r[11]=E*C+_*T+v*U+y*k,r[15]=E*S+_*R+v*I+y*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],E=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,_=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,v=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,y=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,b=t*E+n*_+s*v+r*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/b;return e[0]=E*F,e[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*F,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*F,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*F,e[4]=_*F,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*F,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*F,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*F,e[8]=v*F,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*p-t*u*p)*F,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*F,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*F,e[12]=y*F,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*F,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*F,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,E=c*l,_=c*h,v=c*u,y=n.x,b=n.y,F=n.z;return s[0]=(1-(x+p))*y,s[1]=(d+v)*y,s[2]=(g-_)*y,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(f+p))*b,s[6]=(m+E)*b,s[7]=0,s[8]=(g+_)*F,s[9]=(m-E)*F,s[10]=(1-(f+x))*F,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Qs.set(s[0],s[1],s[2]).length(),o=Qs.set(s[4],s[5],s[6]).length(),a=Qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ni.copy(this);let l=1/r,h=1/o,u=1/a;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,t.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=si,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===si)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===oo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=si,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===si)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===oo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qs=new G,ni=new it,mm=new G(0,0,0),gm=new G(1,1,1),$i=new G,la=new G,In=new G,Iu=new it,Pu=new Ln,En=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Iu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Iu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var lo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xm=0,Lu=new G,er=new Ln,Ri=new it,ha=new G,Zr=new G,vm=new G,ym=new Ln,Du=new G(1,0,0),Uu=new G(0,1,0),Fu=new G(0,0,1),Nu={type:"added"},_m={type:"removed"},tr={type:"childadded",child:null},Bl={type:"childremoved",child:null},Zt=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new En,n=new Ln,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new Ke}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.multiply(er),this}rotateOnWorldAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.premultiply(er),this}rotateX(e){return this.rotateOnAxis(Du,e)}rotateY(e){return this.rotateOnAxis(Uu,e)}rotateZ(e){return this.rotateOnAxis(Fu,e)}translateOnAxis(e,t){return Lu.copy(e).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Du,e)}translateY(e){return this.translateOnAxis(Uu,e)}translateZ(e){return this.translateOnAxis(Fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ha.copy(e):ha.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Zr,ha,this.up):Ri.lookAt(ha,Zr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Ri),this.quaternion.premultiply(er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nu),tr.child=e,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_m),Bl.child=e,this.dispatchEvent(Bl),Bl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nu),tr.child=e,this.dispatchEvent(tr),tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,e,vm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,ym,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Zt.DEFAULT_UP=new G(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new G,Ci=new G,Ol=new G,Ii=new G,nr=new G,ir=new G,Bu=new G,zl=new G,kl=new G,Hl=new G,Vl=new lt,Gl=new lt,Wl=new lt,Qi=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ii.subVectors(e,t),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ii.subVectors(s,t),Ci.subVectors(n,t),Ol.subVectors(e,t);let o=ii.dot(ii),a=ii.dot(Ci),c=ii.dot(Ol),l=Ci.dot(Ci),h=Ci.dot(Ol),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ii.x),c.addScaledVector(o,Ii.y),c.addScaledVector(a,Ii.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Vl.setScalar(0),Gl.setScalar(0),Wl.setScalar(0),Vl.fromBufferAttribute(e,t),Gl.fromBufferAttribute(e,n),Wl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Vl,r.x),o.addScaledVector(Gl,r.y),o.addScaledVector(Wl,r.z),o}static isFrontFacing(e,t,n,s){return ii.subVectors(n,t),Ci.subVectors(e,t),ii.cross(Ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ii.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;nr.subVectors(s,n),ir.subVectors(r,n),zl.subVectors(e,n);let c=nr.dot(zl),l=ir.dot(zl);if(c<=0&&l<=0)return t.copy(n);kl.subVectors(e,s);let h=nr.dot(kl),u=ir.dot(kl);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(nr,o);Hl.subVectors(e,r);let d=nr.dot(Hl),g=ir.dot(Hl);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ir,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Bu.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Bu,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(nr,o).addScaledVector(ir,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},ua={h:0,s:0,l:0};function Xl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=Sh(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Xl(o,r,e+1/3),this.g=Xl(o,r,e),this.b=Xl(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let n=kd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return at.workingToColorSpace(sn.copy(this),e),Math.round(nt(sn.r*255,0,255))*65536+Math.round(nt(sn.g*255,0,255))*256+Math.round(nt(sn.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(sn.copy(this),t);let n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Mt){at.workingToColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,s=sn.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(ua);let n=to(Ki.h,ua.h,t),s=to(Ki.s,ua.s,t),r=to(Ki.l,ua.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Le;Le.NAMES=kd;var Mm=0,Ui=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Ls(),this.name="",this.type="Material",this.blending=vs,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ra,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vs&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ra&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ih&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ut=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new G,da=new ye,bm=0,et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sh,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=cr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=un(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=cr(t,this.array)),t}setX(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=cr(t,this.array)),t}setY(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=cr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=cr(t,this.array)),t}setW(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),n=un(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),n=un(n,this.array),s=un(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),n=un(n,this.array),s=un(s,this.array),r=un(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sh&&(e.usage=this.usage),e}};var ho=class extends et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var uo=class extends et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ie=class extends et{constructor(e,t,n){super(new Float32Array(e),t,n)}},Em=0,Hn=new it,ql=new Zt,sr=new G,Pn=new xi,Jr=new xi,Yt=new G,Je=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wh(e)?uo:ho)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return ql.lookAt(e),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ie(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Jr.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(Pn.min,Jr.min),Pn.expandByPoint(Yt),Yt.addVectors(Pn.max,Jr.max),Pn.expandByPoint(Yt)):(Pn.expandByPoint(Jr.min),Pn.expandByPoint(Jr.max))}Pn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Yt.fromBufferAttribute(a,l),c&&(sr.fromBufferAttribute(e,l),Yt.add(sr)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new et(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new G,c[C]=new G;let l=new G,h=new G,u=new G,f=new ye,d=new ye,g=new ye,x=new G,m=new G;function p(C,S,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let w=1/(d.x*g.y-g.x*d.y);isFinite(w)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(w),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(w),a[C].add(x),a[S].add(x),a[M].add(x),c[C].add(m),c[S].add(m),c[M].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let C=0,S=E.length;C<S;++C){let M=E[C],w=M.start,T=M.count;for(let R=w,P=w+T;R<P;R+=3)p(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let _=new G,v=new G,y=new G,b=new G;function F(C){y.fromBufferAttribute(s,C),b.copy(y);let S=a[C];_.copy(S),_.sub(y.multiplyScalar(y.dot(S))).normalize(),v.crossVectors(b,S);let w=v.dot(c[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,w)}for(let C=0,S=E.length;C<S;++C){let M=E[C],w=M.start,T=M.count;for(let R=w,P=w+T;R<P;R+=3)F(e.getX(R+0)),F(e.getX(R+1)),F(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new G,r=new G,o=new G,a=new G,c=new G,l=new G,h=new G,u=new G;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new et(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ou=new it,ms=new Ua,fa=new vi,zu=new G,pa=new G,ma=new G,ga=new G,Yl=new G,xa=new G,ku=new G,va=new G,De=class extends Zt{constructor(e=new Je,t=new ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){xa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Yl.fromBufferAttribute(u,e),o?xa.addScaledVector(Yl,h):xa.addScaledVector(Yl.sub(t),h))}t.add(xa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(fa.containsPoint(ms.origin)===!1&&(ms.intersectSphere(fa,zu)===null||ms.origin.distanceToSquared(zu)>(e.far-e.near)**2))&&(Ou.copy(r).invert(),ms.copy(e.ray).applyMatrix4(Ou),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=E,y=_;v<y;v+=3){let b=a.getX(v),F=a.getX(v+1),C=a.getX(v+2);s=ya(this,p,e,n,l,h,u,b,F,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let E=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=ya(this,o,e,n,l,h,u,E,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=E,y=_;v<y;v+=3){let b=v,F=v+1,C=v+2;s=ya(this,p,e,n,l,h,u,b,F,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let E=m,_=m+1,v=m+2;s=ya(this,o,e,n,l,h,u,E,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Sm(i,e,t,n,s,r,o,a){let c;if(e.side===$t?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Li,a),c===null)return null;va.copy(a),va.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(va);return l<t.near||l>t.far?null:{distance:l,point:va.clone(),object:i}}function ya(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,pa),i.getVertexPosition(c,ma),i.getVertexPosition(l,ga);let h=Sm(i,e,t,n,pa,ma,ga,ku);if(h){let u=new G;Qi.getBarycoord(ku,pa,ma,ga,u),s&&(h.uv=Qi.getInterpolatedAttribute(s,a,c,l,u,new ye)),r&&(h.uv1=Qi.getInterpolatedAttribute(r,a,c,l,u,new ye)),o&&(h.normal=Qi.getInterpolatedAttribute(o,a,c,l,u,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new G,materialIndex:0};Qi.getNormal(pa,ma,ga,f.normal),h.face=f,h.barycoord=u}return h}var Qe=class i extends Je{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(u,2));function g(x,m,p,E,_,v,y,b,F,C,S){let M=v/F,w=y/C,T=v/2,R=y/2,P=b/2,D=F+1,U=C+1,I=0,L=0,z=new G;for(let k=0;k<U;k++){let H=k*w-R;for(let j=0;j<D;j++){let Q=j*M-T;z[x]=Q*E,z[m]=H*_,z[p]=P,l.push(z.x,z.y,z.z),z[x]=0,z[m]=0,z[p]=b>0?1:-1,h.push(z.x,z.y,z.z),u.push(j/F),u.push(1-k/C),I+=1}}for(let k=0;k<C;k++)for(let H=0;H<F;H++){let j=f+H+D*k,Q=f+H+D*(k+1),Y=f+(H+1)+D*(k+1),ee=f+(H+1)+D*k;c.push(j,Q,ee),c.push(Q,Y,ee),L+=6}a.addGroup(d,L,S),d+=L,f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=Ds(i[t]);for(let s in n)e[s]=n[s]}return e}function wm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Jc={clone:Ds,merge:rn},Tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tt=class extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tm,this.fragmentShader=Am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=wm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},fo=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new G,Hu=new ye,Vu=new ye,zt=class extends fo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(eo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,Hu,Vu),t.subVectors(Vu,Hu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(eo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rr=-90,or=1,Fa=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(rr,or,e,t);s.layers=this.layers,this.add(s);let r=new zt(rr,or,e,t);r.layers=this.layers,this.add(r);let o=new zt(rr,or,e,t);o.layers=this.layers,this.add(o);let a=new zt(rr,or,e,t);a.layers=this.layers,this.add(a);let c=new zt(rr,or,e,t);c.layers=this.layers,this.add(c);let l=new zt(rr,or,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},po=class extends dn{constructor(e=[],t=Is,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Na=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new po(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qe(5,5,5),r=new Tt({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:Ni});r.uniforms.tEquirect.value=t;let o=new De(s,r),a=t.minFilter;return t.minFilter===Rt&&(t.minFilter=gt),new Fa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},st=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rm={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Fi=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ht=class extends dn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Mn,h=Mn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mr=class extends et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ar=new it,Gu=new it,_a=[],Wu=new xi,Cm=new it,$r=new De,Kr=new vi,Ms=class extends De{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),Wu.copy(e.boundingBox).applyMatrix4(ar),this.boundingBox.union(Wu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),Kr.copy(e.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),e.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),Gu.multiplyMatrices(n,ar),$r.matrixWorld=Gu,$r.raycast(e,_a);for(let o=0,a=_a.length;o<a;o++){let c=_a[o];c.instanceId=r,c.object=this,t.push(c)}_a.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ht(new Float32Array(s*this.count),s,this.count,gc,ai));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zl=new G,Im=new G,Pm=new Ke,Vn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zl.subVectors(n,t).cross(Im.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Zl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pm.getNormalMatrix(e),s=this.coplanarPoint(Zl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new vi,Lm=new ye(.5,.5),Ma=new G,gr=class{constructor(e=new Vn,t=new Vn,n=new Vn,s=new Vn,r=new Vn,o=new Vn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],E=r[12],_=r[13],v=r[14],y=r[15];if(s[0].setComponents(l-o,d-h,p-g,y-E).normalize(),s[1].setComponents(l+o,d+h,p+g,y+E).normalize(),s[2].setComponents(l+a,d+u,p+x,y+_).normalize(),s[3].setComponents(l-a,d-u,p-x,y-_).normalize(),n)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,d-f,p-m,y-v).normalize();else if(s[4].setComponents(l-c,d-f,p-m,y-v).normalize(),t===si)s[5].setComponents(l+c,d+f,p+m,y+v).normalize();else if(t===oo)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=Lm.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ma.x=s.normal.x>0?e.max.x:e.min.x,Ma.y=s.normal.y>0?e.max.y:e.min.y,Ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fn=class extends dn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},mo=class extends dn{constructor(e,t,n=rs,s,r,o,a=Mn,c=Mn,l,h=hr,u=1){if(h!==hr&&h!==Er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},go=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xo=class i extends Je{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,g=n*2+r,x=s+1,m=new G,p=new G;for(let E=0;E<=g;E++){let _=0,v=0,y=0,b=0;if(E<=n){let S=E/n,M=S*Math.PI/2;v=-h-e*Math.cos(M),y=e*Math.sin(M),b=-e*Math.cos(M),_=S*u}else if(E<=n+r){let S=(E-n)/r;v=-h+S*t,y=e,b=0,_=u+S*f}else{let S=(E-n-r)/n,M=S*Math.PI/2;v=h+e*Math.sin(M),y=e*Math.cos(M),b=e*Math.sin(M),_=u+f+S*u}let F=Math.max(0,Math.min(1,_/d)),C=0;E===0?C=.5/s:E===g&&(C=-.5/s);for(let S=0;S<=s;S++){let M=S/s,w=M*Math.PI*2,T=Math.sin(w),R=Math.cos(w);p.x=-y*R,p.y=v,p.z=y*T,a.push(p.x,p.y,p.z),m.set(-y*R,b,y*T),m.normalize(),c.push(m.x,m.y,m.z),l.push(M+C,F)}if(E>0){let S=(E-1)*x;for(let M=0;M<s;M++){let w=S+M,T=S+M+1,R=E*x+M,P=E*x+M+1;o.push(w,T,R),o.push(T,P,R)}}}this.setIndex(o),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},bs=class i extends Je{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new G,h=new ye;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(a,3)),this.setAttribute("uv",new Ie(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pt=class i extends Je{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;E(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(f,3)),this.setAttribute("uv",new Ie(d,2));function E(){let v=new G,y=new G,b=0,F=(t-e)/n;for(let C=0;C<=r;C++){let S=[],M=C/r,w=M*(t-e)+e;for(let T=0;T<=s;T++){let R=T/s,P=R*c+a,D=Math.sin(P),U=Math.cos(P);y.x=w*D,y.y=-M*n+m,y.z=w*U,u.push(y.x,y.y,y.z),v.set(D,F,U).normalize(),f.push(v.x,v.y,v.z),d.push(R,1-M),S.push(g++)}x.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){let M=x[S][C],w=x[S+1][C],T=x[S+1][C+1],R=x[S][C+1];(e>0||S!==0)&&(h.push(M,w,R),b+=3),(t>0||S!==r-1)&&(h.push(w,T,R),b+=3)}l.addGroup(p,b,0),p+=b}function _(v){let y=g,b=new ye,F=new G,C=0,S=v===!0?e:t,M=v===!0?1:-1;for(let T=1;T<=s;T++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let w=g;for(let T=0;T<=s;T++){let P=T/s*c+a,D=Math.cos(P),U=Math.sin(P);F.x=S*U,F.y=m*M,F.z=S*D,u.push(F.x,F.y,F.z),f.push(0,M,0),b.x=D*.5+.5,b.y=U*.5*M+.5,d.push(b.x,b.y),g++}for(let T=0;T<s;T++){let R=y+T,P=w+T;v===!0?h.push(P,P+1,R):h.push(P+1,P,R),C+=3}l.addGroup(p,C,v===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ba=class i extends Je{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(r.slice(),3)),this.setAttribute("uv",new Ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let _=new G,v=new G,y=new G;for(let b=0;b<t.length;b+=3)d(t[b+0],_),d(t[b+1],v),d(t[b+2],y),c(_,v,y,E)}function c(E,_,v,y){let b=y+1,F=[];for(let C=0;C<=b;C++){F[C]=[];let S=E.clone().lerp(v,C/b),M=_.clone().lerp(v,C/b),w=b-C;for(let T=0;T<=w;T++)T===0&&C===b?F[C][T]=S:F[C][T]=S.clone().lerp(M,T/w)}for(let C=0;C<b;C++)for(let S=0;S<2*(b-C)-1;S++){let M=Math.floor(S/2);S%2===0?(f(F[C][M+1]),f(F[C+1][M]),f(F[C][M])):(f(F[C][M+1]),f(F[C+1][M+1]),f(F[C+1][M]))}}function l(E){let _=new G;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(E),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let E=new G;for(let _=0;_<r.length;_+=3){E.x=r[_+0],E.y=r[_+1],E.z=r[_+2];let v=m(E)/2/Math.PI+.5,y=p(E)/Math.PI+.5;o.push(v,1-y)}g(),u()}function u(){for(let E=0;E<o.length;E+=6){let _=o[E+0],v=o[E+2],y=o[E+4],b=Math.max(_,v,y),F=Math.min(_,v,y);b>.9&&F<.1&&(_<.2&&(o[E+0]+=1),v<.2&&(o[E+2]+=1),y<.2&&(o[E+4]+=1))}}function f(E){r.push(E.x,E.y,E.z)}function d(E,_){let v=E*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function g(){let E=new G,_=new G,v=new G,y=new G,b=new ye,F=new ye,C=new ye;for(let S=0,M=0;S<r.length;S+=9,M+=6){E.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),b.set(o[M+0],o[M+1]),F.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),y.copy(E).add(_).add(v).divideScalar(3);let w=m(y);x(b,M+0,E,w),x(F,M+2,_,w),x(C,M+4,v,w)}}function x(E,_,v,y){y<0&&E.x===1&&(o[_]=E.x-1),v.x===0&&v.z===0&&(o[_]=y/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ye:new G);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],o=[],a=new G,c=new it;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new G)}r[0]=new G,o[0]=new G;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(nt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(nt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},xr=class extends Dn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ye){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vr=class extends xr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ah(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ba=new G,Jl=new Ah,$l=new Ah,Kl=new Ah,Sn=class extends Dn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ba.subVectors(s[0],s[1]).add(s[0]),l=ba);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ba.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ba),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Jl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),$l.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),Kl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Jl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),$l.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Kl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Jl.calc(c),$l.calc(c),Kl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Dm(i,e){let t=1-i;return t*t*e}function Um(i,e){return 2*(1-i)*i*e}function Fm(i,e){return i*i*e}function no(i,e,t,n){return Dm(i,e)+Um(i,t)+Fm(i,n)}function Nm(i,e){let t=1-i;return t*t*t*e}function Bm(i,e){let t=1-i;return 3*t*t*i*e}function Om(i,e){return 3*(1-i)*i*i*e}function zm(i,e){return i*i*i*e}function io(i,e,t,n,s){return Nm(i,e)+Bm(i,t)+Om(i,n)+zm(i,s)}var vo=class extends Dn{constructor(e=new ye,t=new ye,n=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(io(e,s.x,r.x,o.x,a.x),io(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oa=class extends Dn{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(io(e,s.x,r.x,o.x,a.x),io(e,s.y,r.y,o.y,a.y),io(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yo=class extends Dn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends Dn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends Dn{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(no(e,s.x,r.x,o.x),no(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mo=class extends Dn{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(no(e,s.x,r.x,o.x),no(e,s.y,r.y,o.y),no(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Es=class extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Xu(a,c.x,l.x,h.x,u.x),Xu(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},ka=Object.freeze({__proto__:null,ArcCurve:vr,CatmullRomCurve3:Sn,CubicBezierCurve:vo,CubicBezierCurve3:Oa,EllipseCurve:xr,LineCurve:yo,LineCurve3:za,QuadraticBezierCurve:_o,QuadraticBezierCurve3:Mo,SplineCurve:Es}),Ha=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ka[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ka[s.type]().fromJSON(s))}return this}},Gn=class extends Ha{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new yo(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new _o(this.currentPoint.clone(),new ye(e,t),new ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new vo(this.currentPoint.clone(),new ye(e,t),new ye(n,s),new ye(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Es(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new xr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Lt=class extends Gn{constructor(e){super(e),this.uuid=Ls(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Gn().fromJSON(s))}return this}};function km(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Hd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Xm(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return bo(r,o,t,a,c,l,0),o}function Hd(i,e,t,n,s){let r;if(s===n0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=qu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=qu(o/n|0,i[o],i[o+1],r);return r&&yr(r,r.next)&&(So(r),r=r.next),r}function Ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(yr(t,t.next)||Pt(t.prev,t,t.next)===0)){if(So(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function bo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&$m(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Vm(i,n,s,r):Hm(i)){e.push(c.i,i.i,l.i),So(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Gm(Ss(i),e),bo(i,e,t,n,s,r,2)):o===2&&Wm(i,e,t,n,s,r):bo(Ss(i),e,t,n,s,r,1);break}}}function Hm(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Qr(s,a,r,c,o,l,g.x,g.y)&&Pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vm(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Pt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),m=Math.max(h,u,f),p=rh(d,g,e,t,n),E=rh(x,m,e,t,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=E;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Qr(a,h,c,u,l,f,_.x,_.y)&&Pt(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Qr(a,h,c,u,l,f,v.x,v.y)&&Pt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Qr(a,h,c,u,l,f,_.x,_.y)&&Pt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=E;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Qr(a,h,c,u,l,f,v.x,v.y)&&Pt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Gm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!yr(n,s)&&Gd(n,t,t.next,s)&&Eo(n,s)&&Eo(s,n)&&(e.push(n.i,t.i,s.i),So(t),So(t.next),t=i=s),t=t.next}while(t!==i);return Ss(t)}function Wm(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qm(o,a)){let c=Wd(o,a);o=Ss(o,o.next),c=Ss(c,c.next),bo(o,e,t,n,s,r,0),bo(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Xm(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Hd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(jm(l))}s.sort(qm);for(let r=0;r<s.length;r++)t=Ym(s[r],t);return t}function qm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ym(i,e){let t=Zm(i,e);if(!t)return e;let n=Wd(t,i);return Ss(n,n.next),Ss(t,t.next)}function Zm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(yr(i,t))return t;do{if(yr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Vd(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Eo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Jm(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Jm(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function $m(i,e,t,n){let s=i;do s.z===0&&(s.z=rh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Km(s)}function Km(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function rh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function jm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Vd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Qr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Vd(i,e,t,n,s,r,o,a)}function Qm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!e0(i,e)&&(Eo(i,e)&&Eo(e,i)&&t0(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||yr(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function yr(i,e){return i.x===e.x&&i.y===e.y}function Gd(i,e,t,n){let s=Sa(Pt(i,e,t)),r=Sa(Pt(i,e,n)),o=Sa(Pt(t,n,i)),a=Sa(Pt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ea(i,t,e)||r===0&&Ea(i,n,e)||o===0&&Ea(t,i,n)||a===0&&Ea(t,e,n))}function Ea(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Sa(i){return i>0?1:i<0?-1:0}function e0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Gd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Eo(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function t0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Wd(i,e){let t=oh(i.i,i.x,i.y),n=oh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function qu(i,e,t,n){let s=oh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function So(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function oh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function n0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ah=class{static triangulate(e,t,n=2){return km(e,t,n)}},gi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Yu(e),Zu(n,e);let o=e.length;t.forEach(Yu);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Zu(n,t[c]);let a=ah.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Yu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Zu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var pn=class i extends Je{constructor(e=new Lt([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ie(s,3)),this.setAttribute("uv",new Ie(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:i0,_,v=!1,y,b,F,C;p&&(_=p.getSpacedPoints(h),v=!0,f=!1,y=p.computeFrenetFrames(h,!1),b=new G,F=new G,C=new G),f||(m=0,d=0,g=0,x=0);let S=a.extractPoints(l),M=S.shape,w=S.holes;if(!gi.isClockWise(M)){M=M.reverse();for(let X=0,q=w.length;X<q;X++){let ne=w[X];gi.isClockWise(ne)&&(w[X]=ne.reverse())}}function R(X){let ne=10000000000000001e-36,Z=X[0];for(let re=1;re<=X.length;re++){let ce=re%X.length,le=X[ce],xe=le.x-Z.x,_e=le.y-Z.y,N=xe*xe+_e*_e,A=Math.max(Math.abs(le.x),Math.abs(le.y),Math.abs(Z.x),Math.abs(Z.y)),V=ne*A*A;if(N<=V){X.splice(ce,1),re--;continue}Z=le}}R(M),w.forEach(R);let P=w.length,D=M;for(let X=0;X<P;X++){let q=w[X];M=M.concat(q)}function U(X,q,ne){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(q,ne)}let I=M.length;function L(X,q,ne){let Z,re,ce,le=X.x-q.x,xe=X.y-q.y,_e=ne.x-X.x,N=ne.y-X.y,A=le*le+xe*xe,V=le*N-xe*_e;if(Math.abs(V)>Number.EPSILON){let J=Math.sqrt(A),oe=Math.sqrt(_e*_e+N*N),W=q.x-xe/J,he=q.y+le/J,ae=ne.x-N/oe,me=ne.y+_e/oe,pe=((ae-W)*N-(me-he)*_e)/(le*N-xe*_e);Z=W+le*pe-X.x,re=he+xe*pe-X.y;let ue=Z*Z+re*re;if(ue<=2)return new ye(Z,re);ce=Math.sqrt(ue/2)}else{let J=!1;le>Number.EPSILON?_e>Number.EPSILON&&(J=!0):le<-Number.EPSILON?_e<-Number.EPSILON&&(J=!0):Math.sign(xe)===Math.sign(N)&&(J=!0),J?(Z=-xe,re=le,ce=Math.sqrt(A)):(Z=le,re=xe,ce=Math.sqrt(A/2))}return new ye(Z/ce,re/ce)}let z=[];for(let X=0,q=D.length,ne=q-1,Z=X+1;X<q;X++,ne++,Z++)ne===q&&(ne=0),Z===q&&(Z=0),z[X]=L(D[X],D[ne],D[Z]);let k=[],H,j=z.concat();for(let X=0,q=P;X<q;X++){let ne=w[X];H=[];for(let Z=0,re=ne.length,ce=re-1,le=Z+1;Z<re;Z++,ce++,le++)ce===re&&(ce=0),le===re&&(le=0),H[Z]=L(ne[Z],ne[ce],ne[le]);k.push(H),j=j.concat(H)}let Q;if(m===0)Q=gi.triangulateShape(D,w);else{let X=[],q=[];for(let ne=0;ne<m;ne++){let Z=ne/m,re=d*Math.cos(Z*Math.PI/2),ce=g*Math.sin(Z*Math.PI/2)+x;for(let le=0,xe=D.length;le<xe;le++){let _e=U(D[le],z[le],ce);ve(_e.x,_e.y,-re),Z===0&&X.push(_e)}for(let le=0,xe=P;le<xe;le++){let _e=w[le];H=k[le];let N=[];for(let A=0,V=_e.length;A<V;A++){let J=U(_e[A],H[A],ce);ve(J.x,J.y,-re),Z===0&&N.push(J)}Z===0&&q.push(N)}}Q=gi.triangulateShape(X,q)}let Y=Q.length,ee=g+x;for(let X=0;X<I;X++){let q=f?U(M[X],j[X],ee):M[X];v?(F.copy(y.normals[0]).multiplyScalar(q.x),b.copy(y.binormals[0]).multiplyScalar(q.y),C.copy(_[0]).add(F).add(b),ve(C.x,C.y,C.z)):ve(q.x,q.y,0)}for(let X=1;X<=h;X++)for(let q=0;q<I;q++){let ne=f?U(M[q],j[q],ee):M[q];v?(F.copy(y.normals[X]).multiplyScalar(ne.x),b.copy(y.binormals[X]).multiplyScalar(ne.y),C.copy(_[X]).add(F).add(b),ve(C.x,C.y,C.z)):ve(ne.x,ne.y,u/h*X)}for(let X=m-1;X>=0;X--){let q=X/m,ne=d*Math.cos(q*Math.PI/2),Z=g*Math.sin(q*Math.PI/2)+x;for(let re=0,ce=D.length;re<ce;re++){let le=U(D[re],z[re],Z);ve(le.x,le.y,u+ne)}for(let re=0,ce=w.length;re<ce;re++){let le=w[re];H=k[re];for(let xe=0,_e=le.length;xe<_e;xe++){let N=U(le[xe],H[xe],Z);v?ve(N.x,N.y+_[h-1].y,_[h-1].x+ne):ve(N.x,N.y,u+ne)}}}$(),te();function $(){let X=s.length/3;if(f){let q=0,ne=I*q;for(let Z=0;Z<Y;Z++){let re=Q[Z];be(re[2]+ne,re[1]+ne,re[0]+ne)}q=h+m*2,ne=I*q;for(let Z=0;Z<Y;Z++){let re=Q[Z];be(re[0]+ne,re[1]+ne,re[2]+ne)}}else{for(let q=0;q<Y;q++){let ne=Q[q];be(ne[2],ne[1],ne[0])}for(let q=0;q<Y;q++){let ne=Q[q];be(ne[0]+I*h,ne[1]+I*h,ne[2]+I*h)}}n.addGroup(X,s.length/3-X,0)}function te(){let X=s.length/3,q=0;ge(D,q),q+=D.length;for(let ne=0,Z=w.length;ne<Z;ne++){let re=w[ne];ge(re,q),q+=re.length}n.addGroup(X,s.length/3-X,1)}function ge(X,q){let ne=X.length;for(;--ne>=0;){let Z=ne,re=ne-1;re<0&&(re=X.length-1);for(let ce=0,le=h+m*2;ce<le;ce++){let xe=I*ce,_e=I*(ce+1),N=q+Z+xe,A=q+re+xe,V=q+re+_e,J=q+Z+_e;Re(N,A,V,J)}}}function ve(X,q,ne){c.push(X),c.push(q),c.push(ne)}function be(X,q,ne){Ve(X),Ve(q),Ve(ne);let Z=s.length/3,re=E.generateTopUV(n,s,Z-3,Z-2,Z-1);B(re[0]),B(re[1]),B(re[2])}function Re(X,q,ne,Z){Ve(X),Ve(q),Ve(Z),Ve(q),Ve(ne),Ve(Z);let re=s.length/3,ce=E.generateSideWallUV(n,s,re-6,re-3,re-2,re-1);B(ce[0]),B(ce[1]),B(ce[3]),B(ce[1]),B(ce[2]),B(ce[3])}function Ve(X){s.push(c[X*3+0]),s.push(c[X*3+1]),s.push(c[X*3+2])}function B(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return s0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ka[s.type]().fromJSON(s)),new i(n,e.options)}},i0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ye(r,o),new ye(a,c),new ye(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ye(o,1-c),new ye(l,1-u),new ye(f,1-g),new ye(x,1-p)]:[new ye(a,1-c),new ye(h,1-u),new ye(d,1-g),new ye(m,1-p)]}};function s0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ri=class i extends Je{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new G,f=new ye,d=new G,g=new G,x=new G,m=0,p=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:m=e[E+1].x-e[E].x,p=e[E+1].y-e[E].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[E+1].x-e[E].x,p=e[E+1].y-e[E].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let E=0;E<=t;E++){let _=n+E*h*s,v=Math.sin(_),y=Math.cos(_);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*v,u.y=e[b].y,u.z=e[b].x*y,o.push(u.x,u.y,u.z),f.x=E/t,f.y=b/(e.length-1),a.push(f.x,f.y);let F=c[3*b+0]*v,C=c[3*b+1],S=c[3*b+0]*y;l.push(F,C,S)}}for(let E=0;E<t;E++)for(let _=0;_<e.length-1;_++){let v=_+E*e.length,y=v,b=v+e.length,F=v+e.length+1,C=v+1;r.push(y,b,C),r.push(F,C,b)}this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("uv",new Ie(a,2)),this.setAttribute("normal",new Ie(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},wo=class i extends Ba{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Et=class i extends Je{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let E=p*f-o;for(let _=0;_<l;_++){let v=_*u-r;g.push(v,-E,0),x.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){let _=E+l*p,v=E+l*(p+1),y=E+1+l*(p+1),b=E+1+l*p;d.push(_,v,b),d.push(v,y,b)}this.setIndex(d),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ws=class i extends Je{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/s,d=new G,g=new ye;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let E=p+m,_=E,v=E+n+1,y=E+n+2,b=E+1;a.push(_,v,b),a.push(v,y,b)}}this.setIndex(a),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ns=class i extends Je{constructor(e=new Lt([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ie(s,3)),this.setAttribute("normal",new Ie(r,3)),this.setAttribute("uv",new Ie(o,2));function l(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;gi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let E=g[m];gi.isClockWise(E)===!0&&(g[m]=E.reverse())}let x=gi.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let E=g[m];d=d.concat(E)}for(let m=0,p=d.length;m<p;m++){let E=d[m];s.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let m=0,p=x.length;m<p;m++){let E=x[m],_=E[0]+u,v=E[1]+u,y=E[2]+u;n.push(_,v,y),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return r0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function r0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Nt=class i extends Je{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new G,f=new G,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let E=[],_=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let y=0;y<=t;y++){let b=y/t;u.x=-e*Math.cos(s+b*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+b*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(b+v,1-_),E.push(l++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){let _=h[p][E+1],v=h[p][E],y=h[p+1][E],b=h[p+1][E+1];(p!==0||o>0)&&d.push(_,v,b),(p!==n-1||c<Math.PI)&&d.push(v,y,b)}this.setIndex(d),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bt=class i extends Je{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new G,u=new G,f=new G;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,E=(s+1)*d+g;o.push(x,m,E),o.push(m,p,E)}this.setIndex(o),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Un=class i extends Je{constructor(e=new Mo(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,c=new G,l=new ye,h=new G,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(f,3)),this.setAttribute("uv",new Ie(d,2));function x(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),E(),p()}function m(_){h=e.getPointAt(_/t,h);let v=o.normals[_],y=o.binormals[_];for(let b=0;b<=s;b++){let F=b/s*Math.PI*2,C=Math.sin(F),S=-Math.cos(F);c.x=S*v.x+C*y.x,c.y=S*v.y+C*y.y,c.z=S*v.z+C*y.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let v=1;v<=s;v++){let y=(s+1)*(_-1)+(v-1),b=(s+1)*_+(v-1),F=(s+1)*_+v,C=(s+1)*(_-1)+v;g.push(y,b,C),g.push(b,F,C)}}function E(){for(let _=0;_<=t;_++)for(let v=0;v<=s;v++)l.x=_/t,l.y=v/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ka[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var We=class extends Ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zc,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var To=class extends Ui{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zc,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Va=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ga=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function o0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wa=class extends Ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case th:r=e,a=2*t-n;break;case nh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case th:o=e,c=2*n-t;break;case nh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,E=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let y=0;y!==a;++y)r[y]=p*o[h+y]+E*o[l+y]+_*o[c+y]+v*o[u+y];return r}},Xa=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},qa=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wa(t,this.TimeBufferType),this.values=wa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wa(e.times,Array),values:wa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case so:t=this.InterpolantFactoryMethodDiscrete;break;case Ia:t=this.InterpolantFactoryMethodLinear;break;case Ta:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return Ta}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&o0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ta,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Ia;var is=class extends Fn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=so;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};Ya.prototype.ValueTypeName="color";var Za=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};Za.prototype.ValueTypeName="number";var Ja=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Ln.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ao=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}};Ao.prototype.ValueTypeName="quaternion";Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Fn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=so;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};$a.prototype.ValueTypeName="vector";var Ka=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Xd=new Ka,ja=class{constructor(e){this.manager=e!==void 0?e:Xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=class extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},As=class extends _r{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},jl=new it,Ju=new G,$u=new G,Qa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ju.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ju),$u.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($u),t.updateMatrixWorld(),jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ku=new it,jr=new G,Ql=new G,ch=class extends Qa{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ye(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),jr.setFromMatrixPosition(e.matrixWorld),n.position.copy(jr),Ql.copy(n.position),Ql.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ql),n.updateMatrixWorld(),s.makeTranslation(-jr.x,-jr.y,-jr.z),Ku.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ku,n.coordinateSystem,n.reversedDepth)}},yi=class extends _r{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ch}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Rs=class extends fo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lh=class extends Qa{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cs=class extends _r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new lh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ec=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Rh="\\[\\]\\.:\\/",a0=new RegExp("["+Rh+"]","g"),Ch="[^"+Rh+"]",c0="[^"+Rh.replace("\\.","")+"]",l0=/((?:WC+[\/:])*)/.source.replace("WC",Ch),h0=/(WCOD+)?/.source.replace("WCOD",c0),u0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),d0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),f0=new RegExp("^"+l0+h0+u0+d0+"$"),p0=["material","materials","bones","map"],hh=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(a0,"")}static parseTrackName(e){let t=f0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);p0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=hh;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h_=new Float32Array(1);function Ih(i,e,t,n){let s=m0(n);switch(t){case yh:return i*e;case gc:return i*e/s.components*s.byteLength;case xc:return i*e/s.components*s.byteLength;case Mh:return i*e*2/s.components*s.byteLength;case vc:return i*e*2/s.components*s.byteLength;case _h:return i*e*3/s.components*s.byteLength;case Wn:return i*e*4/s.components*s.byteLength;case yc:return i*e*4/s.components*s.byteLength;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Uo:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mc:case Ec:return Math.max(i,16)*Math.max(e,8)/4;case _c:case bc:return Math.max(i,8)*Math.max(e,8)/2;case Sc:case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hc:case Vc:case Gc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wc:case Xc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qc:case Yc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function m0(i){switch(i){case oi:case mh:return{byteLength:1,components:1};case Mr:case gh:case Mi:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case rs:case fc:case ai:return{byteLength:4,components:1};case xh:case vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function gf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function b0(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var E0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S0=`#ifdef USE_ALPHAHASH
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
#endif`,w0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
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
#endif`,I0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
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
#endif`,L0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N0=`#ifdef USE_IRIDESCENCE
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
#endif`,B0=`#ifdef USE_BUMPMAP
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,q0=`#define PI 3.141592653589793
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
} // validated`,Y0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Z0=`vec3 transformedNormal = objectNormal;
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
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",eg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_g=`PhysicalMaterial material;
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
#endif`,Mg=`struct PhysicalMaterial {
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
}`,bg=`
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lg=`#if defined( USE_POINTS_UV )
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
#endif`,Dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ng=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`#ifdef USE_MORPHTARGETS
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
#endif`,zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xg=`#ifdef USE_NORMALMAP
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
#endif`,qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a1=`float getShadowMask() {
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
}`,c1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l1=`#ifdef USE_SKINNING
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
#endif`,h1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u1=`#ifdef USE_SKINNING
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
#endif`,d1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g1=`#ifdef USE_TRANSMISSION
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
#endif`,x1=`#ifdef USE_TRANSMISSION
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E1=`uniform sampler2D t2D;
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
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`#include <common>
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
}`,C1=`#if DEPTH_PACKING == 3200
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
}`,I1=`#define DISTANCE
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
}`,P1=`#define DISTANCE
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`uniform float scale;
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
}`,F1=`uniform vec3 diffuse;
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
}`,N1=`#include <common>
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
}`,B1=`uniform vec3 diffuse;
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
}`,O1=`#define LAMBERT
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
}`,z1=`#define LAMBERT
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
}`,k1=`#define MATCAP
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
}`,H1=`#define MATCAP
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
}`,V1=`#define NORMAL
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
}`,G1=`#define NORMAL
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
}`,W1=`#define PHONG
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
}`,X1=`#define PHONG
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
}`,q1=`#define STANDARD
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
}`,Y1=`#define STANDARD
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
}`,Z1=`#define TOON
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
}`,J1=`#define TOON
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
}`,$1=`uniform float size;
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
}`,K1=`uniform vec3 diffuse;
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
}`,j1=`#include <common>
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
}`,Q1=`uniform vec3 color;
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
}`,ex=`uniform float rotation;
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
}`,tx=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:E0,alphahash_pars_fragment:S0,alphamap_fragment:w0,alphamap_pars_fragment:T0,alphatest_fragment:A0,alphatest_pars_fragment:R0,aomap_fragment:C0,aomap_pars_fragment:I0,batching_pars_vertex:P0,batching_vertex:L0,begin_vertex:D0,beginnormal_vertex:U0,bsdfs:F0,iridescence_fragment:N0,bumpmap_pars_fragment:B0,clipping_planes_fragment:O0,clipping_planes_pars_fragment:z0,clipping_planes_pars_vertex:k0,clipping_planes_vertex:H0,color_fragment:V0,color_pars_fragment:G0,color_pars_vertex:W0,color_vertex:X0,common:q0,cube_uv_reflection_fragment:Y0,defaultnormal_vertex:Z0,displacementmap_pars_vertex:J0,displacementmap_vertex:$0,emissivemap_fragment:K0,emissivemap_pars_fragment:j0,colorspace_fragment:Q0,colorspace_pars_fragment:eg,envmap_fragment:tg,envmap_common_pars_fragment:ng,envmap_pars_fragment:ig,envmap_pars_vertex:sg,envmap_physical_pars_fragment:mg,envmap_vertex:rg,fog_vertex:og,fog_pars_vertex:ag,fog_fragment:cg,fog_pars_fragment:lg,gradientmap_pars_fragment:hg,lightmap_pars_fragment:ug,lights_lambert_fragment:dg,lights_lambert_pars_fragment:fg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:xg,lights_phong_fragment:vg,lights_phong_pars_fragment:yg,lights_physical_fragment:_g,lights_physical_pars_fragment:Mg,lights_fragment_begin:bg,lights_fragment_maps:Eg,lights_fragment_end:Sg,logdepthbuf_fragment:wg,logdepthbuf_pars_fragment:Tg,logdepthbuf_pars_vertex:Ag,logdepthbuf_vertex:Rg,map_fragment:Cg,map_pars_fragment:Ig,map_particle_fragment:Pg,map_particle_pars_fragment:Lg,metalnessmap_fragment:Dg,metalnessmap_pars_fragment:Ug,morphinstance_vertex:Fg,morphcolor_vertex:Ng,morphnormal_vertex:Bg,morphtarget_pars_vertex:Og,morphtarget_vertex:zg,normal_fragment_begin:kg,normal_fragment_maps:Hg,normal_pars_fragment:Vg,normal_pars_vertex:Gg,normal_vertex:Wg,normalmap_pars_fragment:Xg,clearcoat_normal_fragment_begin:qg,clearcoat_normal_fragment_maps:Yg,clearcoat_pars_fragment:Zg,iridescence_pars_fragment:Jg,opaque_fragment:$g,packing:Kg,premultiplied_alpha_fragment:jg,project_vertex:Qg,dithering_fragment:e1,dithering_pars_fragment:t1,roughnessmap_fragment:n1,roughnessmap_pars_fragment:i1,shadowmap_pars_fragment:s1,shadowmap_pars_vertex:r1,shadowmap_vertex:o1,shadowmask_pars_fragment:a1,skinbase_vertex:c1,skinning_pars_vertex:l1,skinning_vertex:h1,skinnormal_vertex:u1,specularmap_fragment:d1,specularmap_pars_fragment:f1,tonemapping_fragment:p1,tonemapping_pars_fragment:m1,transmission_fragment:g1,transmission_pars_fragment:x1,uv_pars_fragment:v1,uv_pars_vertex:y1,uv_vertex:_1,worldpos_vertex:M1,background_vert:b1,background_frag:E1,backgroundCube_vert:S1,backgroundCube_frag:w1,cube_vert:T1,cube_frag:A1,depth_vert:R1,depth_frag:C1,distanceRGBA_vert:I1,distanceRGBA_frag:P1,equirect_vert:L1,equirect_frag:D1,linedashed_vert:U1,linedashed_frag:F1,meshbasic_vert:N1,meshbasic_frag:B1,meshlambert_vert:O1,meshlambert_frag:z1,meshmatcap_vert:k1,meshmatcap_frag:H1,meshnormal_vert:V1,meshnormal_frag:G1,meshphong_vert:W1,meshphong_frag:X1,meshphysical_vert:q1,meshphysical_frag:Y1,meshtoon_vert:Z1,meshtoon_frag:J1,points_vert:$1,points_frag:K1,shadow_vert:j1,shadow_frag:Q1,sprite_vert:ex,sprite_frag:tx},Pe={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},bi={basic:{uniforms:rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Le(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:rn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:rn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Le(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:rn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:rn([Pe.points,Pe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:rn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:rn([Pe.common,Pe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:rn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:rn([Pe.sprite,Pe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:rn([Pe.common,Pe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:rn([Pe.lights,Pe.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};bi.physical={uniforms:rn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var $c={r:0,b:0,g:0},Us=new En,nx=new it;function ix(i,e,t,n,s,r,o){let a=new Le(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1,y=g(_);y===null?p(a,c):y&&y.isColor&&(p(y,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===Io)?(h===void 0&&(h=new De(new Qe(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:Ds(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,F,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Us.copy(v.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(nx.makeRotationFromEuler(Us)),h.material.toneMapped=at.getTransfer(y.colorSpace)!==dt,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new De(new Et(2,2),new Tt({name:"BackgroundMaterial",uniforms:Ds(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=at.getTransfer(y.colorSpace)!==dt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,v){_.getRGB($c,Th(i)),n.buffers.color.setClear($c.r,$c.g,$c.b,v,o)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:x,addToRenderList:m,dispose:E}}function sx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,w,T,R,P){let D=!1,U=u(R,T,w);r!==U&&(r=U,l(r.object)),D=d(M,R,T,P),D&&g(M,R,T,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,v(M,w,T,R),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,w,T){let R=T.wireframe===!0,P=n[M.id];P===void 0&&(P={},n[M.id]=P);let D=P[w.id];D===void 0&&(D={},P[w.id]=D);let U=D[R];return U===void 0&&(U=f(c()),D[R]=U),U}function f(M){let w=[],T=[],R=[];for(let P=0;P<t;P++)w[P]=0,T[P]=0,R[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:T,attributeDivisors:R,object:M,attributes:{},index:null}}function d(M,w,T,R){let P=r.attributes,D=w.attributes,U=0,I=T.getAttributes();for(let L in I)if(I[L].location>=0){let k=P[L],H=D[L];if(H===void 0&&(L==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),L==="instanceColor"&&M.instanceColor&&(H=M.instanceColor)),k===void 0||k.attribute!==H||H&&k.data!==H.data)return!0;U++}return r.attributesNum!==U||r.index!==R}function g(M,w,T,R){let P={},D=w.attributes,U=0,I=T.getAttributes();for(let L in I)if(I[L].location>=0){let k=D[L];k===void 0&&(L==="instanceMatrix"&&M.instanceMatrix&&(k=M.instanceMatrix),L==="instanceColor"&&M.instanceColor&&(k=M.instanceColor));let H={};H.attribute=k,k&&k.data&&(H.data=k.data),P[L]=H,U++}r.attributes=P,r.attributesNum=U,r.index=R}function x(){let M=r.newAttributes;for(let w=0,T=M.length;w<T;w++)M[w]=0}function m(M){p(M,0)}function p(M,w){let T=r.newAttributes,R=r.enabledAttributes,P=r.attributeDivisors;T[M]=1,R[M]===0&&(i.enableVertexAttribArray(M),R[M]=1),P[M]!==w&&(i.vertexAttribDivisor(M,w),P[M]=w)}function E(){let M=r.newAttributes,w=r.enabledAttributes;for(let T=0,R=w.length;T<R;T++)w[T]!==M[T]&&(i.disableVertexAttribArray(T),w[T]=0)}function _(M,w,T,R,P,D,U){U===!0?i.vertexAttribIPointer(M,w,T,P,D):i.vertexAttribPointer(M,w,T,R,P,D)}function v(M,w,T,R){x();let P=R.attributes,D=T.getAttributes(),U=w.defaultAttributeValues;for(let I in D){let L=D[I];if(L.location>=0){let z=P[I];if(z===void 0&&(I==="instanceMatrix"&&M.instanceMatrix&&(z=M.instanceMatrix),I==="instanceColor"&&M.instanceColor&&(z=M.instanceColor)),z!==void 0){let k=z.normalized,H=z.itemSize,j=e.get(z);if(j===void 0)continue;let Q=j.buffer,Y=j.type,ee=j.bytesPerElement,$=Y===i.INT||Y===i.UNSIGNED_INT||z.gpuType===fc;if(z.isInterleavedBufferAttribute){let te=z.data,ge=te.stride,ve=z.offset;if(te.isInstancedInterleavedBuffer){for(let be=0;be<L.locationSize;be++)p(L.location+be,te.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let be=0;be<L.locationSize;be++)m(L.location+be);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let be=0;be<L.locationSize;be++)_(L.location+be,H/L.locationSize,Y,k,ge*ee,(ve+H/L.locationSize*be)*ee,$)}else{if(z.isInstancedBufferAttribute){for(let te=0;te<L.locationSize;te++)p(L.location+te,z.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let te=0;te<L.locationSize;te++)m(L.location+te);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let te=0;te<L.locationSize;te++)_(L.location+te,H/L.locationSize,Y,k,H*ee,H/L.locationSize*te*ee,$)}}else if(U!==void 0){let k=U[I];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(L.location,k);break;case 3:i.vertexAttrib3fv(L.location,k);break;case 4:i.vertexAttrib4fv(L.location,k);break;default:i.vertexAttrib1fv(L.location,k)}}}}E()}function y(){C();for(let M in n){let w=n[M];for(let T in w){let R=w[T];for(let P in R)h(R[P].object),delete R[P];delete w[T]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;let w=n[M.id];for(let T in w){let R=w[T];for(let P in R)h(R[P].object),delete R[P];delete w[T]}delete n[M.id]}function F(M){for(let w in n){let T=n[w];if(T[M.id]===void 0)continue;let R=T[M.id];for(let P in R)h(R[P].object),delete R[P];delete T[M.id]}}function C(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:F,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function rx(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ox(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let F=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(F){return!(F!==Wn&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(F){let C=F===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==oi&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==ai&&!C)}function c(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:y,maxSamples:b}}function ax(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Vn,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let E=r?0:n,_=E*4,v=p.clippingState||null;c.value=v,v=h(g,f,_,d);for(let y=0;y!==_;++y)v[y]=t[y];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(E,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function cx(i){let e=new WeakMap;function t(o,a){return a===hc?o.mapping=Is:a===uc&&(o.mapping=Ps),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===hc||a===uc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Na(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var wr=4,qd=[.125,.215,.35,.446,.526,.582],Bs=20,Ph=new Rs,Yd=new Le,Lh=null,Dh=0,Uh=0,Fh=!1,Ns=(1+Math.sqrt(5))/2,Sr=1/Ns,Zd=[new G(-Ns,Sr,0),new G(Ns,Sr,0),new G(-Sr,0,Ns),new G(Sr,0,Ns),new G(0,Ns,-Sr),new G(0,Ns,Sr),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],lx=new G,Ar=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=lx}=r;Lh=this._renderer.getRenderTarget(),Dh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lh,Dh,Uh),this._renderer.xr.enabled=Fh,e.scissorTest=!1,Kc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Is||e.mapping===Ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lh=this._renderer.getRenderTarget(),Dh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gt,minFilter:gt,generateMipmaps:!1,type:Mi,format:Wn,colorSpace:_s,depthBuffer:!1},s=Jd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hx(r)),this._blurMaterial=ux(r,e,t)}return s}_compileMaterial(e){let t=new De(this._lodPlanes[0],e);this._renderer.compile(t,Ph)}_sceneToCubeUV(e,t,n,s,r){let c=new zt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Yd),u.toneMapping=Bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new ut({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),m=new De(new Qe,x),p=!1,E=e.background;E?E.isColor&&(x.color.copy(E),e.background=null,p=!0):(x.color.copy(Yd),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let y=this._cubeSize;Kc(s,v*y,_>2?y:0,y,y),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Is||e.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$d());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new De(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Kc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ph)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zd[(s-r-1)%Zd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new De(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Bs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Bs;m>Bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bs}`);let p=[],E=0;for(let F=0;F<Bs;++F){let C=F/x,S=Math.exp(-C*C/2);p.push(S),F===0?E+=S:F<m&&(E+=2*S)}for(let F=0;F<p.length;F++)p[F]=p[F]/E;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let v=this._sizeLods[s],y=3*v*(s>_-wr?s-_+wr:0),b=4*(this._cubeSize-v);Kc(t,y,b,3*v,2*v),c.setRenderTarget(t),c.render(u,Ph)}};function hx(i){let e=[],t=[],n=[],s=i,r=i-wr+1+qd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-wr?c=qd[o-i+wr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,E=new Float32Array(x*g*d),_=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let b=0;b<d;b++){let F=b%3*2/3-1,C=b>2?0:-1,S=[F,C,0,F+2/3,C,0,F+2/3,C+1,0,F,C,0,F+2/3,C+1,0,F,C+1,0];E.set(S,x*g*b),_.set(f,m*g*b);let M=[b,b,b,b,b,b];v.set(M,p*g*b)}let y=new Je;y.setAttribute("position",new et(E,x)),y.setAttribute("uv",new et(_,m)),y.setAttribute("faceIndex",new et(v,p)),e.push(y),s>wr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Jd(i,e,t){let n=new bn(i,e,t);return n.texture.mapping=Io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Kc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ux(i,e,t){let n=new Float32Array(Bs),s=new G(0,1,0);return new Tt({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function $d(){return new Tt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Kd(){return new Tt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Xh(){return`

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
	`}function dx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===hc||c===uc,h=c===Is||c===Ps;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ar(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Ar(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function fx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&dr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function px(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let E=d.array;x=d.version;for(let _=0,v=E.length;_<v;_+=3){let y=E[_+0],b=E[_+1],F=E[_+2];f.push(y,b,b,F,F,y)}}else if(g!==void 0){let E=g.array;x=g.version;for(let _=0,v=E.length/3-1;_<v;_+=3){let y=_+0,b=_+1,F=_+2;f.push(y,b,b,F,F,y)}}else return;let m=new(wh(f)?uo:ho)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function mx(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let E=0;E<g;E++)p+=d[E]*x[E];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xx(i,e,t){let n=new WeakMap,s=new lt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){F.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,y=1;v>e.maxTextureSize&&(y=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*y*4*u),F=new co(b,v,y,u);F.type=ai,F.needsUpdate=!0;let C=_*4;for(let M=0;M<u;M++){let w=m[M],T=p[M],R=E[M],P=v*y*4*M;for(let D=0;D<w.count;D++){let U=D*C;d===!0&&(s.fromBufferAttribute(w,D),b[P+U+0]=s.x,b[P+U+1]=s.y,b[P+U+2]=s.z,b[P+U+3]=0),g===!0&&(s.fromBufferAttribute(T,D),b[P+U+4]=s.x,b[P+U+5]=s.y,b[P+U+6]=s.z,b[P+U+7]=0),x===!0&&(s.fromBufferAttribute(R,D),b[P+U+8]=s.x,b[P+U+9]=s.y,b[P+U+10]=s.z,b[P+U+11]=R.itemSize===4?s.w:1)}}f={count:u,texture:F,size:new ye(v,y)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function vx(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var xf=new dn,jd=new mo(1,1),vf=new co,yf=new Da,_f=new po,Qd=[],ef=[],tf=new Float32Array(16),nf=new Float32Array(9),sf=new Float32Array(4);function Rr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qd[s];if(r===void 0&&(r=new Float32Array(s),Qd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function el(i,e){let t=ef[e];t===void 0&&(t=new Int32Array(e),ef[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function Ex(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;sf.set(n),i.uniformMatrix2fv(this.addr,!1,sf),Xt(t,n)}}function Sx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;nf.set(n),i.uniformMatrix3fv(this.addr,!1,nf),Xt(t,n)}}function wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;tf.set(n),i.uniformMatrix4fv(this.addr,!1,tf),Xt(t,n)}}function Tx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function Ix(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function Ux(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(jd.compareFunction=bh,r=jd):r=xf,t.setTexture2D(e||r,s)}function Fx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||yf,s)}function Nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||_f,s)}function Bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||vf,s)}function Ox(i){switch(i){case 5126:return yx;case 35664:return _x;case 35665:return Mx;case 35666:return bx;case 35674:return Ex;case 35675:return Sx;case 35676:return wx;case 5124:case 35670:return Tx;case 35667:case 35671:return Ax;case 35668:case 35672:return Rx;case 35669:case 35673:return Cx;case 5125:return Ix;case 36294:return Px;case 36295:return Lx;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Bx}}function zx(i,e){i.uniform1fv(this.addr,e)}function kx(i,e){let t=Rr(e,this.size,2);i.uniform2fv(this.addr,t)}function Hx(i,e){let t=Rr(e,this.size,3);i.uniform3fv(this.addr,t)}function Vx(i,e){let t=Rr(e,this.size,4);i.uniform4fv(this.addr,t)}function Gx(i,e){let t=Rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Wx(i,e){let t=Rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Xx(i,e){let t=Rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qx(i,e){i.uniform1iv(this.addr,e)}function Yx(i,e){i.uniform2iv(this.addr,e)}function Zx(i,e){i.uniform3iv(this.addr,e)}function Jx(i,e){i.uniform4iv(this.addr,e)}function $x(i,e){i.uniform1uiv(this.addr,e)}function Kx(i,e){i.uniform2uiv(this.addr,e)}function jx(i,e){i.uniform3uiv(this.addr,e)}function Qx(i,e){i.uniform4uiv(this.addr,e)}function ev(i,e,t){let n=this.cache,s=e.length,r=el(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||xf,r[o])}function tv(i,e,t){let n=this.cache,s=e.length,r=el(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||yf,r[o])}function nv(i,e,t){let n=this.cache,s=e.length,r=el(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||_f,r[o])}function iv(i,e,t){let n=this.cache,s=e.length,r=el(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||vf,r[o])}function sv(i){switch(i){case 5126:return zx;case 35664:return kx;case 35665:return Hx;case 35666:return Vx;case 35674:return Gx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return Yx;case 35668:case 35672:return Zx;case 35669:case 35673:return Jx;case 5125:return $x;case 36294:return Kx;case 36295:return jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}var Bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ox(t.type)}},Oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sv(t.type)}},zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function rf(i,e){i.seq.push(e),i.map[e.id]=e}function rv(i,e,t){let n=i.name,s=n.length;for(Nh.lastIndex=0;;){let r=Nh.exec(n),o=Nh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){rf(t,l===void 0?new Bh(a,i,e):new Oh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new zh(a),rf(t,u)),t=u}}}var Tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);rv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function of(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ov=37297,av=0;function cv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var af=new Ke;function lv(i){at._getMatrix(af,at.workingColorSpace,i);let e=`mat3( ${af.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case ro:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+cv(i.getShaderSource(e),a)}else return r}function hv(i,e){let t=lv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function uv(i,e){let t;switch(e){case Md:t="Linear";break;case bd:t="Reinhard";break;case Ed:t="Cineon";break;case Sd:t="ACESFilmic";break;case lc:t="AgX";break;case Td:t="Neutral";break;case wd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jc=new G;function dv(){at.getLuminanceCoefficients(jc);let i=jc.x.toFixed(4),e=jc.y.toFixed(4),t=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function pv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Bo(i){return i!==""}function lf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(i){return i.replace(gv,vv)}var xv=new Map;function vv(i,e){let t=je[e];if(t===void 0){let n=xv.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return kh(t)}var yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uf(i){return i.replace(yv,_v)}function _v(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function df(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Mv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ro?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ed?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function bv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Is:case Ps:e="ENVMAP_TYPE_CUBE";break;case Io:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ev(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ps:e="ENVMAP_MODE_REFRACTION";break}return e}function Sv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cc:e="ENVMAP_BLENDING_MULTIPLY";break;case yd:e="ENVMAP_BLENDING_MIX";break;case _d:e="ENVMAP_BLENDING_ADD";break}return e}function wv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Tv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Mv(t),l=bv(t),h=Ev(t),u=Sv(t),f=wv(t),d=fv(t),g=pv(r),x=s.createProgram(),m,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Bo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Bo).join(`
`),p.length>0&&(p+=`
`)):(m=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),p=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?je.tonemapping_pars_fragment:"",t.toneMapping!==Bi?uv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,hv("linearToOutputTexel",t.outputColorSpace),dv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bo).join(`
`)),o=kh(o),o=lf(o,t),o=hf(o,t),a=kh(a),a=lf(a,t),a=hf(a,t),o=uf(o),a=uf(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=E+m+o,v=E+p+a,y=of(s,s.VERTEX_SHADER,_),b=of(s,s.FRAGMENT_SHADER,v);s.attachShader(x,y),s.attachShader(x,b),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function F(w){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(x)||"",R=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(b)||"",D=T.trim(),U=R.trim(),I=P.trim(),L=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,y,b);else{let k=cf(s,y,"vertex"),H=cf(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+k+`
`+H)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||I==="")&&(z=!1);z&&(w.diagnostics={runnable:L,programLog:D,vertexShader:{log:U,prefix:m},fragmentShader:{log:I,prefix:p}})}s.deleteShader(y),s.deleteShader(b),C=new Tr(s,x),S=mv(s,x)}let C;this.getUniforms=function(){return C===void 0&&F(this),C};let S;this.getAttributes=function(){return S===void 0&&F(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,ov)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=av++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=b,this}var Av=0,Hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vh(e),t.set(e,n)),n}},Vh=class{constructor(e){this.id=Av++,this.code=e,this.usedTimes=0}};function Rv(i,e,t,n,s,r,o){let a=new lo,c=new Hh,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,w,T,R){let P=T.fog,D=R.geometry,U=S.isMeshStandardMaterial?T.environment:null,I=(S.isMeshStandardMaterial?t:e).get(S.envMap||U),L=I&&I.mapping===Io?I.image.height:null,z=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let k=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,H=k!==void 0?k.length:0,j=0;D.morphAttributes.position!==void 0&&(j=1),D.morphAttributes.normal!==void 0&&(j=2),D.morphAttributes.color!==void 0&&(j=3);let Q,Y,ee,$;if(z){let ht=bi[z];Q=ht.vertexShader,Y=ht.fragmentShader}else Q=S.vertexShader,Y=S.fragmentShader,c.update(S),ee=c.getVertexShaderID(S),$=c.getFragmentShaderID(S);let te=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),ve=R.isInstancedMesh===!0,be=R.isBatchedMesh===!0,Re=!!S.map,Ve=!!S.matcap,B=!!I,X=!!S.aoMap,q=!!S.lightMap,ne=!!S.bumpMap,Z=!!S.normalMap,re=!!S.displacementMap,ce=!!S.emissiveMap,le=!!S.metalnessMap,xe=!!S.roughnessMap,_e=S.anisotropy>0,N=S.clearcoat>0,A=S.dispersion>0,V=S.iridescence>0,J=S.sheen>0,oe=S.transmission>0,W=_e&&!!S.anisotropyMap,he=N&&!!S.clearcoatMap,ae=N&&!!S.clearcoatNormalMap,me=N&&!!S.clearcoatRoughnessMap,pe=V&&!!S.iridescenceMap,ue=V&&!!S.iridescenceThicknessMap,Ee=J&&!!S.sheenColorMap,Ne=J&&!!S.sheenRoughnessMap,Fe=!!S.specularMap,Ae=!!S.specularColorMap,Xe=!!S.specularIntensityMap,K=oe&&!!S.transmissionMap,we=oe&&!!S.thicknessMap,Ce=!!S.gradientMap,Oe=!!S.alphaMap,Se=S.alphaTest>0,Me=!!S.alphaHash,He=!!S.extensions,$e=Bi;S.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&($e=i.toneMapping);let _t={shaderID:z,shaderType:S.type,shaderName:S.name,vertexShader:Q,fragmentShader:Y,defines:S.defines,customVertexShaderID:ee,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:be,batchingColor:be&&R._colorsTexture!==null,instancing:ve,instancingColor:ve&&R.instanceColor!==null,instancingMorph:ve&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:_s,alphaToCoverage:!!S.alphaToCoverage,map:Re,matcap:Ve,envMap:B,envMapMode:B&&I.mapping,envMapCubeUVHeight:L,aoMap:X,lightMap:q,bumpMap:ne,normalMap:Z,displacementMap:f&&re,emissiveMap:ce,normalMapObjectSpace:Z&&S.normalMapType===Id,normalMapTangentSpace:Z&&S.normalMapType===Zc,metalnessMap:le,roughnessMap:xe,anisotropy:_e,anisotropyMap:W,clearcoat:N,clearcoatMap:he,clearcoatNormalMap:ae,clearcoatRoughnessMap:me,dispersion:A,iridescence:V,iridescenceMap:pe,iridescenceThicknessMap:ue,sheen:J,sheenColorMap:Ee,sheenRoughnessMap:Ne,specularMap:Fe,specularColorMap:Ae,specularIntensityMap:Xe,transmission:oe,transmissionMap:K,thicknessMap:we,gradientMap:Ce,opaque:S.transparent===!1&&S.blending===vs&&S.alphaToCoverage===!1,alphaMap:Oe,alphaTest:Se,alphaHash:Me,combine:S.combine,mapUv:Re&&x(S.map.channel),aoMapUv:X&&x(S.aoMap.channel),lightMapUv:q&&x(S.lightMap.channel),bumpMapUv:ne&&x(S.bumpMap.channel),normalMapUv:Z&&x(S.normalMap.channel),displacementMapUv:re&&x(S.displacementMap.channel),emissiveMapUv:ce&&x(S.emissiveMap.channel),metalnessMapUv:le&&x(S.metalnessMap.channel),roughnessMapUv:xe&&x(S.roughnessMap.channel),anisotropyMapUv:W&&x(S.anisotropyMap.channel),clearcoatMapUv:he&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&x(S.sheenRoughnessMap.channel),specularMapUv:Fe&&x(S.specularMap.channel),specularColorMapUv:Ae&&x(S.specularColorMap.channel),specularIntensityMapUv:Xe&&x(S.specularIntensityMap.channel),transmissionMapUv:K&&x(S.transmissionMap.channel),thicknessMapUv:we&&x(S.thicknessMap.channel),alphaMapUv:Oe&&x(S.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Z||_e),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(Re||Oe),fog:!!P,useFog:S.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:R.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:j,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:Re&&S.map.isVideoTexture===!0&&at.getTransfer(S.map.colorSpace)===dt,decodeVideoTextureEmissive:ce&&S.emissiveMap.isVideoTexture===!0&&at.getTransfer(S.emissiveMap.colorSpace)===dt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Jt,flipSided:S.side===$t,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:He&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&S.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return _t.vertexUv1s=l.has(1),_t.vertexUv2s=l.has(2),_t.vertexUv3s=l.has(3),l.clear(),_t}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let w in S.defines)M.push(w),M.push(S.defines[w]);return S.isRawShaderMaterial===!1&&(E(M,S),_(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function E(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let M=g[S.type],w;if(M){let T=bi[M];w=Jc.clone(T.uniforms)}else w=S.uniforms;return w}function y(S,M){let w;for(let T=0,R=h.length;T<R;T++){let P=h[T];if(P.cacheKey===M){w=P,++w.usedTimes;break}}return w===void 0&&(w=new Tv(i,M,S,r),h.push(w)),w}function b(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function F(S){c.remove(S)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:F,programs:h,dispose:C}}function Cv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Iv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ff(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||Iv),n.length>1&&n.sort(f||ff),s.length>1&&s.sort(f||ff)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Pv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new pf,i.set(n,[o])):s>=r.length?(o=new pf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Lv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new Le};break;case"SpotLight":t={position:new G,direction:new G,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function Dv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Uv=0;function Fv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Nv(i){let e=new Lv,t=Dv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let s=new G,r=new it,o=new it;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,E=0,_=0,v=0,y=0,b=0,F=0;l.sort(Fv);for(let S=0,M=l.length;S<M;S++){let w=l[S],T=w.color,R=w.intensity,P=w.distance,D=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=T.r*R,u+=T.g*R,f+=T.b*R;else if(w.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(w.sh.coefficients[U],R);F++}else if(w.isDirectionalLight){let U=e.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let I=w.shadow,L=t.get(w);L.shadowIntensity=I.intensity,L.shadowBias=I.bias,L.shadowNormalBias=I.normalBias,L.shadowRadius=I.radius,L.shadowMapSize=I.mapSize,n.directionalShadow[d]=L,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=w.shadow.matrix,E++}n.directional[d]=U,d++}else if(w.isSpotLight){let U=e.get(w);U.position.setFromMatrixPosition(w.matrixWorld),U.color.copy(T).multiplyScalar(R),U.distance=P,U.coneCos=Math.cos(w.angle),U.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),U.decay=w.decay,n.spot[x]=U;let I=w.shadow;if(w.map&&(n.spotLightMap[y]=w.map,y++,I.updateMatrices(w),w.castShadow&&b++),n.spotLightMatrix[x]=I.matrix,w.castShadow){let L=t.get(w);L.shadowIntensity=I.intensity,L.shadowBias=I.bias,L.shadowNormalBias=I.normalBias,L.shadowRadius=I.radius,L.shadowMapSize=I.mapSize,n.spotShadow[x]=L,n.spotShadowMap[x]=D,v++}x++}else if(w.isRectAreaLight){let U=e.get(w);U.color.copy(T).multiplyScalar(R),U.halfWidth.set(w.width*.5,0,0),U.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=U,m++}else if(w.isPointLight){let U=e.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),U.distance=w.distance,U.decay=w.decay,w.castShadow){let I=w.shadow,L=t.get(w);L.shadowIntensity=I.intensity,L.shadowBias=I.bias,L.shadowNormalBias=I.normalBias,L.shadowRadius=I.radius,L.shadowMapSize=I.mapSize,L.shadowCameraNear=I.camera.near,L.shadowCameraFar=I.camera.far,n.pointShadow[g]=L,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=w.shadow.matrix,_++}n.point[g]=U,g++}else if(w.isHemisphereLight){let U=e.get(w);U.skyColor.copy(w.color).multiplyScalar(R),U.groundColor.copy(w.groundColor).multiplyScalar(R),n.hemi[p]=U,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==E||C.numPointShadows!==_||C.numSpotShadows!==v||C.numSpotMaps!==y||C.numLightProbes!==F)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+y-b,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=F,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=E,C.numPointShadows=_,C.numSpotShadows=v,C.numSpotMaps=y,C.numLightProbes=F,n.version=Uv++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){let _=l[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function mf(i){let e=new Nv(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Bv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new mf(i),e.set(s,[a])):r>=o.length?(a=new mf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zv=`uniform sampler2D shadow_pass;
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
}`;function kv(i,e,t){let n=new gr,s=new ye,r=new ye,o=new lt,a=new Va({depthPacking:Cd}),c=new Ga,l={},h=t.maxTextureSize,u={[Li]:$t,[$t]:Li,[Jt]:Jt},f=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:Ov,fragmentShader:zv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Je;g.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new De(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ro;let p=this.type;this.render=function(b,F,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),T=i.state;T.setBlending(Ni),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let R=p!==_i&&this.type===_i,P=p===_i&&this.type!==_i;for(let D=0,U=b.length;D<U;D++){let I=b[D],L=I.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let z=L.getFrameExtents();if(s.multiply(z),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,L.mapSize.y=r.y)),L.map===null||R===!0||P===!0){let H=this.type!==_i?{minFilter:Mn,magFilter:Mn}:{};L.map!==null&&L.map.dispose(),L.map=new bn(s.x,s.y,H),L.map.texture.name=I.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();let k=L.getViewportCount();for(let H=0;H<k;H++){let j=L.getViewport(H);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),T.viewport(o),L.updateMatrices(I,H),n=L.getFrustum(),v(F,C,L.camera,I,this.type)}L.isPointLightShadow!==!0&&this.type===_i&&E(L,C),L.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,w)};function E(b,F){let C=e.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new bn(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(F,null,C,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(F,null,C,d,x,null)}function _(b,F,C,S){let M=null,w=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(w!==void 0)M=w;else if(M=C.isPointLight===!0?c:a,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){let T=M.uuid,R=F.uuid,P=l[T];P===void 0&&(P={},l[T]=P);let D=P[R];D===void 0&&(D=M.clone(),P[R]=D,F.addEventListener("dispose",y)),M=D}if(M.visible=F.visible,M.wireframe=F.wireframe,S===_i?M.side=F.shadowSide!==null?F.shadowSide:F.side:M.side=F.shadowSide!==null?F.shadowSide:u[F.side],M.alphaMap=F.alphaMap,M.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,M.map=F.map,M.clipShadows=F.clipShadows,M.clippingPlanes=F.clippingPlanes,M.clipIntersection=F.clipIntersection,M.displacementMap=F.displacementMap,M.displacementScale=F.displacementScale,M.displacementBias=F.displacementBias,M.wireframeLinewidth=F.wireframeLinewidth,M.linewidth=F.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let T=i.properties.get(M);T.light=C}return M}function v(b,F,C,S,M){if(b.visible===!1)return;if(b.layers.test(F.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===_i)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let R=e.update(b),P=b.material;if(Array.isArray(P)){let D=R.groups;for(let U=0,I=D.length;U<I;U++){let L=D[U],z=P[L.materialIndex];if(z&&z.visible){let k=_(b,z,S,M);b.onBeforeShadow(i,b,F,C,R,k,L),i.renderBufferDirect(C,null,R,k,b,L),b.onAfterShadow(i,b,F,C,R,k,L)}}}else if(P.visible){let D=_(b,P,S,M);b.onBeforeShadow(i,b,F,C,R,D,null),i.renderBufferDirect(C,null,R,D,b,null),b.onAfterShadow(i,b,F,C,R,D,null)}}let T=b.children;for(let R=0,P=T.length;R<P;R++)v(T[R],F,C,S,M)}function y(b){b.target.removeEventListener("dispose",y);for(let C in l){let S=l[C],M=b.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Hv={[tc]:nc,[ic]:oc,[sc]:ac,[ys]:rc,[nc]:tc,[oc]:ic,[ac]:sc,[rc]:ys};function Vv(i,e){function t(){let K=!1,we=new lt,Ce=null,Oe=new lt(0,0,0,0);return{setMask:function(Se){Ce!==Se&&!K&&(i.colorMask(Se,Se,Se,Se),Ce=Se)},setLocked:function(Se){K=Se},setClear:function(Se,Me,He,$e,_t){_t===!0&&(Se*=$e,Me*=$e,He*=$e),we.set(Se,Me,He,$e),Oe.equals(we)===!1&&(i.clearColor(Se,Me,He,$e),Oe.copy(we))},reset:function(){K=!1,Ce=null,Oe.set(-1,0,0,0)}}}function n(){let K=!1,we=!1,Ce=null,Oe=null,Se=null;return{setReversed:function(Me){if(we!==Me){let He=e.get("EXT_clip_control");Me?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),we=Me;let $e=Se;Se=null,this.setClear($e)}},getReversed:function(){return we},setTest:function(Me){Me?te(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(Me){Ce!==Me&&!K&&(i.depthMask(Me),Ce=Me)},setFunc:function(Me){if(we&&(Me=Hv[Me]),Oe!==Me){switch(Me){case tc:i.depthFunc(i.NEVER);break;case nc:i.depthFunc(i.ALWAYS);break;case ic:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case sc:i.depthFunc(i.EQUAL);break;case rc:i.depthFunc(i.GEQUAL);break;case oc:i.depthFunc(i.GREATER);break;case ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Oe=Me}},setLocked:function(Me){K=Me},setClear:function(Me){Se!==Me&&(we&&(Me=1-Me),i.clearDepth(Me),Se=Me)},reset:function(){K=!1,Ce=null,Oe=null,Se=null,we=!1}}}function s(){let K=!1,we=null,Ce=null,Oe=null,Se=null,Me=null,He=null,$e=null,_t=null;return{setTest:function(ht){K||(ht?te(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(ht){we!==ht&&!K&&(i.stencilMask(ht),we=ht)},setFunc:function(ht,Si,mi){(Ce!==ht||Oe!==Si||Se!==mi)&&(i.stencilFunc(ht,Si,mi),Ce=ht,Oe=Si,Se=mi)},setOp:function(ht,Si,mi){(Me!==ht||He!==Si||$e!==mi)&&(i.stencilOp(ht,Si,mi),Me=ht,He=Si,$e=mi)},setLocked:function(ht){K=ht},setClear:function(ht){_t!==ht&&(i.clearStencil(ht),_t=ht)},reset:function(){K=!1,we=null,Ce=null,Oe=null,Se=null,Me=null,He=null,$e=null,_t=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,E=null,_=null,v=null,y=null,b=null,F=new Le(0,0,0),C=0,S=!1,M=null,w=null,T=null,R=null,P=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,I=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(L)[1]),U=I>=1):L.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),U=I>=2);let z=null,k={},H=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),Q=new lt().fromArray(H),Y=new lt().fromArray(j);function ee(K,we,Ce,Oe){let Se=new Uint8Array(4),Me=i.createTexture();i.bindTexture(K,Me),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<Ce;He++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,Oe,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(we+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return Me}let $={};$[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(i.DEPTH_TEST),o.setFunc(ys),ne(!1),Z(uh),te(i.CULL_FACE),X(Ni);function te(K){h[K]!==!0&&(i.enable(K),h[K]=!0)}function ge(K){h[K]!==!1&&(i.disable(K),h[K]=!1)}function ve(K,we){return u[K]!==we?(i.bindFramebuffer(K,we),u[K]=we,K===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=we),K===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=we),!0):!1}function be(K,we){let Ce=d,Oe=!1;if(K){Ce=f.get(we),Ce===void 0&&(Ce=[],f.set(we,Ce));let Se=K.textures;if(Ce.length!==Se.length||Ce[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,He=Se.length;Me<He;Me++)Ce[Me]=i.COLOR_ATTACHMENT0+Me;Ce.length=Se.length,Oe=!0}}else Ce[0]!==i.BACK&&(Ce[0]=i.BACK,Oe=!0);Oe&&i.drawBuffers(Ce)}function Re(K){return g!==K?(i.useProgram(K),g=K,!0):!1}let Ve={[ts]:i.FUNC_ADD,[nd]:i.FUNC_SUBTRACT,[id]:i.FUNC_REVERSE_SUBTRACT};Ve[sd]=i.MIN,Ve[rd]=i.MAX;let B={[od]:i.ZERO,[ad]:i.ONE,[cd]:i.SRC_COLOR,[Aa]:i.SRC_ALPHA,[pd]:i.SRC_ALPHA_SATURATE,[dd]:i.DST_COLOR,[hd]:i.DST_ALPHA,[ld]:i.ONE_MINUS_SRC_COLOR,[Ra]:i.ONE_MINUS_SRC_ALPHA,[fd]:i.ONE_MINUS_DST_COLOR,[ud]:i.ONE_MINUS_DST_ALPHA,[md]:i.CONSTANT_COLOR,[gd]:i.ONE_MINUS_CONSTANT_COLOR,[xd]:i.CONSTANT_ALPHA,[vd]:i.ONE_MINUS_CONSTANT_ALPHA};function X(K,we,Ce,Oe,Se,Me,He,$e,_t,ht){if(K===Ni){x===!0&&(ge(i.BLEND),x=!1);return}if(x===!1&&(te(i.BLEND),x=!0),K!==td){if(K!==m||ht!==S){if((p!==ts||v!==ts)&&(i.blendEquation(i.FUNC_ADD),p=ts,v=ts),ht)switch(K){case vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Co:i.blendFunc(i.ONE,i.ONE);break;case dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Co:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}E=null,_=null,y=null,b=null,F.set(0,0,0),C=0,m=K,S=ht}return}Se=Se||we,Me=Me||Ce,He=He||Oe,(we!==p||Se!==v)&&(i.blendEquationSeparate(Ve[we],Ve[Se]),p=we,v=Se),(Ce!==E||Oe!==_||Me!==y||He!==b)&&(i.blendFuncSeparate(B[Ce],B[Oe],B[Me],B[He]),E=Ce,_=Oe,y=Me,b=He),($e.equals(F)===!1||_t!==C)&&(i.blendColor($e.r,$e.g,$e.b,_t),F.copy($e),C=_t),m=K,S=!1}function q(K,we){K.side===Jt?ge(i.CULL_FACE):te(i.CULL_FACE);let Ce=K.side===$t;we&&(Ce=!Ce),ne(Ce),K.blending===vs&&K.transparent===!1?X(Ni):X(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let Oe=K.stencilWrite;a.setTest(Oe),Oe&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),ce(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(K){M!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),M=K)}function Z(K){K!==ju?(te(i.CULL_FACE),K!==w&&(K===uh?i.cullFace(i.BACK):K===Qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),w=K}function re(K){K!==T&&(U&&i.lineWidth(K),T=K)}function ce(K,we,Ce){K?(te(i.POLYGON_OFFSET_FILL),(R!==we||P!==Ce)&&(i.polygonOffset(we,Ce),R=we,P=Ce)):ge(i.POLYGON_OFFSET_FILL)}function le(K){K?te(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function xe(K){K===void 0&&(K=i.TEXTURE0+D-1),z!==K&&(i.activeTexture(K),z=K)}function _e(K,we,Ce){Ce===void 0&&(z===null?Ce=i.TEXTURE0+D-1:Ce=z);let Oe=k[Ce];Oe===void 0&&(Oe={type:void 0,texture:void 0},k[Ce]=Oe),(Oe.type!==K||Oe.texture!==we)&&(z!==Ce&&(i.activeTexture(Ce),z=Ce),i.bindTexture(K,we||$[K]),Oe.type=K,Oe.texture=we)}function N(){let K=k[z];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function J(){try{i.texSubImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function oe(){try{i.texSubImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function he(){try{i.compressedTexSubImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ae(){try{i.texStorage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function me(){try{i.texStorage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function pe(){try{i.texImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ue(){try{i.texImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ee(K){Q.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),Q.copy(K))}function Ne(K){Y.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),Y.copy(K))}function Fe(K,we){let Ce=l.get(we);Ce===void 0&&(Ce=new WeakMap,l.set(we,Ce));let Oe=Ce.get(K);Oe===void 0&&(Oe=i.getUniformBlockIndex(we,K.name),Ce.set(K,Oe))}function Ae(K,we){let Oe=l.get(we).get(K);c.get(we)!==Oe&&(i.uniformBlockBinding(we,Oe,K.__bindingPointIndex),c.set(we,Oe))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},z=null,k={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,E=null,_=null,v=null,y=null,b=null,F=new Le(0,0,0),C=0,S=!1,M=null,w=null,T=null,R=null,P=null,Q.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:ge,bindFramebuffer:ve,drawBuffers:be,useProgram:Re,setBlending:X,setMaterial:q,setFlipSided:ne,setCullFace:Z,setLineWidth:re,setPolygonOffset:ce,setScissorTest:le,activeTexture:xe,bindTexture:_e,unbindTexture:N,compressedTexImage2D:A,compressedTexImage3D:V,texImage2D:pe,texImage3D:ue,updateUBOMapping:Fe,uniformBlockBinding:Ae,texStorage2D:ae,texStorage3D:me,texSubImage2D:J,texSubImage3D:oe,compressedTexSubImage2D:W,compressedTexSubImage3D:he,scissor:Ee,viewport:Ne,reset:Xe}}function Gv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ye,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,A){return d?new OffscreenCanvas(N,A):ao("canvas")}function x(N,A,V){let J=1,oe=_e(N);if((oe.width>V||oe.height>V)&&(J=V/Math.max(oe.width,oe.height)),J<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let W=Math.floor(J*oe.width),he=Math.floor(J*oe.height);u===void 0&&(u=g(W,he));let ae=A?g(W,he):u;return ae.width=W,ae.height=he,ae.getContext("2d").drawImage(N,0,0,W,he),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+W+"x"+he+")."),ae}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),N;return N}function m(N){return N.generateMipmaps}function p(N){i.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(N,A,V,J,oe=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let W=A;if(A===i.RED&&(V===i.FLOAT&&(W=i.R32F),V===i.HALF_FLOAT&&(W=i.R16F),V===i.UNSIGNED_BYTE&&(W=i.R8)),A===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(W=i.R8UI),V===i.UNSIGNED_SHORT&&(W=i.R16UI),V===i.UNSIGNED_INT&&(W=i.R32UI),V===i.BYTE&&(W=i.R8I),V===i.SHORT&&(W=i.R16I),V===i.INT&&(W=i.R32I)),A===i.RG&&(V===i.FLOAT&&(W=i.RG32F),V===i.HALF_FLOAT&&(W=i.RG16F),V===i.UNSIGNED_BYTE&&(W=i.RG8)),A===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(W=i.RG8UI),V===i.UNSIGNED_SHORT&&(W=i.RG16UI),V===i.UNSIGNED_INT&&(W=i.RG32UI),V===i.BYTE&&(W=i.RG8I),V===i.SHORT&&(W=i.RG16I),V===i.INT&&(W=i.RG32I)),A===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(W=i.RGB8UI),V===i.UNSIGNED_SHORT&&(W=i.RGB16UI),V===i.UNSIGNED_INT&&(W=i.RGB32UI),V===i.BYTE&&(W=i.RGB8I),V===i.SHORT&&(W=i.RGB16I),V===i.INT&&(W=i.RGB32I)),A===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),V===i.UNSIGNED_INT&&(W=i.RGBA32UI),V===i.BYTE&&(W=i.RGBA8I),V===i.SHORT&&(W=i.RGBA16I),V===i.INT&&(W=i.RGBA32I)),A===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),A===i.RGBA){let he=oe?ro:at.getTransfer(J);V===i.FLOAT&&(W=i.RGBA32F),V===i.HALF_FLOAT&&(W=i.RGBA16F),V===i.UNSIGNED_BYTE&&(W=he===dt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function v(N,A){let V;return N?A===null||A===rs||A===br?V=i.DEPTH24_STENCIL8:A===ai?V=i.DEPTH32F_STENCIL8:A===Mr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===rs||A===br?V=i.DEPTH_COMPONENT24:A===ai?V=i.DEPTH_COMPONENT32F:A===Mr&&(V=i.DEPTH_COMPONENT16),V}function y(N,A){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==Mn&&N.minFilter!==gt?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function b(N){let A=N.target;A.removeEventListener("dispose",b),C(A),A.isVideoTexture&&h.delete(A)}function F(N){let A=N.target;A.removeEventListener("dispose",F),M(A)}function C(N){let A=n.get(N);if(A.__webglInit===void 0)return;let V=N.source,J=f.get(V);if(J){let oe=J[A.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&S(N),Object.keys(J).length===0&&f.delete(V)}n.remove(N)}function S(N){let A=n.get(N);i.deleteTexture(A.__webglTexture);let V=N.source,J=f.get(V);delete J[A.__cacheKey],o.memory.textures--}function M(N){let A=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(A.__webglFramebuffer[J]))for(let oe=0;oe<A.__webglFramebuffer[J].length;oe++)i.deleteFramebuffer(A.__webglFramebuffer[J][oe]);else i.deleteFramebuffer(A.__webglFramebuffer[J]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[J])}else{if(Array.isArray(A.__webglFramebuffer))for(let J=0;J<A.__webglFramebuffer.length;J++)i.deleteFramebuffer(A.__webglFramebuffer[J]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let J=0;J<A.__webglColorRenderbuffer.length;J++)A.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[J]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let V=N.textures;for(let J=0,oe=V.length;J<oe;J++){let W=n.get(V[J]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(V[J])}n.remove(N)}let w=0;function T(){w=0}function R(){let N=w;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),w+=1,N}function P(N){let A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function D(N,A){let V=n.get(N);if(N.isVideoTexture&&le(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&V.__version!==N.version){let J=N.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,N,A);return}}else N.isExternalTexture&&(V.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+A)}function U(N,A){let V=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&V.__version!==N.version){$(V,N,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+A)}function I(N,A){let V=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&V.__version!==N.version){$(V,N,A);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+A)}function L(N,A){let V=n.get(N);if(N.version>0&&V.__version!==N.version){te(V,N,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+A)}let z={[bt]:i.REPEAT,[es]:i.CLAMP_TO_EDGE,[Ca]:i.MIRRORED_REPEAT},k={[Mn]:i.NEAREST,[Ad]:i.NEAREST_MIPMAP_NEAREST,[Po]:i.NEAREST_MIPMAP_LINEAR,[gt]:i.LINEAR,[dc]:i.LINEAR_MIPMAP_NEAREST,[Rt]:i.LINEAR_MIPMAP_LINEAR},H={[Pd]:i.NEVER,[Bd]:i.ALWAYS,[Ld]:i.LESS,[bh]:i.LEQUAL,[Dd]:i.EQUAL,[Nd]:i.GEQUAL,[Ud]:i.GREATER,[Fd]:i.NOTEQUAL};function j(N,A){if(A.type===ai&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===gt||A.magFilter===dc||A.magFilter===Po||A.magFilter===Rt||A.minFilter===gt||A.minFilter===dc||A.minFilter===Po||A.minFilter===Rt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,z[A.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,z[A.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,z[A.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,k[A.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,k[A.minFilter]),A.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,H[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Mn||A.minFilter!==Po&&A.minFilter!==Rt||A.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Q(N,A){let V=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",b));let J=A.source,oe=f.get(J);oe===void 0&&(oe={},f.set(J,oe));let W=P(A);if(W!==N.__cacheKey){oe[W]===void 0&&(oe[W]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),oe[W].usedTimes++;let he=oe[N.__cacheKey];he!==void 0&&(oe[N.__cacheKey].usedTimes--,he.usedTimes===0&&S(A)),N.__cacheKey=W,N.__webglTexture=oe[W].texture}return V}function Y(N,A,V){return Math.floor(Math.floor(N/V)/A)}function ee(N,A,V,J){let W=N.updateRanges;if(W.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,V,J,A.data);else{W.sort((ue,Ee)=>ue.start-Ee.start);let he=0;for(let ue=1;ue<W.length;ue++){let Ee=W[he],Ne=W[ue],Fe=Ee.start+Ee.count,Ae=Y(Ne.start,A.width,4),Xe=Y(Ee.start,A.width,4);Ne.start<=Fe+1&&Ae===Xe&&Y(Ne.start+Ne.count-1,A.width,4)===Ae?Ee.count=Math.max(Ee.count,Ne.start+Ne.count-Ee.start):(++he,W[he]=Ne)}W.length=he+1;let ae=i.getParameter(i.UNPACK_ROW_LENGTH),me=i.getParameter(i.UNPACK_SKIP_PIXELS),pe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let ue=0,Ee=W.length;ue<Ee;ue++){let Ne=W[ue],Fe=Math.floor(Ne.start/4),Ae=Math.ceil(Ne.count/4),Xe=Fe%A.width,K=Math.floor(Fe/A.width),we=Ae,Ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,K),t.texSubImage2D(i.TEXTURE_2D,0,Xe,K,we,Ce,V,J,A.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,me),i.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function $(N,A,V){let J=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(J=i.TEXTURE_3D);let oe=Q(N,A),W=A.source;t.bindTexture(J,N.__webglTexture,i.TEXTURE0+V);let he=n.get(W);if(W.version!==he.__version||oe===!0){t.activeTexture(i.TEXTURE0+V);let ae=at.getPrimaries(at.workingColorSpace),me=A.colorSpace===Oi?null:at.getPrimaries(A.colorSpace),pe=A.colorSpace===Oi||ae===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let ue=x(A.image,!1,s.maxTextureSize);ue=xe(A,ue);let Ee=r.convert(A.format,A.colorSpace),Ne=r.convert(A.type),Fe=_(A.internalFormat,Ee,Ne,A.colorSpace,A.isVideoTexture);j(J,A);let Ae,Xe=A.mipmaps,K=A.isVideoTexture!==!0,we=he.__version===void 0||oe===!0,Ce=W.dataReady,Oe=y(A,ue);if(A.isDepthTexture)Fe=v(A.format===Er,A.type),we&&(K?t.texStorage2D(i.TEXTURE_2D,1,Fe,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,Fe,ue.width,ue.height,0,Ee,Ne,null));else if(A.isDataTexture)if(Xe.length>0){K&&we&&t.texStorage2D(i.TEXTURE_2D,Oe,Fe,Xe[0].width,Xe[0].height);for(let Se=0,Me=Xe.length;Se<Me;Se++)Ae=Xe[Se],K?Ce&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Ae.width,Ae.height,Ee,Ne,Ae.data):t.texImage2D(i.TEXTURE_2D,Se,Fe,Ae.width,Ae.height,0,Ee,Ne,Ae.data);A.generateMipmaps=!1}else K?(we&&t.texStorage2D(i.TEXTURE_2D,Oe,Fe,ue.width,ue.height),Ce&&ee(A,ue,Ee,Ne)):t.texImage2D(i.TEXTURE_2D,0,Fe,ue.width,ue.height,0,Ee,Ne,ue.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){K&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,Fe,Xe[0].width,Xe[0].height,ue.depth);for(let Se=0,Me=Xe.length;Se<Me;Se++)if(Ae=Xe[Se],A.format!==Wn)if(Ee!==null)if(K){if(Ce)if(A.layerUpdates.size>0){let He=Ih(Ae.width,Ae.height,A.format,A.type);for(let $e of A.layerUpdates){let _t=Ae.data.subarray($e*He/Ae.data.BYTES_PER_ELEMENT,($e+1)*He/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,$e,Ae.width,Ae.height,1,Ee,_t)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,Ae.width,Ae.height,ue.depth,Ee,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,Fe,Ae.width,Ae.height,ue.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else K?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,Ae.width,Ae.height,ue.depth,Ee,Ne,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,Fe,Ae.width,Ae.height,ue.depth,0,Ee,Ne,Ae.data)}else{K&&we&&t.texStorage2D(i.TEXTURE_2D,Oe,Fe,Xe[0].width,Xe[0].height);for(let Se=0,Me=Xe.length;Se<Me;Se++)Ae=Xe[Se],A.format!==Wn?Ee!==null?K?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,Ae.width,Ae.height,Ee,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,Fe,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):K?Ce&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Ae.width,Ae.height,Ee,Ne,Ae.data):t.texImage2D(i.TEXTURE_2D,Se,Fe,Ae.width,Ae.height,0,Ee,Ne,Ae.data)}else if(A.isDataArrayTexture)if(K){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,Fe,ue.width,ue.height,ue.depth),Ce)if(A.layerUpdates.size>0){let Se=Ih(ue.width,ue.height,A.format,A.type);for(let Me of A.layerUpdates){let He=ue.data.subarray(Me*Se/ue.data.BYTES_PER_ELEMENT,(Me+1)*Se/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Me,ue.width,ue.height,1,Ee,Ne,He)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Ee,Ne,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,ue.width,ue.height,ue.depth,0,Ee,Ne,ue.data);else if(A.isData3DTexture)K?(we&&t.texStorage3D(i.TEXTURE_3D,Oe,Fe,ue.width,ue.height,ue.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Ee,Ne,ue.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,ue.width,ue.height,ue.depth,0,Ee,Ne,ue.data);else if(A.isFramebufferTexture){if(we)if(K)t.texStorage2D(i.TEXTURE_2D,Oe,Fe,ue.width,ue.height);else{let Se=ue.width,Me=ue.height;for(let He=0;He<Oe;He++)t.texImage2D(i.TEXTURE_2D,He,Fe,Se,Me,0,Ee,Ne,null),Se>>=1,Me>>=1}}else if(Xe.length>0){if(K&&we){let Se=_e(Xe[0]);t.texStorage2D(i.TEXTURE_2D,Oe,Fe,Se.width,Se.height)}for(let Se=0,Me=Xe.length;Se<Me;Se++)Ae=Xe[Se],K?Ce&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Ee,Ne,Ae):t.texImage2D(i.TEXTURE_2D,Se,Fe,Ee,Ne,Ae);A.generateMipmaps=!1}else if(K){if(we){let Se=_e(ue);t.texStorage2D(i.TEXTURE_2D,Oe,Fe,Se.width,Se.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,Ne,ue)}else t.texImage2D(i.TEXTURE_2D,0,Fe,Ee,Ne,ue);m(A)&&p(J),he.__version=W.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function te(N,A,V){if(A.image.length!==6)return;let J=Q(N,A),oe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+V);let W=n.get(oe);if(oe.version!==W.__version||J===!0){t.activeTexture(i.TEXTURE0+V);let he=at.getPrimaries(at.workingColorSpace),ae=A.colorSpace===Oi?null:at.getPrimaries(A.colorSpace),me=A.colorSpace===Oi||he===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let pe=A.isCompressedTexture||A.image[0].isCompressedTexture,ue=A.image[0]&&A.image[0].isDataTexture,Ee=[];for(let Me=0;Me<6;Me++)!pe&&!ue?Ee[Me]=x(A.image[Me],!0,s.maxCubemapSize):Ee[Me]=ue?A.image[Me].image:A.image[Me],Ee[Me]=xe(A,Ee[Me]);let Ne=Ee[0],Fe=r.convert(A.format,A.colorSpace),Ae=r.convert(A.type),Xe=_(A.internalFormat,Fe,Ae,A.colorSpace),K=A.isVideoTexture!==!0,we=W.__version===void 0||J===!0,Ce=oe.dataReady,Oe=y(A,Ne);j(i.TEXTURE_CUBE_MAP,A);let Se;if(pe){K&&we&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,Xe,Ne.width,Ne.height);for(let Me=0;Me<6;Me++){Se=Ee[Me].mipmaps;for(let He=0;He<Se.length;He++){let $e=Se[He];A.format!==Wn?Fe!==null?K?Ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He,0,0,$e.width,$e.height,Fe,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He,Xe,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He,0,0,$e.width,$e.height,Fe,Ae,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He,Xe,$e.width,$e.height,0,Fe,Ae,$e.data)}}}else{if(Se=A.mipmaps,K&&we){Se.length>0&&Oe++;let Me=_e(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,Xe,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(ue){K?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Ee[Me].width,Ee[Me].height,Fe,Ae,Ee[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Xe,Ee[Me].width,Ee[Me].height,0,Fe,Ae,Ee[Me].data);for(let He=0;He<Se.length;He++){let _t=Se[He].image[Me].image;K?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He+1,0,0,_t.width,_t.height,Fe,Ae,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He+1,Xe,_t.width,_t.height,0,Fe,Ae,_t.data)}}else{K?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Fe,Ae,Ee[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Xe,Fe,Ae,Ee[Me]);for(let He=0;He<Se.length;He++){let $e=Se[He];K?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He+1,0,0,Fe,Ae,$e.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He+1,Xe,Fe,Ae,$e.image[Me])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),W.__version=oe.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function ge(N,A,V,J,oe,W){let he=r.convert(V.format,V.colorSpace),ae=r.convert(V.type),me=_(V.internalFormat,he,ae,V.colorSpace),pe=n.get(A),ue=n.get(V);if(ue.__renderTarget=A,!pe.__hasExternalTextures){let Ee=Math.max(1,A.width>>W),Ne=Math.max(1,A.height>>W);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,W,me,Ee,Ne,A.depth,0,he,ae,null):t.texImage2D(oe,W,me,Ee,Ne,0,he,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),ce(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,oe,ue.__webglTexture,0,re(A)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,oe,ue.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(N,A,V){if(i.bindRenderbuffer(i.RENDERBUFFER,N),A.depthBuffer){let J=A.depthTexture,oe=J&&J.isDepthTexture?J.type:null,W=v(A.stencilBuffer,oe),he=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=re(A);ce(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,W,A.width,A.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,W,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,W,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,N)}else{let J=A.textures;for(let oe=0;oe<J.length;oe++){let W=J[oe],he=r.convert(W.format,W.colorSpace),ae=r.convert(W.type),me=_(W.internalFormat,he,ae,W.colorSpace),pe=re(A);V&&ce(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,me,A.width,A.height):ce(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,me,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,me,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(N,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(A.depthTexture);J.__renderTarget=A,(!J.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),D(A.depthTexture,0);let oe=J.__webglTexture,W=re(A);if(A.depthTexture.format===hr)ce(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(A.depthTexture.format===Er)ce(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Re(N){let A=n.get(N),V=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){let J=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),J){let oe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,J.removeEventListener("dispose",oe)};J.addEventListener("dispose",oe),A.__depthDisposeCallback=oe}A.__boundDepthTexture=J}if(N.depthTexture&&!A.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let J=N.texture.mipmaps;J&&J.length>0?be(A.__webglFramebuffer[0],N):be(A.__webglFramebuffer,N)}else if(V){A.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[J]),A.__webglDepthbuffer[J]===void 0)A.__webglDepthbuffer[J]=i.createRenderbuffer(),ve(A.__webglDepthbuffer[J],N,!1);else{let oe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=A.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,W)}}else{let J=N.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ve(A.__webglDepthbuffer,N,!1);else{let oe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,W)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(N,A,V){let J=n.get(N);A!==void 0&&ge(J.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Re(N)}function B(N){let A=N.texture,V=n.get(N),J=n.get(A);N.addEventListener("dispose",F);let oe=N.textures,W=N.isWebGLCubeRenderTarget===!0,he=oe.length>1;if(he||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=A.version,o.memory.textures++),W){V.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer[ae]=[];for(let me=0;me<A.mipmaps.length;me++)V.__webglFramebuffer[ae][me]=i.createFramebuffer()}else V.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer=[];for(let ae=0;ae<A.mipmaps.length;ae++)V.__webglFramebuffer[ae]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(he)for(let ae=0,me=oe.length;ae<me;ae++){let pe=n.get(oe[ae]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&ce(N)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ae=0;ae<oe.length;ae++){let me=oe[ae];V.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ae]);let pe=r.convert(me.format,me.colorSpace),ue=r.convert(me.type),Ee=_(me.internalFormat,pe,ue,me.colorSpace,N.isXRRenderTarget===!0),Ne=re(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Ee,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,V.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(V.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),j(i.TEXTURE_CUBE_MAP,A);for(let ae=0;ae<6;ae++)if(A.mipmaps&&A.mipmaps.length>0)for(let me=0;me<A.mipmaps.length;me++)ge(V.__webglFramebuffer[ae][me],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,me);else ge(V.__webglFramebuffer[ae],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(A)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let ae=0,me=oe.length;ae<me;ae++){let pe=oe[ae],ue=n.get(pe),Ee=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ee=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,ue.__webglTexture),j(Ee,pe),ge(V.__webglFramebuffer,N,pe,i.COLOR_ATTACHMENT0+ae,Ee,0),m(pe)&&p(Ee)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ae=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,J.__webglTexture),j(ae,A),A.mipmaps&&A.mipmaps.length>0)for(let me=0;me<A.mipmaps.length;me++)ge(V.__webglFramebuffer[me],N,A,i.COLOR_ATTACHMENT0,ae,me);else ge(V.__webglFramebuffer,N,A,i.COLOR_ATTACHMENT0,ae,0);m(A)&&p(ae),t.unbindTexture()}N.depthBuffer&&Re(N)}function X(N){let A=N.textures;for(let V=0,J=A.length;V<J;V++){let oe=A[V];if(m(oe)){let W=E(N),he=n.get(oe).__webglTexture;t.bindTexture(W,he),p(W),t.unbindTexture()}}}let q=[],ne=[];function Z(N){if(N.samples>0){if(ce(N)===!1){let A=N.textures,V=N.width,J=N.height,oe=i.COLOR_BUFFER_BIT,W=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(N),ae=A.length>1;if(ae)for(let pe=0;pe<A.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer);let me=N.texture.mipmaps;me&&me.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let pe=0;pe<A.length;pe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[pe]);let ue=n.get(A[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,oe,i.NEAREST),c===!0&&(q.length=0,ne.length=0,q.push(i.COLOR_ATTACHMENT0+pe),N.depthBuffer&&N.resolveDepthBuffer===!1&&(q.push(W),ne.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let pe=0;pe<A.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,he.__webglColorRenderbuffer[pe]);let ue=n.get(A[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let A=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function re(N){return Math.min(s.maxSamples,N.samples)}function ce(N){let A=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function le(N){let A=o.render.frame;h.get(N)!==A&&(h.set(N,A),N.update())}function xe(N,A){let V=N.colorSpace,J=N.format,oe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||V!==_s&&V!==Oi&&(at.getTransfer(V)===dt?(J!==Wn||oe!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),A}function _e(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=T,this.setTexture2D=D,this.setTexture2DArray=U,this.setTexture3D=I,this.setTextureCube=L,this.rebindTextures=Ve,this.setupRenderTarget=B,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ce}function Wv(i,e){function t(n,s=Oi){let r,o=at.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mh)return i.BYTE;if(n===gh)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===fc)return i.INT;if(n===rs)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===Mi)return i.HALF_FLOAT;if(n===yh)return i.ALPHA;if(n===_h)return i.RGB;if(n===Wn)return i.RGBA;if(n===hr)return i.DEPTH_COMPONENT;if(n===Er)return i.DEPTH_STENCIL;if(n===gc)return i.RED;if(n===xc)return i.RED_INTEGER;if(n===Mh)return i.RG;if(n===vc)return i.RG_INTEGER;if(n===yc)return i.RGBA_INTEGER;if(n===Lo||n===Do||n===Uo||n===Fo)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_c||n===Mc||n===bc||n===Ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sc||n===wc||n===Tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sc||n===wc)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Uc||n===Fc||n===Nc||n===Bc||n===Oc||n===zc||n===kc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ac)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ic)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hc||n===Vc||n===Gc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Hc)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wc||n===Xc||n===qc||n===Yc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qv=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new go(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tt({vertexShader:Xv,fragmentShader:qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new De(new Et(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends Di{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Gh,p={},E=t.getContextAttributes(),_=null,v=null,y=[],b=[],F=new ye,C=null,S=new zt;S.viewport=new lt;let M=new zt;M.viewport=new lt;let w=[S,M],T=new ec,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let te=y[$];return te===void 0&&(te=new pr,y[$]=te),te.getTargetRaySpace()},this.getControllerGrip=function($){let te=y[$];return te===void 0&&(te=new pr,y[$]=te),te.getGripSpace()},this.getHand=function($){let te=y[$];return te===void 0&&(te=new pr,y[$]=te),te.getHandSpace()};function D($){let te=b.indexOf($.inputSource);if(te===-1)return;let ge=y[te];ge!==void 0&&(ge.update($.inputSource,$.frame,l||o),ge.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",I);for(let $=0;$<y.length;$++){let te=b[$];te!==null&&(b[$]=null,y[$].disconnect(te))}R=null,P=null,m.reset();for(let $ in p)delete p[$];e.setRenderTarget(_),d=null,f=null,u=null,s=null,v=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",I),E.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(F),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,ve=null,be=null;E.depth&&(be=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=E.stencil?Er:hr,ve=E.stencil?br:rs);let Re={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Re),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new bn(f.textureWidth,f.textureHeight,{format:Wn,type:oi,depthTexture:new mo(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ge={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new bn(d.framebufferWidth,d.framebufferHeight,{format:Wn,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function I($){for(let te=0;te<$.removed.length;te++){let ge=$.removed[te],ve=b.indexOf(ge);ve>=0&&(b[ve]=null,y[ve].disconnect(ge))}for(let te=0;te<$.added.length;te++){let ge=$.added[te],ve=b.indexOf(ge);if(ve===-1){for(let Re=0;Re<y.length;Re++)if(Re>=b.length){b.push(ge),ve=Re;break}else if(b[Re]===null){b[Re]=ge,ve=Re;break}if(ve===-1)break}let be=y[ve];be&&be.connect(ge)}}let L=new G,z=new G;function k($,te,ge){L.setFromMatrixPosition(te.matrixWorld),z.setFromMatrixPosition(ge.matrixWorld);let ve=L.distanceTo(z),be=te.projectionMatrix.elements,Re=ge.projectionMatrix.elements,Ve=be[14]/(be[10]-1),B=be[14]/(be[10]+1),X=(be[9]+1)/be[5],q=(be[9]-1)/be[5],ne=(be[8]-1)/be[0],Z=(Re[8]+1)/Re[0],re=Ve*ne,ce=Ve*Z,le=ve/(-ne+Z),xe=le*-ne;if(te.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(xe),$.translateZ(le),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),be[10]===-1)$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let _e=Ve+le,N=B+le,A=re-xe,V=ce+(ve-xe),J=X*B/N*_e,oe=q*B/N*_e;$.projectionMatrix.makePerspective(A,V,J,oe,_e,N),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function H($,te){te===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(te.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let te=$.near,ge=$.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),T.near=M.near=S.near=te,T.far=M.far=S.far=ge,(R!==T.near||P!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),R=T.near,P=T.far),T.layers.mask=$.layers.mask|6,S.layers.mask=T.layers.mask&3,M.layers.mask=T.layers.mask&5;let ve=$.parent,be=T.cameras;H(T,ve);for(let Re=0;Re<be.length;Re++)H(be[Re],ve);be.length===2?k(T,S,M):T.projectionMatrix.copy(S.projectionMatrix),j($,T,ve)};function j($,te,ge){ge===null?$.matrix.copy(te.matrixWorld):($.matrix.copy(ge.matrixWorld),$.matrix.invert(),$.matrix.multiply(te.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ur*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(T)},this.getCameraTexture=function($){return p[$]};let Q=null;function Y($,te){if(h=te.getViewerPose(l||o),g=te,h!==null){let ge=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let ve=!1;ge.length!==T.cameras.length&&(T.cameras.length=0,ve=!0);for(let B=0;B<ge.length;B++){let X=ge[B],q=null;if(d!==null)q=d.getViewport(X);else{let Z=u.getViewSubImage(f,X);q=Z.viewport,B===0&&(e.setRenderTargetTextures(v,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(v))}let ne=w[B];ne===void 0&&(ne=new zt,ne.layers.enable(B),ne.viewport=new lt,w[B]=ne),ne.matrix.fromArray(X.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(X.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(q.x,q.y,q.width,q.height),B===0&&(T.matrix.copy(ne.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),ve===!0&&T.cameras.push(ne)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let B=u.getDepthInformation(ge[0]);B&&B.isValid&&B.texture&&m.init(B,s.renderState)}if(be&&be.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let B=0;B<ge.length;B++){let X=ge[B].camera;if(X){let q=p[X];q||(q=new go,p[X]=q);let ne=u.getCameraImage(X);q.sourceTexture=ne}}}}for(let ge=0;ge<y.length;ge++){let ve=b[ge],be=y[ge];ve!==null&&be!==void 0&&be.update(ve,te,l||o)}Q&&Q($,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let ee=new gf;ee.setAnimationLoop(Y),this.setAnimationLoop=function($){Q=$},this.dispose=function(){}}},Fs=new En,Yv=new it;function Zv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Th(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,E,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$t&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$t&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=e.get(p),_=E.envMap,v=E.envMapRotation;_&&(m.envMap.value=_,Fs.copy(v),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),m.envMapRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(Fs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,E,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$t&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let E=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,_){let v=_.program;n.uniformBlockBinding(E,v)}function l(E,_){let v=s[E.id];v===void 0&&(g(E),v=h(E),s[E.id]=v,E.addEventListener("dispose",m));let y=_.program;n.updateUBOMapping(E,y);let b=e.render.frame;r[E.id]!==b&&(f(E),r[E.id]=b)}function h(E){let _=u();E.__bindingPointIndex=_;let v=i.createBuffer(),y=E.__size,b=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let _=s[E.id],v=E.uniforms,y=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,F=v.length;b<F;b++){let C=Array.isArray(v[b])?v[b]:[v[b]];for(let S=0,M=C.length;S<M;S++){let w=C[S];if(d(w,b,S,y)===!0){let T=w.__offset,R=Array.isArray(w.value)?w.value:[w.value],P=0;for(let D=0;D<R.length;D++){let U=R[D],I=x(U);typeof U=="number"||typeof U=="boolean"?(w.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,T+P,w.__data)):U.isMatrix3?(w.__data[0]=U.elements[0],w.__data[1]=U.elements[1],w.__data[2]=U.elements[2],w.__data[3]=0,w.__data[4]=U.elements[3],w.__data[5]=U.elements[4],w.__data[6]=U.elements[5],w.__data[7]=0,w.__data[8]=U.elements[6],w.__data[9]=U.elements[7],w.__data[10]=U.elements[8],w.__data[11]=0):(U.toArray(w.__data,P),P+=I.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,T,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,_,v,y){let b=E.value,F=_+"_"+v;if(y[F]===void 0)return typeof b=="number"||typeof b=="boolean"?y[F]=b:y[F]=b.clone(),!0;{let C=y[F];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return y[F]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(E){let _=E.uniforms,v=0,y=16;for(let F=0,C=_.length;F<C;F++){let S=Array.isArray(_[F])?_[F]:[_[F]];for(let M=0,w=S.length;M<w;M++){let T=S[M],R=Array.isArray(T.value)?T.value:[T.value];for(let P=0,D=R.length;P<D;P++){let U=R[P],I=x(U),L=v%y,z=L%I.boundary,k=L+z;v+=z,k!==0&&y-k<I.storage&&(v+=y-k),T.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=v,v+=I.storage}}}let b=v%y;return b>0&&(v+=y-b),E.__size=v,E.__cache={},this}function x(E){let _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=48,_.storage=48):E.isMatrix4?(_.boundary=64,_.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),_}function m(E){let _=E.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Qc=class{constructor(e={}){let{canvas:t=Od(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,E=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,y=!1;this._outputColorSpace=Mt;let b=0,F=0,C=null,S=-1,M=null,w=new lt,T=new lt,R=null,P=new Le(0),D=0,U=t.width,I=t.height,L=1,z=null,k=null,H=new lt(0,0,U,I),j=new lt(0,0,U,I),Q=!1,Y=new gr,ee=!1,$=!1,te=new it,ge=new G,ve=new lt,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Ve(){return C===null?L:1}let B=n;function X(O,ie){return t.getContext(O,ie)}try{let O={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Se,!1),B===null){let ie="webgl2";if(B=X(ie,O),B===null)throw X(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let q,ne,Z,re,ce,le,xe,_e,N,A,V,J,oe,W,he,ae,me,pe,ue,Ee,Ne,Fe,Ae,Xe;function K(){q=new fx(B),q.init(),Fe=new Wv(B,q),ne=new ox(B,q,e,Fe),Z=new Vv(B,q),ne.reversedDepthBuffer&&f&&Z.buffers.depth.setReversed(!0),re=new gx(B),ce=new Cv,le=new Gv(B,q,Z,ce,ne,Fe,re),xe=new cx(v),_e=new dx(v),N=new b0(B),Ae=new sx(B,N),A=new px(B,N,re,Ae),V=new vx(B,A,N,re),ue=new xx(B,ne,le),ae=new ax(ce),J=new Rv(v,xe,_e,q,ne,Ae,ae),oe=new Zv(v,ce),W=new Pv,he=new Bv(q),pe=new ix(v,xe,_e,Z,V,d,c),me=new kv(v,V,ne),Xe=new Jv(B,re,ne,Z),Ee=new rx(B,q,re),Ne=new mx(B,q,re),re.programs=J.programs,v.capabilities=ne,v.extensions=q,v.properties=ce,v.renderLists=W,v.shadowMap=me,v.state=Z,v.info=re}K();let we=new Wh(v,B);this.xr=we,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let O=q.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=q.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(O){O!==void 0&&(L=O,this.setSize(U,I,!1))},this.getSize=function(O){return O.set(U,I)},this.setSize=function(O,ie,de=!0){if(we.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=O,I=ie,t.width=Math.floor(O*L),t.height=Math.floor(ie*L),de===!0&&(t.style.width=O+"px",t.style.height=ie+"px"),this.setViewport(0,0,O,ie)},this.getDrawingBufferSize=function(O){return O.set(U*L,I*L).floor()},this.setDrawingBufferSize=function(O,ie,de){U=O,I=ie,L=de,t.width=Math.floor(O*de),t.height=Math.floor(ie*de),this.setViewport(0,0,O,ie)},this.getCurrentViewport=function(O){return O.copy(w)},this.getViewport=function(O){return O.copy(H)},this.setViewport=function(O,ie,de,fe){O.isVector4?H.set(O.x,O.y,O.z,O.w):H.set(O,ie,de,fe),Z.viewport(w.copy(H).multiplyScalar(L).round())},this.getScissor=function(O){return O.copy(j)},this.setScissor=function(O,ie,de,fe){O.isVector4?j.set(O.x,O.y,O.z,O.w):j.set(O,ie,de,fe),Z.scissor(T.copy(j).multiplyScalar(L).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(O){Z.setScissorTest(Q=O)},this.setOpaqueSort=function(O){z=O},this.setTransparentSort=function(O){k=O},this.getClearColor=function(O){return O.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor(...arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha(...arguments)},this.clear=function(O=!0,ie=!0,de=!0){let fe=0;if(O){let se=!1;if(C!==null){let Te=C.texture.format;se=Te===yc||Te===vc||Te===xc}if(se){let Te=C.texture.type,Ue=Te===oi||Te===rs||Te===Mr||Te===br||Te===pc||Te===mc,ke=pe.getClearColor(),ze=pe.getClearAlpha(),Ye=ke.r,Ze=ke.g,Ge=ke.b;Ue?(g[0]=Ye,g[1]=Ze,g[2]=Ge,g[3]=ze,B.clearBufferuiv(B.COLOR,0,g)):(x[0]=Ye,x[1]=Ze,x[2]=Ge,x[3]=ze,B.clearBufferiv(B.COLOR,0,x))}else fe|=B.COLOR_BUFFER_BIT}ie&&(fe|=B.DEPTH_BUFFER_BIT),de&&(fe|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),pe.dispose(),W.dispose(),he.dispose(),ce.dispose(),xe.dispose(),_e.dispose(),V.dispose(),Ae.dispose(),Xe.dispose(),J.dispose(),we.dispose(),we.removeEventListener("sessionstart",mi),we.removeEventListener("sessionend",mu),ls.stop()};function Ce(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let O=re.autoReset,ie=me.enabled,de=me.autoUpdate,fe=me.needsUpdate,se=me.type;K(),re.autoReset=O,me.enabled=ie,me.autoUpdate=de,me.needsUpdate=fe,me.type=se}function Se(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Me(O){let ie=O.target;ie.removeEventListener("dispose",Me),He(ie)}function He(O){$e(O),ce.remove(O)}function $e(O){let ie=ce.get(O).programs;ie!==void 0&&(ie.forEach(function(de){J.releaseProgram(de)}),O.isShaderMaterial&&J.releaseShaderCache(O))}this.renderBufferDirect=function(O,ie,de,fe,se,Te){ie===null&&(ie=be);let Ue=se.isMesh&&se.matrixWorld.determinant()<0,ke=kp(O,ie,de,fe,se);Z.setMaterial(fe,Ue);let ze=de.index,Ye=1;if(fe.wireframe===!0){if(ze=A.getWireframeAttribute(de),ze===void 0)return;Ye=2}let Ze=de.drawRange,Ge=de.attributes.position,ot=Ze.start*Ye,ft=(Ze.start+Ze.count)*Ye;Te!==null&&(ot=Math.max(ot,Te.start*Ye),ft=Math.min(ft,(Te.start+Te.count)*Ye)),ze!==null?(ot=Math.max(ot,0),ft=Math.min(ft,ze.count)):Ge!=null&&(ot=Math.max(ot,0),ft=Math.min(ft,Ge.count));let Ft=ft-ot;if(Ft<0||Ft===1/0)return;Ae.setup(se,fe,ke,de,ze);let St,mt=Ee;if(ze!==null&&(St=N.get(ze),mt=Ne,mt.setIndex(St)),se.isMesh)fe.wireframe===!0?(Z.setLineWidth(fe.wireframeLinewidth*Ve()),mt.setMode(B.LINES)):mt.setMode(B.TRIANGLES);else if(se.isLine){let qe=fe.linewidth;qe===void 0&&(qe=1),Z.setLineWidth(qe*Ve()),se.isLineSegments?mt.setMode(B.LINES):se.isLineLoop?mt.setMode(B.LINE_LOOP):mt.setMode(B.LINE_STRIP)}else se.isPoints?mt.setMode(B.POINTS):se.isSprite&&mt.setMode(B.TRIANGLES);if(se.isBatchedMesh)if(se._multiDrawInstances!==null)dr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount,se._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))mt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let qe=se._multiDrawStarts,Ct=se._multiDrawCounts,ct=se._multiDrawCount,Rn=ze?N.get(ze).bytesPerElement:1,Zs=ce.get(fe).currentProgram.getUniforms();for(let Cn=0;Cn<ct;Cn++)Zs.setValue(B,"_gl_DrawID",Cn),mt.render(qe[Cn]/Rn,Ct[Cn])}else if(se.isInstancedMesh)mt.renderInstances(ot,Ft,se.count);else if(de.isInstancedBufferGeometry){let qe=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Ct=Math.min(de.instanceCount,qe);mt.renderInstances(ot,Ft,Ct)}else mt.render(ot,Ft)};function _t(O,ie,de){O.transparent===!0&&O.side===Jt&&O.forceSinglePass===!1?(O.side=$t,O.needsUpdate=!0,ia(O,ie,de),O.side=Li,O.needsUpdate=!0,ia(O,ie,de),O.side=Jt):ia(O,ie,de)}this.compile=function(O,ie,de=null){de===null&&(de=O),p=he.get(de),p.init(ie),_.push(p),de.traverseVisible(function(se){se.isLight&&se.layers.test(ie.layers)&&(p.pushLight(se),se.castShadow&&p.pushShadow(se))}),O!==de&&O.traverseVisible(function(se){se.isLight&&se.layers.test(ie.layers)&&(p.pushLight(se),se.castShadow&&p.pushShadow(se))}),p.setupLights();let fe=new Set;return O.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Te=se.material;if(Te)if(Array.isArray(Te))for(let Ue=0;Ue<Te.length;Ue++){let ke=Te[Ue];_t(ke,de,se),fe.add(ke)}else _t(Te,de,se),fe.add(Te)}),p=_.pop(),fe},this.compileAsync=function(O,ie,de=null){let fe=this.compile(O,ie,de);return new Promise(se=>{function Te(){if(fe.forEach(function(Ue){ce.get(Ue).currentProgram.isReady()&&fe.delete(Ue)}),fe.size===0){se(O);return}setTimeout(Te,10)}q.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let ht=null;function Si(O){ht&&ht(O)}function mi(){ls.stop()}function mu(){ls.start()}let ls=new gf;ls.setAnimationLoop(Si),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(O){ht=O,we.setAnimationLoop(O),O===null?ls.stop():ls.start()},we.addEventListener("sessionstart",mi),we.addEventListener("sessionend",mu),this.render=function(O,ie){if(ie!==void 0&&ie.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(we.cameraAutoUpdate===!0&&we.updateCamera(ie),ie=we.getCamera()),O.isScene===!0&&O.onBeforeRender(v,O,ie,C),p=he.get(O,_.length),p.init(ie),_.push(p),te.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),Y.setFromProjectionMatrix(te,si,ie.reversedDepth),$=this.localClippingEnabled,ee=ae.init(this.clippingPlanes,$),m=W.get(O,E.length),m.init(),E.push(m),we.enabled===!0&&we.isPresenting===!0){let Te=v.xr.getDepthSensingMesh();Te!==null&&wl(Te,ie,-1/0,v.sortObjects)}wl(O,ie,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(z,k),Re=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,Re&&pe.addToRenderList(m,O),this.info.render.frame++,ee===!0&&ae.beginShadows();let de=p.state.shadowsArray;me.render(de,O,ie),ee===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let fe=m.opaque,se=m.transmissive;if(p.setupLights(),ie.isArrayCamera){let Te=ie.cameras;if(se.length>0)for(let Ue=0,ke=Te.length;Ue<ke;Ue++){let ze=Te[Ue];xu(fe,se,O,ze)}Re&&pe.render(O);for(let Ue=0,ke=Te.length;Ue<ke;Ue++){let ze=Te[Ue];gu(m,O,ze,ze.viewport)}}else se.length>0&&xu(fe,se,O,ie),Re&&pe.render(O),gu(m,O,ie);C!==null&&F===0&&(le.updateMultisampleRenderTarget(C),le.updateRenderTargetMipmap(C)),O.isScene===!0&&O.onAfterRender(v,O,ie),Ae.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],ee===!0&&ae.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function wl(O,ie,de,fe){if(O.visible===!1)return;if(O.layers.test(ie.layers)){if(O.isGroup)de=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(ie);else if(O.isLight)p.pushLight(O),O.castShadow&&p.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||Y.intersectsSprite(O)){fe&&ve.setFromMatrixPosition(O.matrixWorld).applyMatrix4(te);let Ue=V.update(O),ke=O.material;ke.visible&&m.push(O,Ue,ke,de,ve.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||Y.intersectsObject(O))){let Ue=V.update(O),ke=O.material;if(fe&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),ve.copy(O.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),ve.copy(Ue.boundingSphere.center)),ve.applyMatrix4(O.matrixWorld).applyMatrix4(te)),Array.isArray(ke)){let ze=Ue.groups;for(let Ye=0,Ze=ze.length;Ye<Ze;Ye++){let Ge=ze[Ye],ot=ke[Ge.materialIndex];ot&&ot.visible&&m.push(O,Ue,ot,de,ve.z,Ge)}}else ke.visible&&m.push(O,Ue,ke,de,ve.z,null)}}let Te=O.children;for(let Ue=0,ke=Te.length;Ue<ke;Ue++)wl(Te[Ue],ie,de,fe)}function gu(O,ie,de,fe){let se=O.opaque,Te=O.transmissive,Ue=O.transparent;p.setupLightsView(de),ee===!0&&ae.setGlobalState(v.clippingPlanes,de),fe&&Z.viewport(w.copy(fe)),se.length>0&&na(se,ie,de),Te.length>0&&na(Te,ie,de),Ue.length>0&&na(Ue,ie,de),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function xu(O,ie,de,fe){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[fe.id]===void 0&&(p.state.transmissionRenderTarget[fe.id]=new bn(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?Mi:oi,minFilter:Rt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let Te=p.state.transmissionRenderTarget[fe.id],Ue=fe.viewport||w;Te.setSize(Ue.z*v.transmissionResolutionScale,Ue.w*v.transmissionResolutionScale);let ke=v.getRenderTarget(),ze=v.getActiveCubeFace(),Ye=v.getActiveMipmapLevel();v.setRenderTarget(Te),v.getClearColor(P),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear(),Re&&pe.render(de);let Ze=v.toneMapping;v.toneMapping=Bi;let Ge=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),p.setupLightsView(fe),ee===!0&&ae.setGlobalState(v.clippingPlanes,fe),na(O,de,fe),le.updateMultisampleRenderTarget(Te),le.updateRenderTargetMipmap(Te),q.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let ft=0,Ft=ie.length;ft<Ft;ft++){let St=ie[ft],mt=St.object,qe=St.geometry,Ct=St.material,ct=St.group;if(Ct.side===Jt&&mt.layers.test(fe.layers)){let Rn=Ct.side;Ct.side=$t,Ct.needsUpdate=!0,vu(mt,de,fe,qe,Ct,ct),Ct.side=Rn,Ct.needsUpdate=!0,ot=!0}}ot===!0&&(le.updateMultisampleRenderTarget(Te),le.updateRenderTargetMipmap(Te))}v.setRenderTarget(ke,ze,Ye),v.setClearColor(P,D),Ge!==void 0&&(fe.viewport=Ge),v.toneMapping=Ze}function na(O,ie,de){let fe=ie.isScene===!0?ie.overrideMaterial:null;for(let se=0,Te=O.length;se<Te;se++){let Ue=O[se],ke=Ue.object,ze=Ue.geometry,Ye=Ue.group,Ze=Ue.material;Ze.allowOverride===!0&&fe!==null&&(Ze=fe),ke.layers.test(de.layers)&&vu(ke,ie,de,ze,Ze,Ye)}}function vu(O,ie,de,fe,se,Te){O.onBeforeRender(v,ie,de,fe,se,Te),O.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),se.onBeforeRender(v,ie,de,fe,O,Te),se.transparent===!0&&se.side===Jt&&se.forceSinglePass===!1?(se.side=$t,se.needsUpdate=!0,v.renderBufferDirect(de,ie,fe,se,O,Te),se.side=Li,se.needsUpdate=!0,v.renderBufferDirect(de,ie,fe,se,O,Te),se.side=Jt):v.renderBufferDirect(de,ie,fe,se,O,Te),O.onAfterRender(v,ie,de,fe,se,Te)}function ia(O,ie,de){ie.isScene!==!0&&(ie=be);let fe=ce.get(O),se=p.state.lights,Te=p.state.shadowsArray,Ue=se.state.version,ke=J.getParameters(O,se.state,Te,ie,de),ze=J.getProgramCacheKey(ke),Ye=fe.programs;fe.environment=O.isMeshStandardMaterial?ie.environment:null,fe.fog=ie.fog,fe.envMap=(O.isMeshStandardMaterial?_e:xe).get(O.envMap||fe.environment),fe.envMapRotation=fe.environment!==null&&O.envMap===null?ie.environmentRotation:O.envMapRotation,Ye===void 0&&(O.addEventListener("dispose",Me),Ye=new Map,fe.programs=Ye);let Ze=Ye.get(ze);if(Ze!==void 0){if(fe.currentProgram===Ze&&fe.lightsStateVersion===Ue)return _u(O,ke),Ze}else ke.uniforms=J.getUniforms(O),O.onBeforeCompile(ke,v),Ze=J.acquireProgram(ke,ze),Ye.set(ze,Ze),fe.uniforms=ke.uniforms;let Ge=fe.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Ge.clippingPlanes=ae.uniform),_u(O,ke),fe.needsLights=Vp(O),fe.lightsStateVersion=Ue,fe.needsLights&&(Ge.ambientLightColor.value=se.state.ambient,Ge.lightProbe.value=se.state.probe,Ge.directionalLights.value=se.state.directional,Ge.directionalLightShadows.value=se.state.directionalShadow,Ge.spotLights.value=se.state.spot,Ge.spotLightShadows.value=se.state.spotShadow,Ge.rectAreaLights.value=se.state.rectArea,Ge.ltc_1.value=se.state.rectAreaLTC1,Ge.ltc_2.value=se.state.rectAreaLTC2,Ge.pointLights.value=se.state.point,Ge.pointLightShadows.value=se.state.pointShadow,Ge.hemisphereLights.value=se.state.hemi,Ge.directionalShadowMap.value=se.state.directionalShadowMap,Ge.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Ge.spotShadowMap.value=se.state.spotShadowMap,Ge.spotLightMatrix.value=se.state.spotLightMatrix,Ge.spotLightMap.value=se.state.spotLightMap,Ge.pointShadowMap.value=se.state.pointShadowMap,Ge.pointShadowMatrix.value=se.state.pointShadowMatrix),fe.currentProgram=Ze,fe.uniformsList=null,Ze}function yu(O){if(O.uniformsList===null){let ie=O.currentProgram.getUniforms();O.uniformsList=Tr.seqWithValue(ie.seq,O.uniforms)}return O.uniformsList}function _u(O,ie){let de=ce.get(O);de.outputColorSpace=ie.outputColorSpace,de.batching=ie.batching,de.batchingColor=ie.batchingColor,de.instancing=ie.instancing,de.instancingColor=ie.instancingColor,de.instancingMorph=ie.instancingMorph,de.skinning=ie.skinning,de.morphTargets=ie.morphTargets,de.morphNormals=ie.morphNormals,de.morphColors=ie.morphColors,de.morphTargetsCount=ie.morphTargetsCount,de.numClippingPlanes=ie.numClippingPlanes,de.numIntersection=ie.numClipIntersection,de.vertexAlphas=ie.vertexAlphas,de.vertexTangents=ie.vertexTangents,de.toneMapping=ie.toneMapping}function kp(O,ie,de,fe,se){ie.isScene!==!0&&(ie=be),le.resetTextureUnits();let Te=ie.fog,Ue=fe.isMeshStandardMaterial?ie.environment:null,ke=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:_s,ze=(fe.isMeshStandardMaterial?_e:xe).get(fe.envMap||Ue),Ye=fe.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,Ze=!!de.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),Ge=!!de.morphAttributes.position,ot=!!de.morphAttributes.normal,ft=!!de.morphAttributes.color,Ft=Bi;fe.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ft=v.toneMapping);let St=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,mt=St!==void 0?St.length:0,qe=ce.get(fe),Ct=p.state.lights;if(ee===!0&&($===!0||O!==M)){let hn=O===M&&fe.id===S;ae.setState(fe,O,hn)}let ct=!1;fe.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Ct.state.version||qe.outputColorSpace!==ke||se.isBatchedMesh&&qe.batching===!1||!se.isBatchedMesh&&qe.batching===!0||se.isBatchedMesh&&qe.batchingColor===!0&&se.colorTexture===null||se.isBatchedMesh&&qe.batchingColor===!1&&se.colorTexture!==null||se.isInstancedMesh&&qe.instancing===!1||!se.isInstancedMesh&&qe.instancing===!0||se.isSkinnedMesh&&qe.skinning===!1||!se.isSkinnedMesh&&qe.skinning===!0||se.isInstancedMesh&&qe.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&qe.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&qe.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&qe.instancingMorph===!1&&se.morphTexture!==null||qe.envMap!==ze||fe.fog===!0&&qe.fog!==Te||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ae.numPlanes||qe.numIntersection!==ae.numIntersection)||qe.vertexAlphas!==Ye||qe.vertexTangents!==Ze||qe.morphTargets!==Ge||qe.morphNormals!==ot||qe.morphColors!==ft||qe.toneMapping!==Ft||qe.morphTargetsCount!==mt)&&(ct=!0):(ct=!0,qe.__version=fe.version);let Rn=qe.currentProgram;ct===!0&&(Rn=ia(fe,ie,se));let Zs=!1,Cn=!1,Wr=!1,It=Rn.getUniforms(),zn=qe.uniforms;if(Z.useProgram(Rn.program)&&(Zs=!0,Cn=!0,Wr=!0),fe.id!==S&&(S=fe.id,Cn=!0),Zs||M!==O){Z.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),It.setValue(B,"projectionMatrix",O.projectionMatrix),It.setValue(B,"viewMatrix",O.matrixWorldInverse);let _n=It.map.cameraPosition;_n!==void 0&&_n.setValue(B,ge.setFromMatrixPosition(O.matrixWorld)),ne.logarithmicDepthBuffer&&It.setValue(B,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&It.setValue(B,"isOrthographic",O.isOrthographicCamera===!0),M!==O&&(M=O,Cn=!0,Wr=!0)}if(se.isSkinnedMesh){It.setOptional(B,se,"bindMatrix"),It.setOptional(B,se,"bindMatrixInverse");let hn=se.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),It.setValue(B,"boneTexture",hn.boneTexture,le))}se.isBatchedMesh&&(It.setOptional(B,se,"batchingTexture"),It.setValue(B,"batchingTexture",se._matricesTexture,le),It.setOptional(B,se,"batchingIdTexture"),It.setValue(B,"batchingIdTexture",se._indirectTexture,le),It.setOptional(B,se,"batchingColorTexture"),se._colorsTexture!==null&&It.setValue(B,"batchingColorTexture",se._colorsTexture,le));let kn=de.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&ue.update(se,de,Rn),(Cn||qe.receiveShadow!==se.receiveShadow)&&(qe.receiveShadow=se.receiveShadow,It.setValue(B,"receiveShadow",se.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(zn.envMap.value=ze,zn.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),fe.isMeshStandardMaterial&&fe.envMap===null&&ie.environment!==null&&(zn.envMapIntensity.value=ie.environmentIntensity),Cn&&(It.setValue(B,"toneMappingExposure",v.toneMappingExposure),qe.needsLights&&Hp(zn,Wr),Te&&fe.fog===!0&&oe.refreshFogUniforms(zn,Te),oe.refreshMaterialUniforms(zn,fe,L,I,p.state.transmissionRenderTarget[O.id]),Tr.upload(B,yu(qe),zn,le)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(Tr.upload(B,yu(qe),zn,le),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&It.setValue(B,"center",se.center),It.setValue(B,"modelViewMatrix",se.modelViewMatrix),It.setValue(B,"normalMatrix",se.normalMatrix),It.setValue(B,"modelMatrix",se.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){let hn=fe.uniformsGroups;for(let _n=0,Tl=hn.length;_n<Tl;_n++){let hs=hn[_n];Xe.update(hs,Rn),Xe.bind(hs,Rn)}}return Rn}function Hp(O,ie){O.ambientLightColor.needsUpdate=ie,O.lightProbe.needsUpdate=ie,O.directionalLights.needsUpdate=ie,O.directionalLightShadows.needsUpdate=ie,O.pointLights.needsUpdate=ie,O.pointLightShadows.needsUpdate=ie,O.spotLights.needsUpdate=ie,O.spotLightShadows.needsUpdate=ie,O.rectAreaLights.needsUpdate=ie,O.hemisphereLights.needsUpdate=ie}function Vp(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(O,ie,de){let fe=ce.get(O);fe.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),ce.get(O.texture).__webglTexture=ie,ce.get(O.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:de,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,ie){let de=ce.get(O);de.__webglFramebuffer=ie,de.__useDefaultFramebuffer=ie===void 0};let Gp=B.createFramebuffer();this.setRenderTarget=function(O,ie=0,de=0){C=O,b=ie,F=de;let fe=!0,se=null,Te=!1,Ue=!1;if(O){let ze=ce.get(O);if(ze.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(B.FRAMEBUFFER,null),fe=!1;else if(ze.__webglFramebuffer===void 0)le.setupRenderTarget(O);else if(ze.__hasExternalTextures)le.rebindTextures(O,ce.get(O.texture).__webglTexture,ce.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let Ge=O.depthTexture;if(ze.__boundDepthTexture!==Ge){if(Ge!==null&&ce.has(Ge)&&(O.width!==Ge.image.width||O.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(O)}}let Ye=O.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Ue=!0);let Ze=ce.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(Ze[ie])?se=Ze[ie][de]:se=Ze[ie],Te=!0):O.samples>0&&le.useMultisampledRTT(O)===!1?se=ce.get(O).__webglMultisampledFramebuffer:Array.isArray(Ze)?se=Ze[de]:se=Ze,w.copy(O.viewport),T.copy(O.scissor),R=O.scissorTest}else w.copy(H).multiplyScalar(L).floor(),T.copy(j).multiplyScalar(L).floor(),R=Q;if(de!==0&&(se=Gp),Z.bindFramebuffer(B.FRAMEBUFFER,se)&&fe&&Z.drawBuffers(O,se),Z.viewport(w),Z.scissor(T),Z.setScissorTest(R),Te){let ze=ce.get(O.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ze.__webglTexture,de)}else if(Ue){let ze=ie;for(let Ye=0;Ye<O.textures.length;Ye++){let Ze=ce.get(O.textures[Ye]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ye,Ze.__webglTexture,de,ze)}}else if(O!==null&&de!==0){let ze=ce.get(O.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ze.__webglTexture,de)}S=-1},this.readRenderTargetPixels=function(O,ie,de,fe,se,Te,Ue,ke=0){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=ce.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ue!==void 0&&(ze=ze[Ue]),ze){Z.bindFramebuffer(B.FRAMEBUFFER,ze);try{let Ye=O.textures[ke],Ze=Ye.format,Ge=Ye.type;if(!ne.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=O.width-fe&&de>=0&&de<=O.height-se&&(O.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ke),B.readPixels(ie,de,fe,se,Fe.convert(Ze),Fe.convert(Ge),Te))}finally{let Ye=C!==null?ce.get(C).__webglFramebuffer:null;Z.bindFramebuffer(B.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(O,ie,de,fe,se,Te,Ue,ke=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=ce.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ue!==void 0&&(ze=ze[Ue]),ze)if(ie>=0&&ie<=O.width-fe&&de>=0&&de<=O.height-se){Z.bindFramebuffer(B.FRAMEBUFFER,ze);let Ye=O.textures[ke],Ze=Ye.format,Ge=Ye.type;if(!ne.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ot),B.bufferData(B.PIXEL_PACK_BUFFER,Te.byteLength,B.STREAM_READ),O.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ke),B.readPixels(ie,de,fe,se,Fe.convert(Ze),Fe.convert(Ge),0);let ft=C!==null?ce.get(C).__webglFramebuffer:null;Z.bindFramebuffer(B.FRAMEBUFFER,ft);let Ft=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await zd(B,Ft,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ot),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Te),B.deleteBuffer(ot),B.deleteSync(Ft),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,ie=null,de=0){let fe=Math.pow(2,-de),se=Math.floor(O.image.width*fe),Te=Math.floor(O.image.height*fe),Ue=ie!==null?ie.x:0,ke=ie!==null?ie.y:0;le.setTexture2D(O,0),B.copyTexSubImage2D(B.TEXTURE_2D,de,0,0,Ue,ke,se,Te),Z.unbindTexture()};let Wp=B.createFramebuffer(),Xp=B.createFramebuffer();this.copyTextureToTexture=function(O,ie,de=null,fe=null,se=0,Te=null){Te===null&&(se!==0?(dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=se,se=0):Te=0);let Ue,ke,ze,Ye,Ze,Ge,ot,ft,Ft,St=O.isCompressedTexture?O.mipmaps[Te]:O.image;if(de!==null)Ue=de.max.x-de.min.x,ke=de.max.y-de.min.y,ze=de.isBox3?de.max.z-de.min.z:1,Ye=de.min.x,Ze=de.min.y,Ge=de.isBox3?de.min.z:0;else{let kn=Math.pow(2,-se);Ue=Math.floor(St.width*kn),ke=Math.floor(St.height*kn),O.isDataArrayTexture?ze=St.depth:O.isData3DTexture?ze=Math.floor(St.depth*kn):ze=1,Ye=0,Ze=0,Ge=0}fe!==null?(ot=fe.x,ft=fe.y,Ft=fe.z):(ot=0,ft=0,Ft=0);let mt=Fe.convert(ie.format),qe=Fe.convert(ie.type),Ct;ie.isData3DTexture?(le.setTexture3D(ie,0),Ct=B.TEXTURE_3D):ie.isDataArrayTexture||ie.isCompressedArrayTexture?(le.setTexture2DArray(ie,0),Ct=B.TEXTURE_2D_ARRAY):(le.setTexture2D(ie,0),Ct=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,ie.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,ie.unpackAlignment);let ct=B.getParameter(B.UNPACK_ROW_LENGTH),Rn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Zs=B.getParameter(B.UNPACK_SKIP_PIXELS),Cn=B.getParameter(B.UNPACK_SKIP_ROWS),Wr=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,St.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,St.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ye),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ze),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ge);let It=O.isDataArrayTexture||O.isData3DTexture,zn=ie.isDataArrayTexture||ie.isData3DTexture;if(O.isDepthTexture){let kn=ce.get(O),hn=ce.get(ie),_n=ce.get(kn.__renderTarget),Tl=ce.get(hn.__renderTarget);Z.bindFramebuffer(B.READ_FRAMEBUFFER,_n.__webglFramebuffer),Z.bindFramebuffer(B.DRAW_FRAMEBUFFER,Tl.__webglFramebuffer);for(let hs=0;hs<ze;hs++)It&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ce.get(O).__webglTexture,se,Ge+hs),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ce.get(ie).__webglTexture,Te,Ft+hs)),B.blitFramebuffer(Ye,Ze,Ue,ke,ot,ft,Ue,ke,B.DEPTH_BUFFER_BIT,B.NEAREST);Z.bindFramebuffer(B.READ_FRAMEBUFFER,null),Z.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(se!==0||O.isRenderTargetTexture||ce.has(O)){let kn=ce.get(O),hn=ce.get(ie);Z.bindFramebuffer(B.READ_FRAMEBUFFER,Wp),Z.bindFramebuffer(B.DRAW_FRAMEBUFFER,Xp);for(let _n=0;_n<ze;_n++)It?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,kn.__webglTexture,se,Ge+_n):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,kn.__webglTexture,se),zn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,hn.__webglTexture,Te,Ft+_n):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,hn.__webglTexture,Te),se!==0?B.blitFramebuffer(Ye,Ze,Ue,ke,ot,ft,Ue,ke,B.COLOR_BUFFER_BIT,B.NEAREST):zn?B.copyTexSubImage3D(Ct,Te,ot,ft,Ft+_n,Ye,Ze,Ue,ke):B.copyTexSubImage2D(Ct,Te,ot,ft,Ye,Ze,Ue,ke);Z.bindFramebuffer(B.READ_FRAMEBUFFER,null),Z.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else zn?O.isDataTexture||O.isData3DTexture?B.texSubImage3D(Ct,Te,ot,ft,Ft,Ue,ke,ze,mt,qe,St.data):ie.isCompressedArrayTexture?B.compressedTexSubImage3D(Ct,Te,ot,ft,Ft,Ue,ke,ze,mt,St.data):B.texSubImage3D(Ct,Te,ot,ft,Ft,Ue,ke,ze,mt,qe,St):O.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Te,ot,ft,Ue,ke,mt,qe,St.data):O.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Te,ot,ft,St.width,St.height,mt,St.data):B.texSubImage2D(B.TEXTURE_2D,Te,ot,ft,Ue,ke,mt,qe,St);B.pixelStorei(B.UNPACK_ROW_LENGTH,ct),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Rn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Zs),B.pixelStorei(B.UNPACK_SKIP_ROWS,Cn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Wr),Te===0&&ie.generateMipmaps&&B.generateMipmap(Ct),Z.unbindTexture()},this.initRenderTarget=function(O){ce.get(O).__webglFramebuffer===void 0&&le.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?le.setTextureCube(O,0):O.isData3DTexture?le.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?le.setTexture2DArray(O,0):le.setTexture2D(O,0),Z.unbindTexture()},this.resetState=function(){b=0,F=0,C=null,Z.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};function $v(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=71261;function s(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}let r=h=>h*h*(3-2*h),o=h=>Math.min(255,Math.max(0,Math.round(h*255))),a=new Float32Array(512),c=new Uint16Array(512);for(let h=4,u=.23;h<=512;h*=2,u*=.74){let f=new Float32Array(h*h);for(let d=0;d<f.length;++d)f[d]=s()*2-1;for(let d=0;d<512;++d){let g=d*h/512;c[d]=Math.floor(g),a[d]=r(g-c[d])}for(let d=0;d<512;++d){let g=c[d]*h,x=(g+h)%f.length,m=a[d];for(let p=0;p<512;++p){let E=c[p],_=E+1&h-1,v=a[p],y=f[g+E]*(1-v)+f[g+_]*v,b=f[x+E]*(1-v)+f[x+_]*v;e[d*512+p]+=u*(y+(b-y)*m)}}}for(let h=0;h<e.length;++h){t[h*4]=o(e[h]+.5);let u=h+41&511,f=Math.floor(h/512)+173&511;t[h*4+1]=o(e[f*512+u]+.5),t[h*4+2]=o(s()),t[h*4+3]=o(s())}let l=new Ht(t,512,512);return l.wrapS=l.wrapT=bt,l.magFilter=gt,l.minFilter=Rt,l.generateMipmaps=!0,l.needsUpdate=!0,l}var Kv=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,jv=`
  uniform sampler2D weather;
  uniform float seconds;
  varying vec3 ray;

  vec3 hash(vec3 p) {
    p = fract(p * vec3(.1031, .1030, .0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.xxy + p.yxx) * p.zyx);
  }

  vec3 stars(vec3 d, float pixel) {
    // Stereographic coordinates keep points round even near the edge of the glass.
    float scale = 104. / (1. + abs(d.z));
    vec2 p = d.xy * scale;
    vec3 r = hash(vec3(floor(p), sign(d.z) * 71.));
    if (r.z < .905) return vec3(0.);
    vec2 off = fract(p) - (.1 + .8 * r.xy);
    float power = pow(r.z, 92.);
    float size = scale * max(pixel, .0008) * (.43 + .18 * power);
    float radius = dot(off,off) / (size * size);
    vec3 tint = mix(vec3(.55,.78,1.),vec3(1.,.89,.74),r.y);
    return tint * (.019 + 1.38 * power) *
           (exp(-radius) + .009 * power * exp(-.19 * radius));
  }

  vec3 crescent(vec3 sky, vec3 d, vec3 sun, float pixel) {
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
    return mix(sky, vec3(.003,.004,.006) + vec3(1.55,.93,.53) * lit * max(x,0.), limb);
  }

  float clouds(vec2 p, vec2 dx, vec2 dy) {
    vec2 low = textureGrad(weather,p,dx,dy).rg;
    vec2 high = textureGrad(weather,p*4.3,dx*4.3,dy*4.3).rg;
    // Fold the fine octaves into scalloped cumulus tops.
    return .48 * low.r + .23 * low.g + .24 * high.g + .085 - .22 * abs(high.r - .5);
  }

  vec3 coastline(vec3 water, vec2 p, vec4 terrain, vec2 detail) {
    // A hooked peninsula and two island chains on the night side. Keep the
    // shelf, port lights and inland lights registered to the same shore.
    vec2 q = (p - vec2(.108,-.182)) * 24. + .21 * terrain.rg + .1 * (detail - .5);
    float mainland = length((q - vec2(1.09,-1.21)) * vec2(.68,1.)) - 1.22;
    float cape = length(vec2(3.5 * (q.x + q.y * .26), q.y + .21)) - .63;
    vec2 island = vec2(q.x - .09, q.y - .6 - .14 * q.x);
    float arc = length(island * vec2(.25,1.)) - .065;
    float keys = length((island - vec2(.26,-.24)) * vec2(1.,.38)) - .07;
    float shore = min(min(mainland, cape), min(arc,keys));
    float land = 1. - smoothstep(-.015,.015,shore);
    float shelf = exp(-24. * abs(shore));
    vec3 surface = mix(water,vec3(.005,.012,.021) * (.55 + detail.g),land);
    surface += vec3(.004,.096,.124) * shelf * (1. - land) * detail.r;
    float ports = shelf * smoothstep(.43,.91,terrain.b);
    float towns = land * smoothstep(.68,.91,terrain.a) * smoothstep(.41,.69,detail.g);
    return surface + vec3(3.8,1.59,.37) * (ports + .6 * towns);
  }

  vec3 earth(vec2 p, vec2 dx, vec2 dy, float depth, float dawn, float glint) {
    vec4 terrain = textureGrad(weather,p*3.2,dx*3.2,dy*3.2);
    terrain.rg -= .5;
    vec2 detail = textureGrad(weather,p*7.,dx*7.,dy*7.).rg;
    float ripples = .5 + .48 * terrain.y + .62 * (detail.r - .5);
    vec3 sea = mix(vec3(.004,.014,.037), vec3(.013,.068,.156), dawn);
    sea *= .42 + 1.12 * ripples;
    sea += vec3(5.,1.91,.36) * glint * (.05 + 1.7 * smoothstep(.42,.76,ripples));
    if (p.x > .025) sea = coastline(sea,p,terrain,detail);

    vec2 wind = vec2(.00024,-.00009) * seconds;
    vec2 storm = p - vec2(.049,-.31);
    float angle = 2.7 * exp(-190. * dot(storm,storm));
    vec2 front = mat2(cos(angle),sin(angle),-sin(angle),cos(angle)) * storm;
    vec2 uv = front * 2.5 + vec2(.28,.63) + wind + .089 * terrain.rg;
    // Sample along the light at two distances. Near ridges shade the cloud
    // itself while the further sample casts a shadow down onto the water.
    vec2 sunward = vec2(-.0051,-.004);
    float height = clouds(uv,dx*2.5,dy*2.5);
    float nearH = clouds(uv+sunward,dx*2.5,dy*2.5);
    float farH = clouds(uv+sunward*4.,dx*2.5,dy*2.5);
    float threshold = .549 + .085 * smoothstep(.065,.16,p.x);
    float cover = smoothstep(threshold,threshold+.093,height);
    float light = smoothstep(.003,.105,height - .69 * nearH - .31 * farH);
    float shadow = smoothstep(threshold,threshold+.084,farH);
    vec3 tops = mix(vec3(.022,.046,.084), vec3(.045,.079,.145),dawn);
    tops += mix(vec3(.45,.54,.71),vec3(2.45,1.32,.64),dawn) * light;
    vec3 surface = mix(sea * (1. - .59 * shadow), tops, cover);
    vec3 haze = mix(vec3(.059,.17,.41),vec3(1.45,.58,.16),dawn*dawn*dawn);
    return mix(surface,haze,.48 * exp(-depth*67.));
  }

  void main() {
    vec3 d = normalize(ray);
    float pixel = max(length(dFdx(d)), length(dFdy(d)));
    // Unit centre distance. At the limb the sphere intersection has a double root.
    vec3 centre = normalize(vec3(0.,-1.,-.25));
    float tangent = .1743;
    float along = dot(d,centre);
    float depth = along - tangent;
    float hit = along - sqrt(max(0., along*along-tangent*tangent));
    vec2 p = (d * hit).xz * 4.5;
    vec2 dx = dFdx(p), dy = dFdy(p);
    vec3 sun = normalize(vec3(-.555,.049,-1.));
    float r = length(d-sun);
    float dawn = exp(-2.7*r*r);
    float glint = exp(-330.*(d.x-sun.x)*(d.x-sun.x) - 3.2*abs(depth));
    float aa = max(.0004, .62*pixel);
    vec3 color = vec3(.0017,.0033,.0051);
    if (depth < aa) {
      color = crescent(color + stars(d,pixel),d,sun,pixel);
      if (r < .32) {
        vec2 v = d.xy - sun.xy;
        float a = atan(v.y, v.x + .000001);
        float rays = .5 + .3*cos(21.*a) + .2*cos(37.*a);
        color += vec3(1.,.208,.016) * (2.8 + 5.3*rays*rays) * exp(-r*48.);
      }
      color += vec3(13.,10.,6.) * (1.-smoothstep(.011-aa,.011+aa,r));
    }
    if (depth > -aa) {
      color = mix(color,earth(p,dx,dy,depth,dawn,glint),smoothstep(-aa,aa,depth));
    }
    float h = abs(depth);
    float sunrise = exp(-29.*r*r);
    vec3 air = mix(vec3(.002,.172,1.2),vec3(1.9,.46,.05),sunrise);
    color += air * (.84*exp(-h*222.) + .041*exp(-h*48.));
    color += mix(vec3(.35,2.1,5.8),vec3(6.,3.1,1.05),sunrise) * exp(-h*790.);
    color += vec3(3.8,1.72,.32)*exp(-r*76.) + vec3(.124,.034,.009)*exp(-r*14.);
    gl_FragColor = vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function tl(i){let e={weather:{value:$v()},seconds:{value:0}},t=new De(new Et(2,2),new Tt({uniforms:e,vertexShader:Kv,fragmentShader:jv,depthWrite:!1}));return t.name="Orbital sunrise",t.frustumCulled=!1,t.renderOrder=1e3,i.add(t),{update(n){Number.isFinite(n)&&(e.seconds.value=n)}}}function xt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Je,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Mf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=Mf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Mf(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new et(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var zi=Math.PI*2,Cr=461329,zo=1579814,qh=662328,nl=1127786,an=15115087,li=16764291,ci=9391138,Oo=4275002,il=2301730,ko=15125937;function Os(i){let e=new Map;function t(c,l,h,u=0,f=0,d=0){let g=h.index?h.toNonIndexed():h;g.translate(u,f,d);let x=g.attributes.position,m=new Le(l),p=new Float32Array(x.count*3),E=new Float32Array(x.count*2);for(let _=0;_<x.count;_++)m.toArray(p,3*_),E[_*2]=(x.getX(_)+x.getZ(_)*.38)/95,E[_*2+1]=(x.getY(_)+x.getZ(_)*.19)/95;g.setAttribute("color",new et(p,3)),g.setAttribute("uv",new et(E,2)),e.has(c)||e.set(c,[]),e.get(c).push(g)}function n(c,l,h,u,f,d){let g=new Lt(h.map(([x,m])=>new ye(x,m)));t(c,l,new pn(g,{depth:f,bevelEnabled:d>0,bevelSegments:3,bevelThickness:d,bevelSize:d}),0,0,u-f-d)}function s(c,l,h,u,f=8){let d=new Sn(h.map(g=>new G(...g)));t(c,l,new Un(d,(h.length-1)*5,u,f))}function r(c,l,h,u,f,d,g,x=d,m=40){let p=new pt(d,x,g,m).rotateX(Math.PI/2);t(c,l,p,h,u,f-g/2)}function o(c,l,h,u,f,d,g){t(c,l,new Bt(d,g,8,d>25?56:28),h,u,f)}function a(c=!1){for(let[l,h]of e){let u=xt(h),f=new De(u,l);if(i.add(f),c){let d=f.clone();d.scale.x=-1,i.add(d)}}e.clear()}return{cast:t,plate:n,wire:s,disc:r,rim:o,finish:a}}function Ef(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d");if(!n)throw new Error("Cockpit instruments require Canvas 2D.");e(n);let s=new fn(t);return s.colorSpace=Mt,s.anisotropy=4,s}function Qv(){let i=Ef(256,t=>{let n=t.createImageData(256,256),s=314;for(let r=0;r<n.data.length;r+=4){s=Math.imul(s,1664525)+1013904223>>>0;let o=209+(s>>>27)+((r/4+(r>>10))%5<2?15:0);n.data[r]=n.data[r+1]=n.data[r+2]=o,n.data[r+3]=255}t.putImageData(n,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let r=0;r<=256;r+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let c=a*zi/16,l=a%2?22:32;t.lineTo(r+Math.cos(c)*l,o+Math.sin(c)*l)}t.stroke()}});i.wrapS=i.wrapT=bt;let e=(t,n,s)=>new We({vertexColors:!0,metalness:t,roughness:n,...s});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:i}),glove:e(.05,.71,{map:i,bumpMap:i,bumpScale:.0011}),edge:new ut({vertexColors:!0,color:new Le(1.6,1.6,1.6)}),lamp:new ut({vertexColors:!0})}}function Sf(i,e,t,n,s,r,o){for(let a=0;a<2;a++){let c=[];for(let h=0;h<8;h++){let u=h*zi/8,f=u+(a?1:-1)*zi/16,d=r*(h%2?.74:1),g=[d*Math.cos(u),d*Math.sin(u),0],x=[r*.29*Math.cos(f),r*.29*Math.sin(f),.4];c.push(0,0,r*.26,...a?g:x,...a?x:g)}let l=new Je;l.setAttribute("position",new Ie(c,3)),l.computeVertexNormals(),o&&l.applyQuaternion(o),i.cast(e,a?li:an,l,t,n,s)}}function ey(i,{metal:e,shell:t,edge:n}){let s=Os(i),r=x=>[...x.slice(1).reverse().map(([m,p])=>[-m,p]),...x],o=x=>new Es(r(x).map(([m,p])=>new ye(m,p))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],c=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],l=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[x,m,p,E]of[[a,-27,qh,7],[c,-15,ko,7]]){let _=o(x);s.plate(t,p,[..._,[-_[0][0],-1500],[_[0][0],-1500]],m,16,E)}let h=o(c).map(([x,m])=>[x*.944,m-12]);s.plate(t,zo,[...h,[980,-1300],[-980,-1300]],0,21,5);let u=o(l).map(([x,m])=>[x*.94,m-3]);s.plate(t,395535,[...u,[840,-1250],[-840,-1250]],6,10,3);for(let[x,m,p,E,_,v]of[[a,0,-22,10,Cr,t],[a,4,-14,2.7,li,e],[a,6,-12,.95,9951231,n],[a,-5,-13,2.3,ci,e],[c,3,-9,3.4,an,e],[c,5,-7,1.25,li,e],[l,4,6,4,zo,e],[l,0,9,1.1,ci,e]])s.wire(v,_,r(x).map(([y,b])=>[y,b+m,p]),E);s.wire(e,an,r(c).map(([x,m])=>[.944*x,m-12,2]),2.4),s.finish();let f=Os(i),d=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],g=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];f.plate(t,qh,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[x,m,p,E,_]of[[24,-29,25,zo,t],[15,-14,13,ci,e],[10,-8,8,ko,t],[1,-5,3,li,e],[0,-2,1,10344186,n],[20,-4,2,an,e],[39,-9,4,ci,e]])f.wire(_,E,d.map(([v,y],b)=>[v+x*Math.min(1,b/3),y,m-(b===0?32:0)]),p);f.wire(e,ci,g.map(([x,m])=>[x+18,m,-17]),12),f.wire(e,li,g.map(([x,m])=>[x+16,m,-6]),3),f.wire(e,an,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),f.disc(e,an,702,-71,0,4,8,5,12),f.finish(!0)}function bf(i){let e=i==="attitude",t=i==="trim",n=Ef(512,s=>{s.translate(256,256);let r=s.createRadialGradient(0,0,3,0,0,256);if(r.addColorStop(0,e?"#ffc36a":"#20334a"),r.addColorStop(.24,e?"#6ab6e0":"#182c44"),r.addColorStop(.7,e?"#17497d":"#101929"),r.addColorStop(1,"#03050a"),s.fillStyle=r,s.fillRect(-256,-256,512,512),e){let c=s.createLinearGradient(0,0,0,248);c.addColorStop(0,"#483121"),c.addColorStop(.32,"#1c1b22"),c.addColorStop(1,"#040811"),s.fillStyle=c,s.fillRect(-256,0,512,256),s.fillStyle="#ffc466",s.fillRect(-256,-4,512,8),s.fillStyle="#f3efca";for(let l=-3;l<=3;l++){if(!l)continue;let h=l%2?34:74;s.fillRect(-h/2,52*l,h,3)}}if(t){s.strokeStyle="#ffab40",s.lineWidth=17,s.shadowBlur=20,s.shadowColor="#fa661c",s.beginPath(),s.arc(0,6,148,Math.PI,zi),s.stroke(),s.fillStyle="#ffcc74",s.fillRect(-208,5,416,9),s.beginPath(),s.moveTo(0,24),s.lineTo(-48,122),s.lineTo(0,99),s.lineTo(48,122),s.fill();return}let o=e?36:60;s.textAlign="center",s.textBaseline="middle",s.font="bold 32px monospace";for(let c=0;c<o;c++){let l=c*zi/o,h=c%(e?3:5)===0;!e&&c>25&&c<35||(s.fillStyle=h?"#ffd486":"#d99b50",s.save(),s.rotate(l),s.fillRect(h?-3:-1.5,-238,h?6:3,h?31:13),s.restore(),!e&&h&&s.fillText(String((c+25)%60/5*(i==="brake"?10:1)),176*Math.sin(l),-176*Math.cos(l)))}e||(s.font="bold 26px monospace",s.fillStyle="#e0ad66",s.fillText(i==="brake"?"BRK %":"G",0,126));let a=s.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),s.fillStyle=a,s.fillRect(-256,-256,512,512)});return new ut({map:n,color:new Le(1.65,1.65,1.65)})}function ty(i,{metal:e,shell:t,edge:n,lamp:s}){let r=Os(i),o=bf("trim");function a(p,E,_,v){r.disc(t,Cr,E,_,7,v+7,9,v+10),r.disc(e,ci,E,_,12,v+4,6,v+7),r.rim(e,li,E,_,12,v+3,2.3),r.rim(e,Cr,E,_,13,v,1.55);let y=new De(new bs(v,64),p==="trim"?o:bf(p));return y.position.set(E,_,12.5),i.add(y),y}let c=a("attitude",0,-206,61);r.wire(n,16297536,[[-55,-206,14],[55,-206,14]],1.45),r.plate(n,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),r.plate(e,an,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let l=a("brake",-149,-214,48),h=a("load",149,-214,48);for(let p of[-1,1]){a("trim",293*p,-226,25);for(let E of[76,217])for(let _ of[E===76?-155:-172,-265])r.disc(e,ci,p*E,_,5,4.3,5,5,12),r.disc(e,Cr,p*E,_,5.4,2,1,2,6)}r.finish();let u=new st,f=Os(u);f.plate(n,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),f.disc(e,li,0,0,4,4,3,5,16),f.finish();let d=u.clone();u.position.copy(l.position),d.position.copy(h.position),i.add(u,d);let g=Os(i),x=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];g.plate(e,ci,x,12,18,5),g.plate(e,li,x,14,5,3),g.plate(t,zo,x,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];g.plate(e,an,m,12,16,5),g.plate(t,nl,m,14,4,2);for(let p=0;p<3;p++){let E=364+28*p;g.disc(e,Cr,E,-313,19,12,4,13,24),g.rim(e,an,E,-313,19,9.5,1.8),g.cast(s,16777215,new Nt(8,16,10).scale(1,1,.49),E,-313,19)}for(let[p,E,_]of[[368,-244,2],[471,-310,17],[526,-323,17]]){g.disc(e,Cr,p,E,_+2,20,3,21),g.disc(e,ci,p,E,_+12,16,10,18);for(let v=0;v<20;v++){let y=zi*v/20;g.cast(e,an,new Qe(1.6,1.6,9).rotateZ(y),p+16.6*Math.cos(y),E+16.6*Math.sin(y),_+7)}g.rim(e,li,p,E,_+12,15.5,1.4),g.disc(e,an,p,E,_+12.5,14.3,2),g.wire(e,ci,[[p-5,E+12,_+13],[p-2,E+5,_+13]],1)}return g.finish(!0),{needle:u,second:d,horizon:c}}function ny(i,{glove:e,metal:t}){let n=new G(278,42,10),s=new G(.61,-.51,.67).normalize(),r=new G(-.46,.65,.86).projectOnPlane(s).normalize(),o=new G().crossVectors(s,r),a=new it().makeBasis(o,s,r).setPosition(n),c=(m,p,E=0)=>new G(Math.sin(E)*p,m,Math.cos(E)*p).applyMatrix4(a);function l(m,p,E,_=0,v=zi){let y=E.map(([F,C])=>new ye(C,F)),b=new ri(y,Math.ceil(32*v/zi),_,v);i.cast(m,p,b.applyMatrix4(a))}let h=(m,p,E)=>i.wire(t,an,m.map(([_,v])=>c(_,v,p).toArray()),E,6);l(e,Oo,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let f=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];l(e,ko,f,-.44,.97);for(let m of[-.44,.53])h(f,m,1.25);l(e,ko,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),l(e,qh,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,p]of[[86,47],[120,50]])l(t,an,[[m-2,p-1],[m-1,p+1],[m+1,p+1],[m+2,p-1]]);let d=c(103,50.5);Sf(i,t,d.x,d.y,d.z,14,new Ln().setFromRotationMatrix(a));let g=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];l(e,1059154,g);for(let m of[-.4,-.32])h(g,m,.95);for(let m=0;m<4;m++){let p=70-m*22,E=213+m*4,_=[12.8,13,12.2,10.5][m],v=[[289,p-9,8],[270,p,-19],[244+m*4,p,-29],[E+5,p-1,-22],[E,p-4,-7],[E+4,p-8,7]];i.wire(e,il,v,_,12),i.cast(e,Oo,new Nt(_,12,8).scale(1,.98,1.2),...v[5]),i.wire(e,Oo,v.slice(1,5),_+.7,10)}let x=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];i.wire(e,il,x,16,14),i.wire(e,Oo,x.slice(1,4),17.2,14),i.cast(e,Oo,new Nt(15.9,16,12),...x[4]),i.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function iy(i,e){let{shell:t,glove:n,metal:s}=e,r=Os(i);r.plate(t,zo,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),r.disc(s,ci,0,0,7,59,41,56),r.disc(t,nl,0,0,21,51,15,60),r.rim(s,an,0,0,21,48.5,4.4),r.disc(n,il,0,0,22,44,6),r.rim(s,li,0,0,22,43,1.3),Sf(r,s,0,0,23,32),r.finish();let o=Os(i),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(n,il,a,2,20,9),o.plate(s,an,a,8,5,5),o.plate(t,nl,a,10,3,2);let c=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(s,an,c,13,3,3),o.plate(n,7558212,c,15,3,1),o.wire(n,ko,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(s,li,new Nt(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,nl,new Nt(20,24,12).scale(1,.42,.76),234,98,-2),ny(o,e),o.finish(!0)}function wf(i){let e=new st;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new st;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let n=Qv();ey(e,n);let s=ty(e,n);iy(t,n),i.add(e);function r(o,a,c){let l=rt.clamp(a,-1,1);t.rotation.z=-.245*l,s.horizon.rotation.z=.38*l,s.needle.rotation.z=(c?-1:1)*zi*25/60,s.second.rotation.z=2.09-.78*Math.abs(l)+(c?.024*Math.sin(o*4):0),c?n.lamp.color.setRGB(5.6,2.25,.32):n.lamp.color.setRGB(.95,.23,.012)}return r(0,0,!1),{update:r}}var Ir=Math.PI*2,Vo=(i,e,t)=>new G(i,e,t),ki=(i,e=.54,t=.31)=>new We({color:i,metalness:e,roughness:t}),Ho=i=>new ut({color:i,toneMapped:!1}),Yh=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function Go(i,e){let t=e<.5?0:3,n=e*2-t/3,s=1-n;return s*s*s*i[t]+3*s*n*(s*i[t+1]+n*i[t+2])+n*n*n*i[t+3]}function sy(i,e,t){let[n,s,r]=Yh[e],o=[],a=[],c=[],l=[],h=t?[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0]:Array.from({length:11},(x,m)=>m/10),u=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053],f=t?24:40,d=h.length-1;for(let x=0;x<=f;x++){let m=x/f,p=Go(n,m),E=Go(s,m),_=Go(r,m),v=-.155-.042*e-.115*Math.sin(m*Math.PI)+.235*m*m;for(let y=0;y<=d;y++){let b=h[y],F=y>10?-.16:.24,C=(E-_)*(F*Math.sin(Math.PI*b)-.11*b);t&&new Le(u[y]).toArray(l,l.length);let S=o.length/3;if(o.push(i*p,rt.lerp(E,_,b),v+C),a.push(m,b),x<f&&y<d){let M=S+d+1;c.push(S,S+1,M,M,S+1,M+1)}}}let g=new Je;return g.setAttribute("position",new Ie(o,3)),g.setAttribute("uv",new Ie(a,2)),t&&g.setAttribute("color",new Ie(l,3)),g.setIndex(c),g.computeVertexNormals(),g}function ry(){return new Tt({transparent:!0,depthWrite:!1,side:Jt,forceSinglePass:!0,vertexShader:`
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
      }`})}function oy(i,e,t,n){let o=[0,.015,.035,.09,.47,.85,.97,1],a=[2169888,16171393,10717554,5392726,9993833,11834488,6706509,1580843],c=new et(new Float32Array(120*o.length*3),3);c.setUsage(No);let l=[],h=[];for(let x=0;x<8;x++)for(let m=0;m<=14;m++)for(let p=0;p<o.length;p++){let E=l.length/3,_=E+o.length,v=new Le(a[p]).multiplyScalar(.62+.38*Math.sin(Math.PI*m/14));l.push(v.r,v.g,v.b),m<14&&p<o.length-1&&h.push(E,_,E+1,E+1,_,_+1)}let u=new Je;u.setIndex(h),u.setAttribute("position",c),u.setAttribute("color",new Ie(l,3)),u.boundingSphere=new vi(Vo(0,0,0),.36);let f=ki(16777215,.61,.37);f.side=Jt,f.vertexColors=!0;let d=new De(u,f);d.position.set(e,t,.099),i.add(d);let g=0;return(x,m)=>{if(g===x)return;g=!g||Math.abs(x-g)<3e-4?x:rt.lerp(g,x,m);let p=0;for(let E=0;E<8;E++)for(let _=0;_<=14;_++){let v=rt.lerp(g,.34,_/14),y=n*(2.5*(v-g)+.65*(v-.34));for(let b of o){let F=y+(E+b)*Ir/8;c.setXYZ(p++,v*Math.cos(F),v*Math.sin(F),.026*v*Math.sin(b*Math.PI))}}c.needsUpdate=!0,u.computeVertexNormals()}}function ay(){let i=[];for(let e of[-1,1])Yh.forEach(([t,n],s)=>{let r=s<3?3:2;for(let o=0;o<r;o++){let a=.5+.44*(r===1?1:o/(r-1)),c=-.155-.042*s-.115*Math.sin(a*Math.PI)+.235*a*a;i.push({x:e*Go(t,a),y:Go(n,a),z:c-1.6,sign:e,feather:s,t:a})}});return i}function sl(i,{exterior:e=!1}={}){let t=new st;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,i.add(t);let n=ki(15050586,.64,.25),s=ki(16766352,.57,.24),r=ki(861258,.38),o=ki(730197,.29,.23),a=e?new We({vertexColors:!0,side:Jt,metalness:.39,roughness:.3}):ry(),c=ki(11033639,.64,.27),l=ki(2372426),h=ki(530216),u=ki(12364945,.45),f=Ho(9304319),d=Ho(16759637),g=Ho(4959187),x=new Map;function m(M,w,T,R,P,D=0,U=0){w.rotateX(U).rotateZ(D).translate(T,R,P),x.has(M)||x.set(M,[]),w.index||w.setIndex(Array.from({length:w.attributes.position.count},(I,L)=>L)),x.get(M).push(w)}let p=(M,w,T,R,...P)=>m(M,new Qe(w,T,R),...P),E=(M,w,T,R,P,D,U=!1)=>m(M,new Bt(w,T,6,w>.5?96:w>.2?64:20),R,P,D,0,U?Math.PI/2:0),_=(M,w,T,R)=>m(M,new pt(w,w,T,128),0,R,0);function v(M,w,T){let R=new Sn(w);m(M,new Un(R,Math.max(4,w.length),T,5,!1),0,0,0)}function y(M,w,T,R,P){m(M,new pn(w,{depth:R,bevelEnabled:P>0,bevelSegments:2,bevelThickness:P,bevelSize:P}),0,0,T)}if(!e){_(h,1.6,.085,.0425),_(n,1.571,.025,.095),_(l,1.54,.188,.201),_(n,1.552,.035,.311),_(r,1.523,.045,.35),_(h,1.42,.045,.369),_(l,1.025,.016,.397);for(let[w,T,R,P]of[[1.581,.009,.083,d],[1.539,.012,.26,h],[1.493,.011,.373,s],[1.387,.008,.392,n],[1.05,.012,.393,g],[.97,.009,.406,n],[.72,.016,.406,f],[.66,.006,.406,g],[.26,.012,.406,n]])E(P,w,T,0,R,0,!0);for(let w=0;w<64;w++){let T=Ir*w/64,R=Math.sin(T),P=Math.cos(T),D=new Qe(.018,.008,w%4?.05:.175);m(w%4?l:n,D.rotateY(T),R*1.245,.393,P*1.245),!(w%4)&&(m(h,new Qe(.29,.122,.035).rotateY(T),R*1.54,.184,P*1.54),m(d,new Qe(.21,.028,.015).rotateY(T),R*1.56,.183,P*1.56))}_(r,.21,.044,.426),E(f,.144,.01,0,.45,0,!0),m(f,new pt(.007,.025,.185,16),0,.539,0);let M=Ho(7659519);M.transparent=!0,M.depthWrite=!1,M.opacity=.33,m(M,new pt(.004,.012,.632,12),0,.91,0),E(f,.974,.008,0,.417,0,!0),E(g,.484,.005,0,.419,0,!0),E(c,1.538,.014,0,.28,0,!0),E(s,1.52,.009,0,.365,0,!0)}function b(M,w,T,R,P=.004){let D=new Lt(w.map(([U,I])=>new ye(U,I)));D.closePath(),y(M,D,T,R,P)}b(l,[[0,1.212],[-.175,1.83],[-.126,2.213],[.126,2.213],[.175,1.83]],-.155,.208,.01),b(n,[[0,1.212],[-.122,1.827],[-.107,2.223],[.107,2.223],[.122,1.827]],.058,.076,.009),b(h,[[0,1.317],[-.069,1.801],[.069,1.801]],.137,.015),b(c,[[0,1.766],[-.126,1.826],[-.11,2.215],[.11,2.215],[.126,1.826]],.14,.034),b(s,[[0,1.791],[-.094,1.833],[-.092,2.221],[.092,2.221],[.094,1.833]],.17,.017),b(o,[[0,1.823],[-.073,1.849],[-.073,2.202],[.073,2.202],[.073,1.849]],.188,.016);for(let M of[-1,1]){b(M<0?u:l,[[0,1.27],[M*.045,1.782],[0,1.756]],.15,.014);for(let w=0;w<4;w++){let T=1.889+w*.084;v(w%2?n:s,[Vo(0,T-.044,.213),Vo(M*.052,T,.213),Vo(0,T+.044,.213)],.005),p(n,.062,.006,.009,M*.041,T,.212,M*.81)}}p(s,.008,.34,.009,0,2.016,.214);let F=[];for(let M of[-1,1]){let L=function(Y,ee,$,te,ge,ve){let be=[[ee,te+ve],[ee+ve,te],[$-ve,te],[$,te+ve],[$,ge-ve],[$-ve,ge],[ee+ve,ge],[ee,ge-ve],[ee,te+ve]].map(([Re,Ve])=>new ye(Re,Ve));m(Y,new ri(be,72),w,T,0,0,Math.PI/2)};for(let Y=Yh.length-1;Y>=0;Y--)m(a,sy(M,Y,e),0,0,0);let w=M*.732,T=2.511,R=Math.atan(.57)*M,P=Y=>1.867+.57*Y,D=(Y,ee,...$)=>b(Y,ee.map(([te,ge])=>[M*te,ge]),...$);D(l,[[.084,1.878],[.084,2.175],[.38,2.312],[.619,2.138],[.266,1.864]],-.14,.16),D(c,[[.13,2.008],[.13,2.174],[.38,2.276],[.422,2.172]],.026,.027),D(u,[[.146,2.038],[.146,2.16],[.37,2.253],[.395,2.176]],.054,.012),p(n,.17,.068,.03,M*.267,2.17,.077,M*.384),p(h,.153,.05,.012,M*.267,2.17,.096,M*.384);for(let Y=-3;Y<=3;Y++){let ee=.267+Y*.019;p(s,.005,.044,.006,M*ee,2.17+(ee-.267)*.404,.105,-M*.36)}let U=Ho(8843263),I=(Y,ee,$,te,ge=0)=>p(Y,1.712,ee,$,.84*M,P(.84)+ge,te,R);I(h,.145,.098,-.038),I(c,.119,.029,.022),I(l,.096,.022,.046),I(r,.06,.01,.061),I(U,.025,.01,.071),I(s,.009,.013,.042,-.065);for(let Y of[.263,.342,1.2,1.285])p(n,.028,.172,.103,M*Y,P(Y),-.034,R);for(let Y of[-1,1]){let ee=w+Y*.395;D(l,[[.335,2.538],[.387,2.528],[.481,2.184],[.367,2.157]].map(([te,ge])=>[.732+Y*M*te,ge]),-.102,.202),p(s,.018,.326,.013,ee+Y*.008,T-.17,.108,Y*.205);let $=(te,ge,ve,be)=>m(te,new pt(ge,ge,ve,24),ee,T,be,0,Math.PI/2);$(c,.065,.263,.012),$(s,.053,.012,.151),$(l,.044,.014,.166),$(n,.026,.011,.18),E(s,.024,.004,ee,T,.187)}L(l,.314,.399,-.125,.105,.012),L(n,.305,.41,.104,.153,.008),L(o,.319,.385,.15,.174,.005),E(s,.402,.009,w,T,.154),E(c,.394,.008,w,T,.151),E(s,.385,.005,w,T,.171),E(n,.396,.013,w,T,-.113),E(s,.315,.007,w,T,.165),E(c,.313,.009,w,T,-.081);for(let Y=0;Y<16;Y++){let ee=Ir*Y/16,$=(Re,Ve)=>[w+Math.cos(Re)*Ve,T+Math.sin(Re)*Ve];p(n,.026,.031,.203,...$(ee,.397),-.004,ee),p(c,.014,.013,.19,...$(ee,.412),-.004,ee);let te=[];for(let Re=0;Re<=8;Re++){let Ve=Re/8;te.push(Vo(...$(ee+Ve*Ir/16,.347+.022*Math.sin(Math.PI*Ve)),.177))}if(v(n,te,.0026),Y%2)continue;let[ge,ve]=$(ee,.349),be=[];for(let Re=0;Re<16;Re++){let Ve=ee+Re*Ir/16,B=Re%2?.012:.024;be.push([ge+B*Math.cos(Ve),ve+B*Math.sin(Ve)])}b(s,be,.177,.005,0),p(o,.014,.014,.007,ge,ve,.185,ee+Ir/8)}let z=1.471,k=P(z);p(h,.424,.207,.187,z*M,k,.022,R),p(n,.406,.192,.025,z*M,k,.129,R),p(l,.383,.164,.025,z*M,k,.148,R);for(let Y of[-1,1]){let ee=Y*.205;p(s,.022,.206,.176,z*M+ee*Math.cos(R),k+ee*Math.sin(R),.097,R)}let H=[];for(let Y=0;Y<3;Y++){let ee=(Y-1)*.123,$=z*M+ee*Math.cos(R),te=k+ee*Math.sin(R);if(p(h,.11,.139,.014,$,te,.166,R),Y===2)continue;let ge=new st;ge.position.set($,te,.185),ge.rotation.z=R;let ve=new De(new Qe(.103,.129,.014),f);ge.add(ve);let be=[[[0,0,2,6],[2,6,4,0],[1,2,3,2]],[[0,0,0,6],[0,6,3,6],[3,6,4,5],[4,5,4,4],[4,4,3,3],[3,3,0,3],[3,3,4,2],[4,2,4,1],[4,1,3,0],[3,0,0,0]]][Y].map(([Re,Ve,B,X])=>new Qe(.013*Math.hypot(B-Re,X-Ve)+.01,.012,.006).rotateZ(Math.atan2(X-Ve,B-Re)).translate((Re+B-4)*.0065,(Ve+X-6)*.0065,.01));ge.add(new De(xt(be),h)),t.add(ge),ge.visible=!1,H.push(ge)}p(n,.274,.092,.09,w,T-.395,.155);for(let Y of[-.078,0,.078])p(n,.009,.049,.009,w+Y,T-.395,.22);p(h,.25,.069,.024,w,T-.395,.209);let j=new De(new Qe(.08,.057,.026),s);j.position.set(w,T-.395,.23),t.add(j);let Q=new De(new Qe(.078,.044,.013),f);Q.rotation.z=R,t.add(Q),F.push({stamps:H,counter:j,pulse:Q,track:U,sign:M,x:w,railY:P,iris:oy(t,w,T,M)})}for(let[M,w]of x){let T=xt(w);t.add(new De(T,M));for(let R of w)R.dispose()}x.clear();let C=-1;function S(M,w,T){let R=C<0?1:1-Math.exp(-13*Math.max(0,M-C));C=M;let P=w.scene,D=P==="gate"||P==="trace"||P==="proof";for(let U=0;U<2;U++){let I=F[U],L=D?T?.[U]:null,z="",k="",H=!1,j=!1;L?(k=L.slot,(L.receipt==="A"||L.receipt==="B")&&(z=L.receipt),H=L.receipt==="Empty"||/denied|blocked|suppressed/.test(L.label),j=L.label==="B released"):P==="pair"||P==="extra"?(H=P==="extra"&&U===1,z="AB"):P==="queue"||P==="contain"?k="A":P==="comparison"?(H=U===1&&w.choice==="WITHDRAW",H||(z="A")):P==="outcome"?(k="A",H=w.policy==="SHUTDOWN",H||(z="A")):P==="solved"&&(z="B",k="B"),I.iris(H?.003:k==="A"&&!z?.145:.302,R),I.counter.position.x=I.x+(k==="A"?-.078:k==="B"?.078:0),I.track.color.setHex(H?16753477:k==="A"&&!z?16174726:8843263),I.pulse.visible=j;let Q=.185+M*.83%1*1.128;I.pulse.position.set(Q*I.sign,I.railY(Q),.084);for(let Y=0;Y<I.stamps.length;Y++)I.stamps[Y].visible=z.includes("AB"[Y])}}return S(0,{scene:"deck"}),{update:S,perches:e?[]:ay()}}var Pr=[-1,1],os=(i,e=.54,t=.33)=>new We({color:i,metalness:e,roughness:t}),Zh=(i,e)=>new ut({color:new Le(i).multiplyScalar(e)});function cy(i){let e=new Map;function t(o,a,c=0,l=0,h=0,u=0){u&&a.rotateZ(u),a.translate(c,l,h),e.has(o)||e.set(o,[]),e.get(o).push(a)}function n(){for(let[o,a]of e){let c=new Je,l=a.reduce((p,E)=>p+E.attributes.position.count,0),h=a.reduce((p,E)=>p+(E.index?.count??E.attributes.position.count),0),u=l>65535?new Uint32Array(h):new Uint16Array(h),f=new Float32Array(l*3),d=new Float32Array(l*3),g=new Float32Array(l*2),x=0,m=0;for(let p of a){f.set(p.attributes.position.array,3*x),d.set(p.attributes.normal.array,3*x),g.set(p.attributes.uv.array,2*x);let E=p.index?.count??p.attributes.position.count;for(let _=0;_<E;_++)u[m++]=x+(p.index?p.index.array[_]:_);x+=p.attributes.position.count,p.dispose()}c.setIndex(new et(u,1)),c.setAttribute("position",new et(f,3)),c.setAttribute("normal",new et(d,3)),c.setAttribute("uv",new et(g,2)),i.add(new De(c,o))}e.clear()}function s(o,a,c,l,...h){t(o,new Qe(a,c,l),...h)}function r(o,a,c,l,h){t(o,new pn(a,{depth:l,bevelEnabled:h>0,bevelSize:h,bevelThickness:h,bevelSegments:1,curveSegments:5}),0,0,c-l)}return{add:t,box:s,relief:r,finish:n}}function ly(){let e=new Uint8Array(65536),t=673;function n(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*n();for(let c=0;c<128;c++){let l=(o*128+c)*4;e[l]=127+48*n()+a,e[l+1]=182+a+37*n()+21*Math.sin((c+3*o)*Math.PI/32),e[l+3]=255}}let s=new Ht(e,128,128);s.magFilter=gt,s.minFilter=Rt,s.wrapS=s.wrapT=bt,s.generateMipmaps=!0,s.needsUpdate=!0;let r=os(3424597,.48,.5);return r.bumpMap=r.roughnessMap=s,r.bumpScale=.018,r}function rl(i,e){let t=new Lt;function n([s,r,o,a,c,l],h){let u=h?1:-1;h?t.lineTo(u*s,-3.06):t.moveTo(u*s,-3.06),t.lineTo(u*r,-.28),t.quadraticCurveTo(u*o,.59,u*a,1.05),t.lineTo(u*c,l-.16),t.quadraticCurveTo(u*(c-.28),l,u*(c-.65),l),t.lineTo(-u*(c-.65),l),t.quadraticCurveTo(-u*(c-.28),l,-u*c,l-.16),t.lineTo(-u*a,1.05),t.quadraticCurveTo(-u*o,.59,-u*r,-.28),t.lineTo(-u*s,-3.06)}return n(i,!1),n(e,!0),t.closePath(),t}function hy(i){let e=new Lt,t=s=>Array.from({length:16},(r,o)=>{let a=(o+1)*Math.PI/8,c=o%2?s*.76537:s;return new ye(Math.cos(a)*c,Math.sin(a)*c)});e.setFromPoints(t(i)),e.closePath();let n=new Gn(t(i*.84).reverse());return n.closePath(),e.holes.push(n),e}function Tf(i){let e=new st;e.name="Simurgh \u2022 inbound berth",i.add(e);let{add:t,box:n,relief:s,finish:r}=cy(e),o=os(330774,.28,.64),a=os(1516340),c=os(2372426,.49,.39),l=ly(),h=os(730712,.42,.25),u=os(14722140,.68,.25),f=os(9589549,.61),d=os(15128506,.28),g=Zh(16756048,4.7),x=Zh(16750142,1.55),m=Zh(7333631,1.65),p=w=>new Lt(w.map(([T,R])=>new ye(T,R))),E=w=>[8+w,8+w,8+w,7.28+w,2.4+w*.32,4+w],_=w=>[10.94+w,10.16+w,9.93+w,9.45+w,6.6+w,5.11+w],v=(w,T,R,P,D,U,I)=>s(w,rl(T(R),T(P)),D,U,I),y=new st;y.name="Simurgh \u2022 exterior twin receivers",y.scale.set(15.8,12.9,15.8),y.position.set(0,-19.35,3.28),e.add(y),sl(y,{exterior:!0}),s(a,rl(E(.75),_(.2)),-.85,21.3,.07),s(l,rl(E(.21),_(.04)),.05,.98,.055),s(a,rl(E(.37),_(-.28)),.13,.12,.034),v(f,_,-.17,-.052,.147,.095,.017),v(u,E,.2,.32,.157,.2,.019),v(o,E,.01,.18,.11,1.05,.01),v(x,E,.055,.094,.133,.055,.007);for(let w=0;w<5;w++){let T=-1.46-3.34*w;v(c,E,.03,.85,T,.48,.044),v(f,E,.01,.27,T+.056,.5,.018),v(g,E,.068,.151,T+.082,.19,.01),v(u,E,.6,.66,T+.049,.08,.009);for(let R of Pr)n(a,.98,.52,.89,R*8.31,-2.74,T-.28),n(l,.67,.18,.91,R*8.23,-2.42,T-.28),n(g,.28,.064,.08,R*8.23,-2.7,T+.19)}for(let w of[.21,-4.62,-11.3]){n(h,4.13,.85,.21,0,4.49,w);for(let T of[4.076,4.897])n(u,4.2,.053,.09,0,T,w+.12);for(let T=-2;T<=2;T++){let R=T===0?.67:.46,P=new pn(hy(R),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(u,P,T*.799,4.49,w+.13),n(T?l:x,.185,.185,.056,T*.799,4.49,w+.12,Math.PI/4)}}n(o,31,1.65,26.8,0,-3.98,-11.9),n(c,24.7,.51,27.8,0,-3.34,-11.7),n(u,24.76,.074,.12,0,-3.32,2.24),n(c,22.8,1.38,15.25,0,5.64,-14.7);for(let w of Pr){let T=(P,D,U,I,L)=>s(P,p(D.map(([z,k])=>[w*z,k])),U,I,L),R=(P,D,U,I,L,z,k,H=0)=>n(P,D,U,I,L*w,z,k,H*w);T(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),T(c,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),T(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),T(c,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),T(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),R(c,9.7,.53,23.1,14.05,-3.18,-10.67),R(u,9.85,.072,.11,14.05,-3.04,.95),R(f,20.2,.089,.17,27.01,-1.25,-3.58,-.043),R(l,7.9,.43,.49,12.81,2.33,-.79),R(o,6.7,.61,.23,13.25,1.31,-.86),R(u,6.73,.042,.09,13.25,1.04,-.72);for(let P=0;P<18;P++){let D=10.35+.34*P;R(P%4===0?x:g,.262,.173,.09,D,1.31,-.73),P%3===0&&R(l,.113,3.82,.22,D,-1.07,-.83),P%5!==0&&R(P%3?x:g,.166,.2,.08,D+.17,-2.45,-.76)}for(let P=0;P<40;P++){let D=18.4+.46*P,U=.41-.093*(D-18.4);P%9!==0&&R(P%5?x:g,.35,.108,.09,D,U,-3.62,-.093)}for(let P=0;P<8;P++){R(l,.37,2.36-.155*P,.54,19.25+P*2.11,-2.02,-4,-.21),R(a,.24,3.15,.36,7.43+P*.84,4.04,-3.04,.22);for(let D=0;D<2;D++)R((P+D)%3?g:x,.246,.168,.13,7.73+P*.84-D*.16,3.15+D*.78,-2.96)}T(l,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),R(f,2.45,.08,.31,10.11,-2.33,.57);for(let P of[9.62,10.15,10.68])R(g,.197,.126,.048,P,-2.66,.68);for(let P=0;P<5;P++){let D=9.99-.226*P,U=-1.95+.617*P;t(u,new pt(.078,.084,.09,8).rotateX(Math.PI/2),w*D,U,.191),R(o,.088,.019,.027,D,U,.245,.57)}}n(o,19.6,8,.41,0,.5,-16.205);for(let w=-15;w<=15;w++){let T=.53*w;n(a,.45,7.1,.091,T,.52,-15.91),w%4===0&&n(f,.043,7.1,.057,T,.52,-15.83)}for(let[w,T,R,P]of[[o,3.21,.14,-2.93],[u,3.12,.058,-2.838],[c,3.03,.21,-2.72],[x,2.95,.038,-2.61],[h,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(w,new pt(T,T,R,64),0,P,-12.4);for(let w of Pr){n(l,.255,.81,.6,w*.92,-2.11,-12.39,w*.21);for(let T=0;T<2;T++){let R=-1.025-T*.32,P=w*(2.83-T*.17),D=new Lt;D.moveTo(0,-1.98),D.bezierCurveTo(.24*w,R+.26,1.87*w,R-.98,P,R),D.bezierCurveTo(2.07*w,R-.99,.45*w,-1.47,0,-1.98),D.closePath(),s(u,D,-11.96-T*.26,.94,.051),s(d,D,-11.9-T*.26,.075,.015)}n(m,.69,.046,.12,w*.97,-1.805,-11.96)}t(h,new Nt(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),s(u,p([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),s(h,p([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),n(o,16,.56,54,0,-3.36,11);for(let w=0;w<27;w++){let T=-15+w*2;for(let R=0;R<8;R++)n(l,1.983,.085,1.981,R*2-7,-3.0425,T);for(let R of Pr){let P=R*7.69;n(a,.61,.181,1.983,P,-2.936,T),n(u,.09,.033,1.974,R*7.45,-2.842,T),n(x,.113,.071,.344,P,-2.829,T),T<0&&(n(c,.85,.47,1.99,P,-2.71,T),n(g,.132,.084,.436,R*7.259,-2.68,T))}}for(let w of Pr){for(let T of[4.08,4.79,6.86])n(f,.046,.02,38,w*T,-2.992,19);n(o,.62,.022,38,w*4.435,-2.991,19),n(u,.129,.045,9.45,w*.56,-2.993,-4.725),n(x,.052,.021,9.45,w*.56,-2.963,-4.725);for(let T=0;T<6;T++)n(c,.57,.26,6.31,w*6.64,-3.58,3.16+6.33*T),n(l,15.9,.17,.21,0,-3.46,2.95+6.32*T+w*.54)}let b=24,F=new Ms(new Qe(.424,.074,.781),g,b*2);F.name="Paired approach lights";let C=new it;for(let w=0;w<b;w++){let T=(w+.5)*38/b;for(let R of Pr){let P=R*4.435;n(f,.546,.052,.912,P,-2.963,T),F.setMatrixAt(w*2+(R>0?1:0),C.makeTranslation(P,-2.929,T))}}r(),e.add(F);let S=new Le;function M(w){for(let T=0;T<b;T++){let R=(T/b+w*.56)%1,P=.76+1.65*Math.exp(-260*(R-.5)**2);S.setScalar(P),F.setColorAt(T*2,S),F.setColorAt(T*2+1,S)}F.instanceColor.needsUpdate=!0}return M(0),F.instanceColor.setUsage(No),{update:M}}var ol=class extends Fi{constructor(){super();let e=new Qe;e.deleteAttribute("uv");let t=new We({side:$t}),n=new We,s=new yi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new De(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ms(e,n,6),a=new Zt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new De(e,Lr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new De(e,Lr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new De(e,Lr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new De(e,Lr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new De(e,Lr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new De(e,Lr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Lr(i){return new To({color:0,emissive:16777215,emissiveIntensity:i})}var Dr=class i extends De{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new zt;let n=this,s=t.color!==void 0?new Le(t.color):new Le(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Vn,u=new G,f=new G,d=new G,g=new it,x=new G(0,0,-1),m=new lt,p=new G,E=new G,_=new lt,v=new it,y=this.camera,b=new bn(r,o,{samples:l,type:Mi}),F=new Tt({name:c.name!==void 0?c.name:"unspecified",uniforms:Jc.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});F.uniforms.tDiffuse.value=b.texture,F.uniforms.color.value=s,F.uniforms.textureMatrix.value=v,this.material=F,this.onBeforeRender=function(C,S,M){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(M.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(f,d),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(f),g.extractRotation(M.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(d),E.subVectors(f,x),E.reflect(u).negate(),E.add(f),y.position.copy(p),y.up.set(0,1,0),y.up.applyMatrix4(g),y.up.reflect(u),y.lookAt(E),y.far=M.far,y.updateMatrixWorld(),y.projectionMatrix.copy(M.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(y.projectionMatrix),v.multiply(y.matrixWorldInverse),v.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(y.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let T=y.projectionMatrix;_.x=(Math.sign(m.x)+T.elements[8])/T.elements[0],_.y=(Math.sign(m.y)+T.elements[9])/T.elements[5],_.z=-1,_.w=(1+T.elements[10])/T.elements[14],m.multiplyScalar(2/m.dot(_)),T.elements[2]=m.x,T.elements[6]=m.y,T.elements[10]=m.z+1-a,T.elements[14]=m.w,n.visible=!1;let R=C.getRenderTarget(),P=C.xr.enabled,D=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(b),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(S,y),C.xr.enabled=P,C.shadowMap.autoUpdate=D,C.setRenderTarget(R);let U=M.viewport;U!==void 0&&C.state.viewport(U),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()}}};Dr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function uy(i){let e=new Dr(new Et(16,22),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.0025,shader:{...Dr.ReflectorShader,fragmentShader:`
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
        }`}});return e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=Co,e.renderOrder=-10,i.add(e),e}var Af=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function Rf(i,e){if(!i.extensions.has("EXT_color_buffer_float"))return null;let t=uy(e),n=(m=!1)=>new bn(1,1,{type:Mi,depthBuffer:m,samples:m?2:0}),s=n(!0),r=n(),o=n(),a=new Rs(-1,1,1,-1,0,1),c=new ye,l=new Tt({vertexShader:Af,depthTest:!1,depthWrite:!1,uniforms:{src:{value:null},stepSize:{value:new ye},extract:{value:!1}},fragmentShader:`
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
      }`}),h=new Tt({vertexShader:Af,depthTest:!1,depthWrite:!1,uniforms:{source:{value:s.texture},haze:{value:r.texture}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),u=new De(new Et(2,2),l);u.frustumCulled=!1;function f(){i.getDrawingBufferSize(c),s.setSize(c.x,c.y);let m=Math.max(1,Math.ceil(c.x/4)),p=Math.max(1,Math.ceil(c.y/4));r.setSize(m,p),o.setSize(m,p),t.getRenderTarget().setSize(Math.min(m*2,860),Math.min(p*2,640))}function d(m,p,E,_,v){l.uniforms.src.value=m.texture,l.uniforms.stepSize.value.set(E/p.width,_/p.height),l.uniforms.extract.value=v,i.setRenderTarget(p),i.render(u,a)}function g(m,p){if(t.visible=!p,p)return i.render(e,m);i.setRenderTarget(s),i.render(e,m),u.material=l,d(s,r,.35,.35,!0),d(r,o,1.1,0,!1),d(o,r,0,1.1,!1),u.material=h,i.setRenderTarget(null),i.render(u,a)}function x(){t.removeFromParent(),t.dispose();for(let m of[t.geometry,s,r,o,u.geometry,l,h])m.dispose()}return f(),{draw:g,resize:f,dispose:x}}var Hi=Math.PI*2,Cf=(i,e,t)=>new G(i,e,t),Ur=(i,e,t)=>new We({color:i,metalness:e,roughness:t});function dy(){let e=new Uint8Array(65536),t=s=>.5+.37*Math.sin(71*s+1);for(let s=0;s<16384;s++){let r=s%128/16,o=Math.floor(s/128)/16,a=1/0,c=1/0;for(let h=Math.floor(o)-1;h<=Math.floor(o)+1;h++)for(let u=Math.floor(r)-1;u<=Math.floor(r)+1;u++){let f=(u&7)+8*(h&7),d=(u+t(f)-r)**2+(h+t(f+87)-o)**2;d<a?(c=a,a=d):d<c&&(c=d)}let l=255-Math.round(44*Math.max(0,1-18*(c-a)));e.fill(l,4*s,4*s+3),e[4*s+3]=255}let n=new Ht(e,128,128);return n.wrapS=n.wrapT=bt,n.magFilter=gt,n.minFilter=Rt,n.generateMipmaps=!0,n.needsUpdate=!0,n}function al(i,e,t,n=!1){let s=[],r=[],o=[];for(let c=0;c<=e;c++)for(let l=0;l<=i;l++){let h=t(l/i,c/e);if(s.push(h.x,h.y,h.z),r.push((h.z-.47*h.x)/162,(h.y+.34*h.x)/162),!l||!c)continue;let u=s.length/3-1,f=u-i-2,d=n?u-1:f+1,g=n?f+1:u-1;o.push(f,d,u,f,u,g)}let a=new Je;return a.setAttribute("position",new Ie(s,3)),a.setAttribute("uv",new Ie(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function If(i){let e=new st;e.name="Guide \u2022 charging perch",e.position.set(.69,1.38,-.38),e.rotation.y=-.48,e.scale.setScalar(.001);let t=Ur(15114582,.69,.235),n=Ur(10048291,.63,.32),s=Ur(731221,.38,.2),r=Ur(331033,.36,.25),o=Ur(15916995,.14,.265);o.map=dy();let a=Ur(276040,.46,.12);a.emissive.setHex(10553);let c=new ut({color:16753713});c.color.multiplyScalar(3);let l=new ut({color:708077}),h=new Map;function u(y,b){h.has(y)||h.set(y,[]),h.get(y).push(b)}function f(y,b,F=!1){let C=new ri(b.map(([S,M])=>new ye(S,M)),48);F&&C.rotateX(Math.PI/2).translate(0,156,0),u(y,C)}function d(y,b,F){let C=Array.from({length:F+1},(S,M)=>y(M/F));u(t,new Un(new Sn(C),F,b,5))}f(r,[[154,0],[154,7],[146,11],[121,29],[113,34],[0,34]]),f(n,[[151,5],[151,10],[147,26],[141,31],[129,31]]),f(t,[[152,6],[153,8],[151,11],[148,11]]),f(t,[[147,25],[146,29],[139,33],[130,33],[129,30]]),f(t,[[117,33],[115,36],[111,36],[109,33]]),f(n,[[85,33],[81,45],[73,49],[68,58],[0,58]]),f(t,[[72,49],[72,54],[65,60],[48,60]]);for(let y=0;y<4;y++){let b=new Bt(94,4,6,12,1.27);u(c,b.rotateZ(.15+y*Hi/4).rotateX(Math.PI/2).translate(0,36,0))}function g(y,b,F=0){let C=Math.sin(b),S=Math.cos(b);return Cf((146+F)*S*Math.sin(y),154+(105+F)*C,(119+F)*S*Math.cos(y)+13*C)}let x=y=>-.059-.2*(1-Math.cos(y));for(let y of[!1,!0])u(y?s:o,al(56,14,(b,F)=>{let C=Hi*b,S=y?x(C):-Math.PI/2,M=y?Math.PI/2:x(C);return g(C,S+(M-S)*F)}));d(y=>g(Hi*y,x(Hi*y)),2.1,56);for(let y of[-1,1]){let b=function(C,S){let M=.5-.5*Math.cos(Math.PI*C),w=Math.sin(Math.PI*C)*(.4-.14*M);return g(y*(.49+2.36*M),.365-.32*M+(2*S-1)*w,2.4)};u(o,al(24,8,b,y<0));for(let C of[0,1])d(S=>b(S,C),2,24);for(let C of[0,1]){let S=function(M,w){let T=Math.sin(Math.PI*M)**.72*(1.35-.83*M),R=132+47*M+(17*Math.cos(Hi*w)+9)*T-7*C,P=150-76*M**1.6+24*Math.sin(Hi*w)*T-25*C;return Cf(y*R,P,43-(205-12*C)*M)};u(o,al(20,12,S,y<0));for(let M of[.25,.75])d(w=>S(w,M),1.9,20)}let F=(C,S)=>g(y*(.92+.205*Math.cos(Hi*C)*S),-.72+.102*Math.sin(Hi*C)*S,2.4);u(r,al(20,3,F,y>0)),d(C=>F(C,1),1.6,20);for(let C=-1;C<=1;C++)d(S=>g(y*(.92+.084*C+.06*(S-.5)),-.815+.19*S,3),1.3,4)}f(n,[[70,73],[70,115],[68,121],[50,121]],!0),f(t,[[70,110],[71,116],[68,123],[63,126],[58,126],[56,123]],!0),f(r,[[58,118],[59,126],[53,128],[48,125],[0,125]],!0),f(a,[[48,124],[46,129],[36,134],[29,135],[25,132],[0,132]],!0),f(r,[[40,131],[39,133],[36,134],[35,132]],!0),f(l,[[30,134],[29,135.6],[28,135.6],[27,134]],!0);for(let y=0;y<8;y++){let b=new Qe(2,6,2).translate(0,53,128);u(t,b.rotateZ(y*Hi/8).translate(0,156,0))}for(let[y,b]of h){let F=new De(xt(b),y);F.castShadow=F.receiveShadow=y.isMeshStandardMaterial===!0,e.add(F);for(let C of b)C.dispose()}h.clear();let m=new st;m.position.set(0,156,134);let p=new De(new Nt(17,24,12),l);p.scale.z=.32;let E=new ut({color:8583935});E.color.multiplyScalar(3.5);let _=new De(new Nt(9,20,10),E);_.position.z=4,_.scale.z=.45,m.add(p,_),e.add(m),i.add(e);function v(y){m.position.x=4*Math.sin(y*.71)*Math.sin(y*.36),m.position.y=156+2.4*Math.sin(y*.91),m.scale.setScalar(.965+.035*Math.cos(y*1.64))}return{update:v}}var cl=(i,e,t,n)=>[i,e,t,n].map(s=>Math.round(s*1e4)+0).join();function Xn(i,e,t=0,n=0,s=0){return Array.from({length:i},(r,o)=>{let a=s+o*2*Math.PI/i;return[t+e*Math.cos(a),n+e*Math.sin(a)]})}function Lf(i,e,t){let n=e/2/Math.cos(Math.PI/8),s=n*Math.sin(Math.PI/8)*Math.SQRT2,r=-i*e/2,o=[];for(let a=0;a<=i;a++){for(let c of[-.5,.5])o.push({points:Xn(4,s,r+a*e,c*e)});a<i&&o.push({points:Xn(8,n,r+(a+.5)*e,0,Math.PI/8),reach:2})}return Pf(Pf(Wo(o,t),-e/2,e/2),r,-r,0)}function Wo(i,e){let t=[];for(let{points:a,reach:c=1}of i){let l=a.length,h=a.map(([u,f],d)=>{let[g,x]=a[(d+1)%l],m=Math.hypot(g-u,x-f),p=(g-u)/m,E=(x-f)/m,_=Math.cos(e),v=Math.sin(e);return{x:(u+g)/2,y:(f+x)/2,ahead:[p*_-E*v,E*_+p*v],behind:[-p*_-E*v,-E*_+p*v]}});h.forEach((u,f)=>{let d=h[(f+c)%l],[g,x]=u.ahead,[m,p]=d.behind,E=((d.x-u.x)*p-(d.y-u.y)*m)/(g*p-x*m);t.push({points:[[u.x,u.y],[u.x+E*g,u.y+E*x],[d.x,d.y]],from:cl(u.x,u.y,g,x),to:cl(d.x,d.y,-m,-p),start:cl(u.x,u.y,-g,-x),end:cl(d.x,d.y,m,p)})})}let n=new Map;for(let a of t)n.set(a.from,[a,!1]),n.set(a.end,[a,!0]);let s=new Set;function r(a){let c=[],l;for(;;){let h=n.get(a);if(!h||s.has(h[0]))return{bends:c,last:l,closed:!!h};let[u,f]=h;s.add(u),c.push(u.points[1]),l=u.points[f?0:2],a=f?u.start:u.to}}let o=[];for(let a of t){if(s.has(a))continue;s.add(a);let c=r(a.to);if(c.closed&&c.bends.length){o.push({points:[a.points[1],...c.bends],closed:!0});continue}let l=r(a.start);o.push({closed:!1,points:[l.last??a.points[0],...l.bends.reverse(),a.points[1],...c.bends,c.last??a.points[2]]})}return o}function Pf(i,e,t,n=1){let s=[];for(let{points:r,closed:o}of i){let a=u=>u[n]>e-1e-6&&u[n]<t+1e-6;if(o&&r.every(a)){s.push({points:r,closed:o});continue}let c=o?[...r,r[0]]:r;if(o){let u=r.findIndex(f=>!a(f));c=[...r.slice(u),...r.slice(0,u+1)]}let l=[],h=()=>{l.length>1&&s.push({points:l,closed:!1}),l=[]};for(let u=0;u<c.length;u++){let f=c[u],d=c[u+1];if(a(f)&&l.push(f),!d)break;let g=[e,t].map(x=>(x-f[n])/(d[n]-f[n])).filter(x=>x>1e-6&&x<1-1e-6).sort((x,m)=>x-m);for(let x of g)l.push([f[0]+x*(d[0]-f[0]),f[1]+x*(d[1]-f[1])]),l.length>1&&h();!g.length&&!a(d)&&h()}h()}return s}function Xo(i){let e=i.map(s=>({...s,crossings:[]})),t=[];e.forEach((s,r)=>{let o=s.points.length-(s.closed?0:1);for(let a=0;a<o;a++)t.push([r,a,s.points[a],s.points[(a+1)%s.points.length]])});for(let s=0;s<t.length;s++){let[r,o,a,c]=t[s],l=c[0]-a[0],h=c[1]-a[1];for(let u=s+1;u<t.length;u++){let[f,d,g,x]=t[u],m=x[0]-g[0],p=x[1]-g[1],E=l*p-h*m;if(Math.abs(E)<1e-9)continue;let _=g[0]-a[0],v=g[1]-a[1],y=(_*p-v*m)/E,b=(_*h-v*l)/E;if(y<1e-5||y>1-1e-5||b<1e-5||b>1-1e-5)continue;let F={at:o+y,strand:r},C={at:d+b,strand:f,other:F};F.other=C,e[r].crossings.push(F),e[f].crossings.push(C)}}for(let s of e)s.crossings.sort((r,o)=>r.at-o.at);let n=[];for(let s of e)if(!(!s.crossings.length||s.crossings[0].over!==void 0)){s.crossings[0].over=!0,n.push(s);for(let r of n){let o=r.crossings.findIndex(l=>l.over!==void 0);r.crossings.forEach((l,h)=>{if(l.over!==void 0)return;l.over=r.crossings[o].over===((h-o)%2===0),l.other.over===void 0&&(l.other.over=!l.over);let u=e[l.other.strand];n.includes(u)||n.push(u)});let a=r.crossings[o];a.other.over===void 0&&(a.other.over=!a.over);let c=e[a.other.strand];n.includes(c)||n.push(c)}n.length=0}return e}function fy(){let e=new Uint8Array(262144),t=317;function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let r=0;r<256;r++){let o=n()*36,a=r*Math.PI*2/256;for(let c=0;c<256;c++){let l=c*Math.PI*2/256,h=o+45*n(),u=Math.sin(3*l+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(l)),f=4*(r*256+c);e[f]=128+h,e[f+1]=190+h+23*u,e[f+3]=255}}let s=new Ht(e,256,256);return s.wrapS=s.wrapT=bt,s.magFilter=gt,s.minFilter=Rt,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}var hl=`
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
`;function ul(i,e=""){return i.replace("#include <lights_fragment_begin>",je.lights_fragment_begin.replace("#if ( NUM_DIR_LIGHTS > 0 )",`vec3 lampGlare = reflectedLight.directSpecular, lampWash = reflectedLight.directDiffuse;
#if ( NUM_DIR_LIGHTS > 0 )`).replace("getDirectionalLightInfo( directionalLight, directLight );",`
      getDirectionalLightInfo( directionalLight, directLight );
      if ( dot( geometryNormal, directLight.direction ) > 0. )
        directLight.color *= windowSun( vPlace, inverseTransformDirection( directLight.direction, viewMatrix ) );`).replace("#if ( NUM_RECT_AREA_LIGHTS > 0 )",e+`
#if ( NUM_RECT_AREA_LIGHTS > 0 )`))}function py(i){let e=fy(),t=new We({vertexColors:!0,metalness:1,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.3});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,i),n.vertexShader=n.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec3 vPlace;
        void main() {
          vFinish = finish;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),n.fragmentShader=ul(n.fragmentShader.replace("void main() {",`
        uniform float service, siren, homing, daylight;
        uniform vec3 skylight, bounce;
        varying vec4 vFinish;
        varying vec3 vPlace;
        ${hl}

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
        reflectedLight.directDiffuse = lampWash + (reflectedLight.directDiffuse - lampWash) * daylight;`).replace("windowSun( vPlace","hallSun( vPlace")},t}function $h({half:i,spring:e,radius:t,turn:n,apex:s},r=12,o=12,a=3){let c=i-t,l=Math.cos(n),h=Math.sin(n),u=c+t*l,f=e+t*h,d=-u,g=s-f,x=-(d*d+g*g)/(2*(d*l+g*h)),m=u-x*l,p=f-x*h,E=Math.atan2(s-p,-m),_=[];for(let v=0;v<=r;v++){let y=E+(n-E)*v/r;_.push({x:m+x*Math.cos(y),y:p+x*Math.sin(y),nx:Math.cos(y),ny:Math.sin(y)})}_[0].x=0;for(let v=1;v<=o;v++){let y=n*(1-v/o);_.push({x:c+t*Math.cos(y),y:e+t*Math.sin(y),nx:Math.cos(y),ny:Math.sin(y)})}for(let v=1;v<=a;v++)_.push({x:i,y:e*(1-v/a),nx:1,ny:0});return _}var Jh=(i,e)=>$h({half:i,spring:e-.86*i,radius:.62*i,turn:1.01,apex:e},4,5,1);function ll(){let i=[],e=[],t=[],n=[],s=[],r=[];function o(m,p,E,_,v,y,b,F=1,C=1){i.push(p,E,_),e.push(v,y,b);let S=Math.abs(v),M=Math.abs(y),w=Math.abs(b);return S>=M&&S>=w?t.push(_,E):M>=w?t.push(p,_):t.push(p,E),n.push(m.r,m.g,m.b,F),s.push(m.metal,m.rough,m.service*C,m.siren),i.length/3-1}function a(m,p,E,_,v,y,b=1,F=1){let C=_[0]-p[0],S=_[1]-p[1],M=_[2]-p[2],w=v[0]-E[0],T=v[1]-E[1],R=v[2]-E[2],P=S*R-M*T,D=M*w-C*R,U=C*T-S*w,I=Math.hypot(P,D,U);if(I<1e-9)return;let L=P*y[0]+D*y[1]+U*y[2]<0,z=(L?-1:1)/I;P*=z,D*=z,U*=z;let k=(j,Q)=>typeof j=="number"?j:j[Q],H=o(m,...p,P,D,U,k(b,0),k(F,0));o(m,...E,P,D,U,k(b,1),k(F,1)),o(m,..._,P,D,U,k(b,2),k(F,2)),o(m,...v,P,D,U,k(b,3),k(F,3)),L?r.push(H,H+2,H+1,H,H+3,H+2):r.push(H,H+1,H+2,H,H+2,H+3)}function c(m,p,E,_=1,v=_,y=1,b=1){let F=i.length/3,C=null;p.forEach((S,M)=>{let w=E[M];if(o(m,...S,_,y),o(m,...w,v,b),!M)return;let T=p[M-1],R=E[M-1];if(C===null){let D=w[0]-T[0],U=w[1]-T[1],I=w[2]-T[2],L=R[0]-S[0],z=R[1]-S[1],k=R[2]-S[2],H=(U*k-I*z)*S[3]+(I*L-D*k)*S[4]+(D*z-U*L)*S[5];Math.abs(H)>1e-12&&(C=H<0)}let P=F+2*M;C?r.push(P-2,P+1,P,P-2,P-1,P+1):r.push(P-2,P,P+1,P-2,P+1,P-1)})}function l(m,p,E,_,v,y,b,F="",C=1){let S={r:[[E,_,y],[E,v,y],[E,v,b],[E,_,b],[1,0,0]],l:[[p,_,y],[p,_,b],[p,v,b],[p,v,y],[-1,0,0]],t:[[p,v,y],[p,v,b],[E,v,b],[E,v,y],[0,1,0]],b:[[p,_,y],[E,_,y],[E,_,b],[p,_,b],[0,-1,0]],f:[[p,_,b],[E,_,b],[E,v,b],[p,v,b],[0,0,1]],k:[[p,_,y],[p,v,y],[E,v,y],[E,_,y],[0,0,-1]]};for(let M in S)F.includes(M)||a(m,...S[M],C)}function h(m,p,E,_,v=8,y=!1){let b=[E[0]-p[0],E[1]-p[1],E[2]-p[2]],F=Math.hypot(...b);b.forEach((P,D)=>{b[D]=P/F});let C=Math.abs(b[1])>.9?[1,0,0]:[0,1,0],S=[b[1]*C[2]-b[2]*C[1],b[2]*C[0]-b[0]*C[2],b[0]*C[1]-b[1]*C[0]],M=1/Math.hypot(...S);S.forEach((P,D)=>{S[D]=P*M});let w=[b[1]*S[2]-b[2]*S[1],b[2]*S[0]-b[0]*S[2],b[0]*S[1]-b[1]*S[0]],T=[],R=[];for(let P=0;P<=v;P++){let D=Math.cos(P*2*Math.PI/v),U=Math.sin(P*2*Math.PI/v),I=[0,1,2].map(L=>D*S[L]+U*w[L]);T.push([p[0]+_*I[0],p[1]+_*I[1],p[2]+_*I[2],...I]),R.push([E[0]+_*I[0],E[1]+_*I[1],E[2]+_*I[2],...I])}if(c(m,T,R),y)for(let[P,D]of[[T,-1],[R,1]])for(let U=1;U<v-1;U+=2){let I=b.map(L=>L*D);a(m,P[0].slice(0,3),P[U].slice(0,3),P[U+1].slice(0,3),P[Math.min(U+2,v)].slice(0,3),I)}}function u(m,p,E,_){for(let v=1;v<m.length;v++){let y=m[v-1],b=m[v];if(!b.m)continue;let F=b.x-y.x,C=b.r-y.r,S=Math.hypot(F,C),M=[],w=[];for(let T=0;T<=_;T++){let R=Math.cos(T*2*Math.PI/_),P=Math.sin(T*2*Math.PI/_),D=[C/S,-F/S*P,-F/S*R];M.push([y.x,p+y.r*P,E+(y.z??0)+y.r*R,...D]),w.push([b.x,p+b.r*P,E+(b.z??0)+b.r*R,...D])}c(b.m,M,w,y.shade??1,b.shade??1,b.lit?.[0]??1,b.lit?.[1]??1)}}function f(m,p,E,{faces:_=[-1,1],scale:v=null}={}){for(let y of _){let[b,F]=E[0];for(let[C,S,M,w=1]of E.slice(1)){let T=C-b,R=S-F,P=Math.hypot(T,R),D=[],U=[];m.forEach((I,L)=>{let[z,k]=v?v(I,L):[1,1],H=I.x?I.nx:0,j=I.x?I.ny:1/I.ny,Q=[-I.nx*R/P,-I.ny*R/P,y*T/P];D.push([I.x+b*z*H,I.y+b*z*j,p+y*F*k,...Q]),U.push([I.x+C*z*H,I.y+C*z*j,p+y*S*k,...Q])}),M&&c(M,D,U,w),b=C,F=S}}}function d(m,p,E,_,v,y){let b=p.length,F=R=>{let P=p[(R+b)%b],D=p[(R+1)%b],U=Math.hypot(D[0]-P[0],D[1]-P[1]);return[(P[1]-D[1])/U,(D[0]-P[0])/U]},C=p.map(([R,P,D=0],U)=>{let I=F(!E&&!U?0:U-1),L=F(!E&&U===b-1?U-1:U),z=I[0]+L[0],k=I[1]+L[1],H=Math.hypot(z,k);z/=H,k/=H;let j=v/2/Math.max(.34,z*L[0]+k*L[1]);return[[-1,0],[-.56,1],[.56,1],[1,0]].map(([Q,Y])=>_(R+Q*j*z,P+Q*j*k,Y*(y+D)))}),[S,M]=p[0],w=_(S,M,0),T=_(S,M,1).map((R,P)=>R-w[P]);for(let R=0;R<(E?b:b-1);R++){let P=C[R],D=C[(R+1)%b];for(let U=0;U<3;U++)a(m,P[U],D[U],D[U+1],P[U+1],T)}}function g(m,p,E,_,v,y){for(let{points:b,closed:F,crossings:C}of p){let S=[],M=b.length-(F?0:1);for(let w=0;w<M;w++){let[T,R]=b[w],[P,D]=b[(w+1)%b.length],U=.72*_/Math.hypot(P-T,D-R);S.push([T,R,0]);let I=0;for(let{at:L,over:z}of C){if(Math.floor(L)!==w)continue;let k=L-w,H=z?y:-y;for(let j of[Math.max(k-U,I+.02),Math.min(k+U,.985)])j<=I||(S.push([T+j*(P-T),R+j*(D-R),H]),I=j)}}F||S.push([...b.at(-1),0]),d(m,S,F,E,_,v)}}function x(){let m=new Je,p=i.length/3,E=new Int8Array(4*p);for(let y=0;y<p;y++)for(let b=0;b<3;b++)E[4*y+b]=Math.round(127*e[3*y+b]);let _=new Uint16Array(4*p),v=new Uint8Array(4*p);for(let y=0;y<4*p;y++)_[y]=65535*n[y]+.5,v[y]=255*Math.min(1,s[y])+.5;return m.setIndex(r),m.setAttribute("position",new Ie(i,3)),m.setAttribute("normal",new et(E,4,!0)),m.setAttribute("uv",new Ie(t,2)),m.setAttribute("color",new et(_,4,!0)),m.setAttribute("finish",new et(v,4,!0)),m}return{face:a,strip:c,box:l,rod:h,turned:u,sweep:f,strap:d,weave:g,finish:x}}function Df(i){let e=new st;e.name="Perch \u2022 observation gallery";let t={service:{value:1},siren:{value:0},homing:{value:0},daylight:{value:.3},skylight:{value:new Le},bounce:{value:new Le}},n=py(t),s=(B,X,q,ne=0,Z=0)=>{let{r:re,g:ce,b:le}=new Le(B);return{r:re,g:ce,b:le,metal:X,rough:q,service:ne/8,siren:Z}},r=s(329999,.3,.74),o=s(1713202,.5,.5),a=s(923169,.42,.58),c=s(3556954,.7,.4),l=s(666211,.3,.36),h=s(14721098,.94,.28),u=s(9328176,.85,.4),f=s(16754243,.2,.4,.5),d=s(16752955,.1,.4,4.6),g=s(8117478,.1,.4,1.1),x=s(2821385,.2,.3,0,1),m=(B,X=16752955)=>s(X,.1,.5,B),p={half:7.42,spring:3.6,radius:1.6,turn:1.45,apex:5.57},E=$h(p,14,12,2),v=$h({half:7.74,spring:2.3,radius:2.9,turn:1.309,apex:6.05},14,14,5),y=B=>{let X=1;for(;X<v.length-1&&v[X].x<B;)X++;let q=v[X-1],ne=v[X];return q.y+(ne.y-q.y)*(B-q.x)/(ne.x-q.x)+.22},b={rise:.66,run:.92,width:Math.hypot(.66,.92)};function F(B,X,q){let ne=X/b.width,Z=-q*b.run/b.width;return[B.x+(b.rise*ne+Z)*B.nx,B.y+(b.rise*ne+Z)*B.ny,-7.42+b.run*ne+q*b.rise/b.width]}let C=ll(),S=ll(),M=ll(),w=ll();function T(){let B=s(16754243,.2,.4,.3);S.sweep(E,-7.7,[[.02,0],[.02,.046,r],[.008,.058,u],[.008,.084,B],[-.006,.1,h],[-.004,.15,a],[.012,.18,u],[0,.2,h],[0,.225,h],[.02,.245,u],[.02,.28,r],[.075,.28,r],[.088,.292,h],[.104,.292,h],[.115,.28,u],[.62,.28,a]]);let X=E.filter(Z=>Z.y>3.6);for(let[Z,re,ce,le,xe]of[[0,.05,u,0,.035],[.05,.085,h,.035,.035],[.085,.12,u,.035,0],[.12,.2,r,0,0],[.2,.214,h,.006,.006],[.214,.93,a,0,0],[.93,.944,h,.006,.006],[.944,1.02,r,0,0],[1.02,1.06,u,0,.04],[1.06,1.1,h,.04,.04],[1.1,1.132,u,.04,0]]){let _e=(N,A)=>X.map(V=>{let J=(xe-le)/(re-Z),oe=b.rise/b.width,W=b.run/b.width,he=1/Math.hypot(1,J),ae=-J*he;return[...F(V,N,A),V.nx*(ae*oe-he*W),V.ny*(ae*oe-he*W),ae*W+he*oe]});S.strip(ce,_e(Z,le),_e(re,xe))}let q=[],ne=[];for(let Z of X){let[re,ce]=F(Z,b.width,0);q.push([re,ce,-6.47,0,0,-1]),ne.push([re,Math.min(ce,re<5.85?y(re):5.2),-6.47,0,0,-1])}S.strip(r,q,ne);for(let Z of[4.35,5.5]){let re=X.findIndex(xe=>xe.x>Z),ce=X[re],le=(xe,_e,N)=>F({x:ce.x+xe*ce.ny,y:ce.y-xe*ce.nx,nx:ce.nx,ny:ce.ny},_e,N);S.strap(u,[[-.27,.566],[.27,.566]],!1,le,.15,.03),S.strap(d,[[-.21,.566],[.21,.566]],!1,le,.045,.042)}}function R(){let{half:ne,spring:Z,radius:re,turn:ce,apex:le}=p,xe=ne-re+re*Math.cos(ce),_e=Z+re*Math.sin(ce),N=-(xe*xe+(le-_e)**2)/(2*((le-_e)*Math.sin(ce)-xe*Math.cos(ce))),A=xe-N*Math.cos(ce),V=_e-N*Math.sin(ce),J=(pe,ue,Ee)=>{let Ne=(Math.abs(pe)-A)/N,Fe=Math.sqrt(1-Ne*Ne);return F({x:pe,y:V+N*Fe,nx:Math.sign(pe)*Ne,ny:Fe},ue+.566,Ee)},oe=[0,-.81,.58],W=pe=>Math.abs(pe)<2.94?.5:.5*(3.48-Math.abs(pe))/(3.48-2.94),he=[-3.48,-2.94,-2.2,-1.47,-.73,0,.73,1.47,2.2,2.94,3.48];for(let pe=1;pe<he.length;pe++){let ue=he[pe-1],Ee=he[pe];C.face(l,J(ue,-W(ue),.012),J(Ee,-W(Ee),.012),J(Ee,W(Ee),.012),J(ue,W(ue),.012),oe)}let ae=(pe,ue,Ee)=>J(pe,ue,Ee+.012),me=[[-2.94,-.5],[0,-.5],[2.94,-.5],[3.48,0],[2.94,.5],[0,.5],[-2.94,.5],[-3.48,0]];C.strap(h,me,!0,ae,.05,.062),C.strap(u,me.map(([pe,ue])=>[pe*.985,ue*.885]),!0,ae,.016,.022),C.weave(h,Xo(Lf(7,.84,1.12)),(pe,ue,Ee)=>ae(pe,1.05*ue,Ee),.042,.036,.016);for(let pe of[-1,1])C.strap(u,[[pe*2.955,-.445],[pe*2.955,.445]],!1,ae,.03,.058);for(let pe=-3;pe<=3;pe++){let ue=Xn(8,pe?.062:.078,pe*.84,0,Math.PI/8);C.strap(pe?u:h,ue,!0,ae,.022,.03),C.face(pe?f:g,...[1,3,5,7].map(Ee=>ae(...ue[Ee],.012)),oe)}for(let pe of[-1,1])C.strap(h,Xn(4,.1,pe*3.16,0),!0,ae,.024,.03)}function P(){C.box(a,-7.5,7.5,0,.284,-8.1,-7.57,"bk"),C.box(c,-7.5,7.5,.262,.312,-8.12,-7.545,"k"),C.box(h,-7.5,7.5,.292,.311,-7.545,-7.522,"k");for(let B=-6;B<=6;B++){let X=B*1.18;C.box(o,X-.55,X+.55,.055,.235,-7.57,-7.525,"kb"),C.box(u,X-.16,X+.16,.1,.18,-7.525,-7.5,"k"),C.box(d,X-.132,X+.132,.122,.158,-7.5,-7.485,"k")}for(let[B,X,q,ne]of[[.99,.038,h,20],[.923,.016,u,8],[.48,.017,c,8]])C.rod(q,[-7.78,B,-7.35],[7.78,B,-7.35],X,ne);for(let B=-5;B<=5;B++){let X=B*1.516;C.rod(o,[X,0,-7.35],[X,.982,-7.35],.032,8);for(let[q,ne,Z,re]of[[0,.035,.11,a],[.035,.1,.066,c],[.14,.026,.07,h],[.87,.1,.046,u]])C.rod(re,[X,q,-7.35],[X,q+ne,-7.35],Z,10,q<.87);C.rod(u,[X-.058,.99,-7.35],[X+.058,.99,-7.35],.048,14);for(let q of[-1,1])C.rod(h,[X+q*.046,.99,-7.35],[X+q*.067,.99,-7.35],.052,16,!0)}}function D(B,X,q){let ne=({y:Z,x:re})=>{let ce=Math.exp(-(((Z-4.3)/1.25)**2)),le=Math.max(0,1-Z/.9);return[.86+.75*ce*(re>4?1:0)+.1*le,1+.28*le*le-.2*Math.max(0,1-re/7)]};if(B.sweep(v,X,[[.055,0],[.055,.042,r,.5],[.012,.056,u],[0,.07,h],[0,.088,h],[.012,.1,u],[.012,.2,o],[.045,.252,c],[.05,.262,h],[.07,.262,h],[.08,.25,r,.5],[.1,.25,r,.5],[.108,.268,u],[.36,.268,o],[.372,.25,r,.5],[.392,.25,h],[.402,.232,r,.5],[.72,.2,a,.7]],{scale:ne}),B.box(u,7.735,7.8,.92,2.2,X-.058,X+.058,"r"),B.box(d,7.726,7.74,1,2.12,X-.017,X+.017,"r"),B.box(c,7.7,8.05,0,.13,X-.4,X+.4,"br"),B.box(h,7.712,8.05,.13,.152,X-.385,X+.385,"br"),!!q)for(let Z=1;Z<v.length;Z++){let re=v[Z-1],ce=v[Z],le=Math.hypot(ce.x-re.x,ce.y-re.y),xe=Math.max(1,Math.round(le/.42));for(let _e=0;_e<xe;_e++){let N=(_e+.16)/xe,A=(_e+.84)/xe;if(re.y+(ce.y-re.y)*N<.3)continue;let[V,J]=ne(re),[oe,W]=ne(ce);for(let he of[-1,1]){let ae=(pe,ue)=>{let Ee=V+(oe-V)*pe,Ne=J+(W-J)*pe,Fe=re.nx+(ce.nx-re.nx)*pe,Ae=re.ny+(ce.ny-re.ny)*pe;return[re.x+(ce.x-re.x)*pe+ue*Ee*Fe,re.y+(ce.y-re.y)*pe+ue*Ee*Ae,X+he*(.268*Ne+.006)]},me=.1/le;B.face(x,ae(N,.17),ae(A,.17),ae(A+me,.235),ae(N+me,.235),[0,0,he])}}}}let U=[[0,0],[.02,.3],[.09,.58],[.24,.82],[.5,1]];function I(B,X,q,ne){let Z=(q-X)/ne,re=.28,ce=.27,le=m(2.6,3021586);for(let xe=0;xe<3;xe++){let _e=7.98-xe*ce,N=_e-ce,A=3.2+xe*re,V=A+re,J=W=>_e-ce*(1-Math.sqrt(Math.max(0,1-W*W))),oe=xe%2?ne+1:ne;for(let W=0;W<oe;W++){let he=X+(W-xe%2/2)*Z;for(let ae of[0,1]){let me=pe=>Math.min(q,Math.max(X,he+(ae?1-pe:pe)*Z));if(!(Math.abs(me(0)-me(.5))<1e-6)){for(let pe=1;pe<U.length;pe++){let[ue,Ee]=U[pe-1],[Ne,Fe]=U[pe],Ae=A+Ee*re*.93,Xe=A+Fe*re*.93;B.face(le,[N,Ae,me(ue)],[N,Xe,me(Ne)],[J(Fe),Xe,me(.5)],[J(Ee),Ae,me(.5)],[-1,.2,0],[1,1,.5,.5],[.06,.06,(1-Fe)**2,(1-Ee)**2]),B.face(o,[N,Ae,me(ue)],[N,Xe,me(Ne)],[N,V,me(Ne)],[N,V,me(ue)],[-1,0,0],[.7,.7,1,1]);let K=we=>we-.055*(1-we);ue&&B.face(u,[N-.004,Ae,me(ue)],[N-.004,Xe,me(Ne)],[N-.004,Xe+.016,me(K(Ne))],[N-.004,Ae+.008,me(K(ue))],[-1,0,0])}B.face(le,[N,A,me(0)],[_e,A,me(.5)],[_e,A,me(0)],[_e,A,me(0)],[0,-1,0],.8,[.1,.5,.3,.3]),!ae&&me(0)>X&&B.box(h,N-.012,N+.016,A-.02,A+.03,me(0)-.012,me(0)+.012,"r")}}}}}function L(B,X,q,ne,Z){I(B,X,q,ne),B.box(o,7.1,8.42,4.04,4.16,X,q,"r"),B.box(h,7.088,7.1,4.16-.034,4.16-.012,X,q,"r"),B.box(u,7.088,7.1,4.052,4.064,X,q,"r");let ce=Math.max(2,Math.round((q-X)/.82));for(let A=0;A<=ce;A++){let V=X+.05+(q-X-.1)*A/ce;B.rod(c,[7.16,4.16,V],[7.16,4.16+.92,V],.015,6),B.box(u,7.125,7.195,4.16,4.16+.04,V-.035,V+.035,"b"),A&&A%2&&B.box(d,7.078,7.09,4.082,4.108,V-.12,V+.12,"r")}for(let[A,V,J]of[[.92,.024,h],[.62,.011,u],[.32,.011,u]])B.rod(J,[7.16,4.16+A,X+.03],[7.16,4.16+A,q-.03],V,6);B.face(a,[8.34,4.16,X],[8.34,4.16,q],[8.34,6.4,q],[8.34,6.4,X],[-1,0,0]);let le=Math.max(2,Math.round((q-X)/.8));for(let A=1;A<le;A++){let V=X+(q-X)*A/le;Math.abs(V-Z)>.55&&B.box(o,8.28,8.34,4.16,6.2,V-.03,V+.03,"rb")}let xe=Jh(.36,1.72),_e=m(1),N=A=>.06+.78*(A/1.72)**2;for(let A of[-1,1])for(let V=1;V<xe.length;V++){let J=xe[V-1],oe=xe[V],W=(he,ae,me)=>[ae,4.16+he.y+me*(he.x?he.ny:1),Z+A*(he.x+(he.x?me*he.nx:0))];for(let[he,ae]of V===xe.length-1?[[0,.33],[.33,.66],[.66,1]]:[[0,1]]){let me={...J,y:oe.y+(J.y-oe.y)*ae},pe={...oe,y:oe.y+(J.y-oe.y)*he};B.face(_e,W(me,8.33,0),W(pe,8.33,0),[8.33,4.16+pe.y,Z],[8.33,4.16+me.y,Z],[-1,0,0],.5,[N(me.y),N(pe.y),N(pe.y)*1.25,N(me.y)*1.25])}B.face(u,W(J,8.3,0),W(oe,8.3,0),W(oe,8.3,.06),W(J,8.3,.06),[-1,0,0])}for(let A of[Z-.18,Z,Z+.18])B.box(a,8.29,8.33,4.16,4.16+1.66,A-.01,A+.01,"rb");B.box(a,8.29,8.33,4.16+.82,4.16+.85,Z-.36,Z+.36,"r"),B.face(r,[5.95,5.36,X],[5.95,5.36,q],[8.42,6.34,q],[8.42,6.34,X],[0,-1,0],.35)}function z(){S.box(r,7.99,8.42,3.2,6.4,-3.99,-3.45,"rl"),S.face(r,[8.42,3.2,-7.42],[8.42,3.2,-3.4],[8.42,6.42,-3.4],[8.42,6.42,-7.42],[-1,0,0],.5),S.face(a,[7.47,3.2,-7.36],[8.42,3.2,-7.36],[8.42,6.42,-7.36],[7.47,6.42,-7.36],[0,0,1],.7),S.face(r,[0,6.42,-7.4],[8.42,6.42,-7.4],[8.42,6.42,-3.4],[0,6.42,-3.4],[0,-1,0],.5),M.face(r,[0,6.42,-3.5],[8.42,6.42,-3.5],[8.42,6.42,3.84],[0,6.42,3.84],[0,-1,0],.5),M.face(r,[8.42,0,-3.99],[8.42,0,3.84],[8.42,6.42,3.84],[8.42,6.42,-3.99],[-1,0,0],.5),M.face(r,[7.98,3.2,1.45],[8.42,3.2,1.45],[8.42,3.2,3.84],[7.98,3.2,3.84],[0,-1,0],.5);for(let q of[1.46,1.98])M.box(a,7.95,8.42,0,6.4,q-.012,q+.012,"rtb");let B=[],X=[];for(let q of E){let[ne,Z]=F(q,b.width,0);B.push([ne,Z,-6.52,0,0,1]),X.push([ne+(8.42-ne)*q.nx,Z+(6.42-Z)*q.ny,-6.52,0,0,1])}S.strip(r,B.slice(0,26),X.slice(0,26),.5)}function k(B,X,q,ne,Z){for(let[le,xe]of ne)for(let _e=0;_e<Z;_e++){let N=X+(q-X)*_e/Z,A=X+(q-X)*(_e+1)/Z,V=(W,he,ae=0)=>[W,y(W)+ae,he],J=(W,he)=>[V(le+W,N+W,he),V(xe-W,N+W,he),V(xe-W,A-W,he),V(le+W,A-W,he)],oe=[[J(0,0),J(.1,0),o,1],[J(.1,0),J(.114,.004),h,.8],[J(.114,.004),J(.15,.06),a,.8],[J(.15,.06),J(.24,.06),o,.7],[J(.24,.06),J(.27,.11),a,.5]];for(let[W,he,ae,me]of oe)for(let pe=0;pe<4;pe++)B.face(ae,W[pe],W[(pe+1)%4],he[(pe+1)%4],he[pe],[0,-1,0],me);B.face(a,...J(.27,.11),[0,-1,0],.8)}let re=y(5.85);B.box(o,5.74,5.98,re-.2,re+.12,X,q,"tfk"),B.box(h,5.728,5.74,re-.17,re-.15,X,q,"rfk"),B.box(u,5.76,5.96,re-.214,re-.2,X,q,"tfk");let ce=Math.round((q-X)/.95);for(let le=0;le<ce;le++){let xe=X+(q-X)*(le+.5)/ce;B.box(d,5.835,5.885,re-.222,re-.213,xe-.11,xe+.11,"t")}}function H(B,X,q,ne,Z,re,ce=a){let le=new Lt([[q,0],[ne,0],[ne,Z],[q,Z]].map(A=>new ye(...A)));for(let A of re)le.holes.push(new Gn(A.map(V=>new ye(...V))));let xe=new ns(le),_e=xe.attributes.position,N=xe.index;for(let A=0;A<N.count;A+=3){let[V,J,oe]=[0,1,2].map(W=>{let he=N.getX(A+W);return[X,_e.getY(he),_e.getX(he)]});B.face(ce,V,J,oe,oe,[-1,0,0])}xe.dispose()}function j(B,X,q,ne,Z=.12){let re=Jh(q,ne-Z),ce=re.map(A=>[X+A.x,Z+A.y]).concat(re.slice(1).reverse().map(A=>[X-A.x,Z+A.y]));for(let A of[-1,1])for(let V=1;V<re.length;V++){let J=re[V-1],oe=re[V],W=(he,ae,me=0)=>[ae,Z+he.y+me*(he.x?he.ny:1),X+A*(he.x+(he.x?me*he.nx:0))];B.face(o,W(J,7.98),W(oe,7.98),W(oe,8.32),W(J,8.32),[-1,-Q(J),-A*Q(J)],[1,1,.4,.4]),B.face(h,W(J,7.972),W(oe,7.972),W(oe,7.972,.022),W(J,7.972,.022),[-1,0,0]),B.face(u,W(J,7.975,.05),W(oe,7.975,.05),W(oe,7.975,.062),W(J,7.975,.062),[-1,0,0])}let le=[0,.12,.3,.6,1.05,1.7,ne-Z],xe=m(4.6,2758411),_e=A=>1.5*Math.exp(-2.1*A);for(let A=1;A<le.length;A++)for(let V of[-1,1]){let J=le[A-1],oe=le[A];B.face(xe,[8.32,Z+J,X],[8.32,Z+J,X+V*q],[8.32,Z+oe,X+V*q],[8.32,Z+oe,X],[-1,0,0],[.7,.3,.3,.7],[_e(J),.35*_e(J),.35*_e(oe),_e(oe)])}B.box(h,8.306,8.32,Z+.3,1.84,X-.008,X+.008,"r");let N=(A,V,J)=>[8.318-J,2.02+V,X+A];B.strap(h,Xn(8,.13,0,0,Math.PI/8),!0,N,.018,.02);for(let A of[0,Math.PI/4])B.strap(u,Xn(4,.118,0,0,A),!0,N,.014,.014+.004*A);return B.box(u,7.965,8.3,Z,Z+.045,X-q,X+q,"rb"),B.box(d,7.95,7.972,Z+.155,Z+.195,X-q*.74,X+q*.74,"r"),B.box(a,7.955,8.02,Z+.045,Z+.14,X-q,X+q,"rb"),ce}let Q=B=>B.ny>.02?B.ny:.02;function Y(){let ne=Array.from({length:48},(N,A)=>{let V=A*Math.PI/24;return[-5.73+1.52*Math.cos(V),1.52+1.515*Math.sin(V)]});H(S,7.98,-7.44,-3.98,3.2,[ne]),S.turned([{x:7.98,r:1.7},{x:7.95,r:1.69,m:u},{x:7.95,r:1.665,m:h},{x:7.965,r:1.655,m:r,shade:.5},{x:7.965,r:1.635,m:r,shade:.5},{x:7.87,r:1.625,m:u},{x:7.845,r:1.6,m:h},{x:7.845,r:1.575,m:h},{x:7.862,r:1.56,m:r,shade:.5},{x:7.862,r:1.47,m:l},{x:7.845,r:1.455,m:h},{x:7.85,r:1.43,m:h},{x:7.9,r:1.415,m:u},{x:7.965,r:1.415,m:r,shade:.4},{x:7.965,r:1.32,m:r,shade:.3}],1.52,-5.73,56);for(let N=0;N<16;N++){let A=(N+.5)*Math.PI/8,V=1.52+1.515*Math.sin(A),J=-5.73+1.515*Math.cos(A);V<.03||S.rod(h,[7.862,V,J],[7.846,V,J],.021,6,!0)}let Z=12,re=7,ce=4,le=m(1.1,8014370);for(let N=0;N<Z;N++){let A=(W,he)=>{let ae=(N+W*1.02)*2*Math.PI/Z+.95*he,me=1.41-.27*he**.8-.075*W;return[7.95+1.15*he,1.52+me*Math.sin(ae),-5.73+me*Math.cos(ae),ae]},V=(W,he)=>{let ae=A(W,he),me=A(W+.02,he),pe=A(W,he+.02),ue=[me[0]-ae[0],me[1]-ae[1],me[2]-ae[2]],Ee=[pe[0]-ae[0],pe[1]-ae[1],pe[2]-ae[2]],Ne=[ue[1]*Ee[2]-ue[2]*Ee[1],ue[2]*Ee[0]-ue[0]*Ee[2],ue[0]*Ee[1]-ue[1]*Ee[0]],Ae=(Ne[1]*Math.sin(ae[3])+Ne[2]*Math.cos(ae[3])>0?-1:1)/Math.hypot(...Ne);return[ae[0],ae[1],ae[2],Ne[0]*Ae,Ne[1]*Ae,Ne[2]*Ae]};for(let W=0;W<ce;W++){let he=W/ce,ae=(W+1)/ce,me=[],pe=[];for(let ue=0;ue<=re;ue++)me.push(V(he,ue/re)),pe.push(V(ae,ue/re));S.strip(W===ce-1?h:u,me,pe,.45+.5*he,.45+.5*ae)}let J=[],oe=[];for(let W=0;W<=re;W++){let he=W/re,ae=A(1,he),me=ae[3],pe=[0,Math.cos(me),-Math.sin(me)];J.push([ae[0],ae[1],ae[2],...pe]);let ue=1.41-.27*he**.8+.004;oe.push([ae[0],1.52+ue*Math.sin(me),-5.73+ue*Math.cos(me),...pe])}S.strip(le,J,oe,.9)}let xe=N=>-.82*rt.smoothstep(N,8.6,14.6),_e=[{x:9.1,r:1.14,z:xe(9.1)}];for(let N=0;N<7;N++){let A=9.28+N*.86,V=.92**N,J=.8**N,oe=(W,he,ae,me=1)=>_e.push({x:A+W,r:he,m:ae,z:xe(A+W),shade:me});oe(0,1.15,a,.5*V),oe(.02,1.04,u,V),oe(.03,1.02,h,V),oe(.16,1.02,u,.7*V),oe(.18,1.06,r,.4),oe(.185,1.1,m(3.2*J),1),oe(.2,1.15,r,.5),_e.push({x:A+.56,r:1.15,m:m(4.4*J,3350543),z:xe(A+.56),shade:.4*V,lit:[1,.1]})}_e.push({x:15.3,r:1.1,m:r,z:xe(15.3),shade:.3},{x:15.3,r:.62,m:a,z:xe(15.3),shade:.5},{x:15.3,r:.57,m:f,z:xe(15.3)},{x:15.3,r:.01,m:r,z:xe(15.3),shade:.5}),S.turned(_e,1.52,-5.73,40);for(let N=0;N<8;N++){let A=9+N*.78,V=A+.78,J=-5.73+xe(A),oe=-5.73+xe(V),W=.78;S.face(a,[A,W,J-.86],[V,W,oe-.86],[V,W,oe+.86],[A,W,J+.86],[0,1,0],.9-.08*N);for(let he of[-1,1])S.face(m(1.5*.82**N),[A,W+.004,J+he*.62],[V,W+.004,oe+he*.62],[V,W+.004,oe+he*.65],[A,W+.004,J+he*.65],[0,1,0])}S.face(u,[9,.6,-5.73-.86],[9,.78,-5.73-.86],[9,.78,-5.73+.86],[9,.6,-5.73+.86],[-1,0,0])}function ee(){let B=[-2.96,.96].map(X=>j(M,X,.33,2.72));H(M,7.98,-3.46,1.46,3.2,B);for(let X of[-3.42,-2.5,.5,1.42])M.box(o,7.94,7.98,0,3.2,X-.03,X+.03,"rb")}function $(){M.face(r,[8.4,0,1.98],[8.4,0,3.66],[8.4,3.2,3.66],[8.4,3.2,1.98],[-1,0,0]),M.face(a,[7.98,0,3.66],[8.4,0,3.66],[8.4,3.2,3.66],[7.98,3.2,3.66],[0,0,-1],[1,.4,.4,1]),M.box(o,7.93,8.4,0,.3,1.98,3.66,"rb"),M.box(h,7.922,7.93,.262,.278,1.98,3.66,"r"),[[2.2,.07,c],[2.4,.05,u],[2.55,.05,u],[3.38,.085,c]].forEach(([q,ne,Z])=>{M.rod(Z,[8.2,.3,q],[8.2,3.2,q],ne,10);for(let re of[.5,1.5,2.5])M.rod(h,[8.2,re,q],[8.2,re+.035,q],ne+.014,10,!0)});for(let q=0;q<13;q++){let ne=.62+q*.17;M.face(a,[8.1,ne,2.72],[8.1,ne,3.2],[8.3,ne+.13,3.2],[8.3,ne+.13,2.72],[-1,1,0],[.9,.9,.15,.15])}for(let q of[2.7,3.22])M.box(c,8.06,8.32,.5,2.86,q-.02,q+.02,"rb");M.box(u,7.915,7.93,.1,.2,2.5,3.14,"r"),M.box(d,7.905,7.916,.13,.17,2.58,3.06,"r")}function te(){M.box(a,4.5,8.4,0,5.52,3.835,4.165,"bt"),M.box(a,0,8.4,5.5,6.34,3.835,4.165,"tl");let B=[];for(let le=0;le<=10;le++){let xe=Math.PI/2*(1-le/10);B.push({x:3.94+.584*Math.cos(xe),y:4.94+.584*Math.sin(xe),nx:Math.cos(xe),ny:Math.sin(xe)})}for(let le=1;le<=B.length-1;le++){let xe=B[le-1],_e=B[le];for(let N of[-1,1])M.face(a,[xe.x,xe.y,4+N*.165],[_e.x,_e.y,4+N*.165],[4.6,5.6,4+N*.165],[4.6,5.6,4+N*.165],[0,0,N])}let X=[{x:0,y:5.524,nx:0,ny:1},...B,{x:4.524,y:0,nx:1,ny:0}];M.sweep(X,4,[[.03,0],[.03,.05,r],[.01,.066,u],[.01,.08,f],[0,.096,h],[.004,.18,o],[.03,.232,c],[.034,.244,h],[.052,.244,h],[.066,.23,r],[.09,.23,r],[.1,.246,u],[.27,.246,o],[.29,.22,h],[.3,.16,r]]);let q=3.72,ne=Jh(1.02,4.25),Z=6.42;M.face(o,[4.8,0,3.835],[4.8,5.5,3.835],[8,5.5,3.835],[8,0,3.835],[0,0,-1],.8);for(let le of[-1,1])for(let xe=1;xe<ne.length;xe++){let _e=ne[xe-1],N=ne[xe],A=(V,J,oe)=>[Z+le*(V.x+(V.x?J*V.nx:0)),.16+V.y+J*(V.x?V.ny:1),oe];M.face(a,A(_e,0,3.83),A(N,0,3.83),A(N,.09,q),A(_e,.09,q),[0,0,-1],[.5,.5,1,1]),M.face(h,A(_e,.09,q),A(N,.09,q),A(N,.112,q),A(_e,.112,q),[0,0,-1]),M.face(o,A(_e,.112,q),A(N,.112,q),A(N,.22,q+.03),A(_e,.22,q+.03),[0,0,-1]),M.face(a,A(_e,0,3.832),A(N,0,3.832),[Z,.16+N.y,3.832],[Z,.16+_e.y,3.832],[0,0,-1],[.5,.5,1,1])}let re=(le,xe,_e)=>[Z+le,2.55+xe,3.83-_e],ce=[[-.62,-1.9],[.62,-1.9],[.62,.62],[0,1.18],[-.62,.62]];M.strap(h,ce,!0,re,.02,.02),M.strap(u,ce.map(([le,xe])=>[le*.9,xe*.96]),!0,re,.012,.012),M.weave(h,Xo(Wo([{points:Xn(8,.5),reach:3}],1.12)),re,.03,.026,.01),M.strap(u,Xn(8,.56),!0,re,.02,.02),M.box(u,Z-.045,Z+.045,.95,1.85,3.8,3.832,"f"),M.box(d,Z-.014,Z+.014,1.02,1.78,3.788,3.8,"f"),M.box(o,4.85,8,0,.16,3.66,3.835,"fb"),M.box(h,4.85,8,.16,.176,3.67,3.835,"fb");for(let le=0;le<=4;le++){let xe=le*.87-.305,_e=le*.87+.305;M.box(r,Math.max(0,xe-.05),_e+.05,5.93,6.05,3.78,3.835,"f"),M.box(le?g:d,Math.max(0,xe),_e,5.974,6.008,3.765,3.78,"f")}}function ge(){let Z=[0,-1,0],re=(W,he,ae)=>[W,6.24-ae,-1+he],ce=(W,he)=>[W*Math.cos(he*2*Math.PI/64),W*Math.sin(he*2*Math.PI/64)],le=new Lt([[-2.3,-2.46],[2.3,-2.46],[2.3,2.46],[-2.3,2.46]].map(W=>new ye(...W)));le.holes.push(new Gn(Array.from({length:64},(W,he)=>new ye(...ce(2.24,he)))));let xe=new ns(le),_e=xe.attributes.position;for(let W=0;W<xe.index.count;W+=3){let[he,ae,me]=[0,1,2].map(pe=>{let ue=xe.index.getX(W+pe);return[_e.getX(ue),6.05,-1+_e.getY(ue)]});w.face(a,he,ae,me,me,Z)}xe.dispose();let N=W=>{for(let he=1;he<W.length;he++){let[ae,me]=W[he-1],[pe,ue,Ee,Ne]=W[he],Fe=pe-ae,Ae=ue-me,Xe=Math.hypot(Fe,Ae),K=[],we=[];for(let Ce=0;Ce<=64;Ce++){let[Oe,Se]=ce(1,Ce),Me=[Oe*Ae/-Xe,Fe/Xe,Se*Ae/-Xe];K.push([ae*Oe,me,-1+ae*Se,...Me]),we.push([pe*Oe,ue,-1+pe*Se,...Me])}w.strip(Ee,K,we,Ne??1)}};N([[2.3,6.05],[2.29,5.98,u],[2.25,5.96,h],[2.21,5.98,h],[2.19,6.03,r,.5],[2.17,6.03,f],[2.15,6,h],[2.12,6,h],[2.1,6.05,u],[2.1,6.24,a,.6],[1.2,6.24,l,.6],[.5,6.24,l,1]]);let A=Xn(16,2.09/Math.cos(Math.PI/16));w.weave(h,Xo(Wo([{points:A,reach:5}],1.1)),re,.062,.06,.024);let V=Xn(16,1,0,0,Math.PI/16);w.weave(u,Xo(Wo([{points:V,reach:4}],1)),re,.036,.04,.014);let J=m(1.6,5911826);for(let W=0;W<16;W++){let he=W*Math.PI/8,ae=1.8*Math.cos(he),me=1.8*Math.sin(he),pe=Xn(8,.074,ae,me,he);w.strap(u,pe,!0,re,.02,.034),w.face(J,...[1,3,5,7].map(ue=>re(...pe[ue],.012)),Z)}N([[.52,6.24],[.5,6.24-.07,u],[.46,6.24-.1,h],[.43,6.24-.09,h],[.4,6.24-.02,r,.5],[.33,6.24-.02,r,.5],[.31,6.24-.16,u],[.27,6.24-.19,h],[.24,6.24-.18,h]]);let oe=[];for(let W of[.24,.13,.001])oe.push(Array.from({length:25},(he,ae)=>{let me=ae*Math.PI/12;return[W*Math.cos(me),6.24-.18+.05*(W/.24)**2,-1+W*Math.sin(me),0,-1,0]}));w.strip(m(3),oe[0],oe[1],1,1,.2,.6),w.strip(m(3),oe[1],oe[2],1,1,.6,1)}T(),R(),P(),D(S,-3.72,!0),Y(),L(S,-7.3,-3.99,10,-5.45),k(S,-6.45,-3.99,[[0,1.95],[1.95,3.9],[3.9,5.85]],2),D(M,1.72,!1),ee(),L(M,-3.45,1.45,15,-1),k(M,-3.45,1.45,[[2.3,4.05],[4.05,5.85]],4),L(M,1.99,3.7,5,2.86),k(M,1.99,3.84,[[0,1.95],[1.95,3.9],[3.9,5.85]],1),$(),te(),ge(),z();for(let[B,X,q]of[["window",C],["bow",S,!0],["stern",M,!0],["rosette",w]]){let ne=X.finish();for(let Z of q?[1,-1]:[1]){let re=new De(ne,n);re.name="Gallery \u2022 "+B,re.scale.x=Z,re.receiveShadow=!0,e.add(re)}}i.add(e);let ve=new Le(.05,.1,.24),be=new Le(.2,.25,.42),Re=new Le(1.15,.62,.26),Ve=new Le(.34,.17,.06);return e.update=(B,{dawn:X,alert:q,homing:ne=0})=>{let Z=Math.max(0,2*X-1);t.service.value=1-.86*q-.15*Z,t.siren.value=q,t.homing.value=ne,t.daylight.value=.3+.8*Z,X<.5?t.skylight.value.lerpColors(ve,be,2*X):t.skylight.value.lerpColors(be,Re,Z),t.bounce.value.copy(Ve).multiplyScalar(Z)},e.update(0,{dawn:.5,alert:0}),e}var qo=new G;function qn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;qo.copy(e),qo[n]=0,qo.normalize();let l=.5*o/(o+a),h=1-qo.angleTo(i)/c;return Math.sign(qo[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Nn=class i extends Qe{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new G,l=new G,h=new G(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new G,m=.5/o;for(let p=0,E=0;p<u.length;p+=3,E+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[E+0]=qn(x,l,"z","y",r,n),d[E+1]=1-qn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[E+0]=1-qn(x,l,"z","y",r,n),d[E+1]=1-qn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[E+0]=1-qn(x,l,"x","z",r,e),d[E+1]=qn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[E+0]=1-qn(x,l,"x","z",r,e),d[E+1]=1-qn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[E+0]=1-qn(x,l,"x","y",r,e),d[E+1]=1-qn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[E+0]=qn(x,l,"x","y",r,e),d[E+1]=1-qn(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var hi=Math.PI,dl=G;function Uf(i){let t=new Uint8Array(262144),n=83,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=Array.from({length:64},()=>[s(),s()]);for(let a=0;a<256;a++){let c=i?0:31*s();for(let l=0;l<256;l++){let h=255-c-18*s();if(i){let f=1/0,d=1/0,g=l/32,x=a/32;for(let m=Math.floor(g)-1;m<=Math.floor(g)+1;m++)for(let p=Math.floor(x)-1;p<=Math.floor(x)+1;p++){let[E,_]=r[(m&7)+8*(p&7)],v=(g-m-E)**2+(x-p-_)**2;v<f?(d=f,f=v):v<d&&(d=v)}h-=Math.max(0,1-19*(d-f))*43}let u=4*(a*256+l);t[u]=t[u+1]=t[u+2]=h,t[u+3]=255}}let o=new Ht(t,256,256);return o.wrapS=o.wrapT=bt,o.generateMipmaps=!0,o.minFilter=Rt,o.magFilter=gt,o.anisotropy=4,o.needsUpdate=!0,o}function Ff(i,e,t,n){let s=[],r=[];i.forEach((a,c)=>{for(let l=0;l<=e;l++)if(s.push(...t(a,l/e)),l&&c){let h=c*(e+1)+l,u=h-e-2;n?r.push(u,h,u+1,u,h-1,h):r.push(u,u+1,h,u,h,h-1)}});let o=new Je;return o.setAttribute("position",new Ie(s,3)),o.setIndex(r),o.computeVertexNormals(),o}function Nf(i){let e=new Map,t=Uf(!1),n=Uf(!0),s=(I,L,z,k=t)=>new We({color:I,metalness:L,roughness:z,map:k,roughnessMap:k}),r=(I,L)=>new We({color:I,emissive:I,emissiveIntensity:L}),o=s(15325374,.26,.34,n),a=s(862546,.46,.27,n),c=s(1055013,.37,.49),l=s(3358805,.58,.38),h=s(10132386,.65,.31),u=s(15245646,.64,.27),f=s(9654567,.61,.35),d=s(658965,.06,.81,null),g=s(464424,.55,.1,null),x=r(5430527,3.8),m=r(16749359,3.3),p=r(16763514,4.8),E=r(16737074,1);function _(I,L,z=0,k=0,H=0,j){let Q=L.index?L.toNonIndexed():L;if(j&&Q.applyMatrix4(new it().makeRotationFromEuler(new En(...j))),Q.translate(z,k,H),!I.map)Q.deleteAttribute("uv");else if(I.map===n||I.map===t){let Y=Q.attributes.position,ee=new Float32Array(2*Y.count);for(let $=0;$<Y.count;$++)ee[2*$]=Y.getX($)+.73*Y.getZ($),ee[2*$+1]=Y.getY($)+.53*Y.getZ($);Q.setAttribute("uv",new et(ee,2))}e.has(I)||e.set(I,[]),e.get(I).push(Q)}function v(){for(let[I,L]of e){let z=new De(xt(L),I);z.name="Hangar",i.add(z);for(let k of L)k.dispose()}e.clear()}function y(I,L,z,k,H,j,Q,Y=0,ee){_(I,Y?new Nn(H,j,Q,1,Y):new Qe(H,j,Q),L,z,k,ee)}function b(I,L,z,k,H,j,Q="y",Y=H){let ee=H<.035?8:H<.1?14:28;_(I,new pt(Y,H,j,ee),L,z,k,Q==="x"?[0,0,-hi/2]:Q==="z"?[hi/2,0,0]:null)}function F(I,L,z,k=16){let H=new Sn(L.map(j=>new dl(...j)));_(I,new Un(H,k,z,8))}function C(I,L,z,k){let H=new dl(...L),j=new dl(...z),Q=H.clone().lerp(j,.5),Y=new pt(k,k,H.distanceTo(j),8);Y.applyQuaternion(new Ln().setFromUnitVectors(new dl(0,1,0),j.sub(H).normalize())),_(I,Y,Q.x,Q.y,Q.z)}function S(I,L,z,k,H,j){let Q=new Lt(L.map(([Y,ee])=>new ye(Y,ee)));_(I,new pn(Q,{depth:z,bevelSize:k,bevelThickness:k,bevelSegments:1}),...H,j)}function M(I,L,z,k,H,j){let Q=document.createElement("canvas");Q.width=1024,Q.height=160;let Y=Q.getContext("2d");if(!Y)return;Y.fillStyle="#0a1a30",Y.fillRect(0,0,1024,160),Y.strokeStyle="#dca562",Y.lineWidth=5,Y.strokeRect(10,10,1004,140),Y.font="600 92px sans-serif",Y.textAlign="center",Y.fillStyle="#ffe4b5",Y.fillText(I,512,114,904);let ee=new fn(Q);ee.colorSpace=Mt,ee.anisotropy=4,_(new ut({map:ee}),new Et(H,j),L,z,k,[0,hi,0])}let w=document.createElement("canvas");w.width=w.height=128;let T=w.getContext("2d");if(T){let I=T.createRadialGradient(64,64,0,64,64,64);I.addColorStop(0,"#000000ea"),I.addColorStop(.55,"#00000095"),I.addColorStop(1,"#00000000"),T.fillStyle=I,T.fillRect(0,0,128,128);let L=new ut({map:new fn(w),transparent:!0,depthWrite:!1});for(let[z,k,H,j]of[[0,10,4,7.6],[0,10.6,11,3.8],[4.6,6.5,2.3,1.9],[-6,6.6,2.4,2],[0,7.76,1,.86],[-1.85,10.5,1,.9],[1.85,10.5,1,.9]])_(L,new Et(H,j),z,.016,k,[-hi/2,0,0])}let R=[[6.61,1.23,0,0,0,.35],[6.79,1.34,.21,.091,0,.34],[7.03,1.42,.46,.225,0,.36],[7.21,1.49,.59,.333,.59,.7],[7.52,1.61,.78,.531,.91,1.01],[7.96,1.74,.964,.769,1.136,1.24],[8.32,1.81,1.05,.895,1.211,1.32],[8.65,1.83,1.116,.967,1.225,1.37],[8.91,1.84,1.166,.986,1.19,1.36],[9.08,1.84,1.185,.991,1.06,1.29],[9.22,1.84,1.196,.99,.711,1.119],[9.35,1.84,1.2,.985,0,.84],[9.6,1.84,1.2,.94,0,.605],[10.21,1.84,1.2,.88,0,.51],[11.14,1.84,1.2,.762,0,.622],[11.56,1.85,1.115,.686,0,.793],[11.94,1.86,.975,.602,0,1.12],[12.36,1.88,.743,.486,0,1.364],[12.75,1.93,.492,.345,0,1.43],[13.06,2,.25,.184,0,1.46],[13.26,2.08,0,0,0,1.47]],P=[[.78,1.83,8.69,12.21,.31],[1.13,1.9,8.73,12.2,.25],[1.48,1.967,8.975,12.19,.206],[1.94,1.992,9.214,12.179,.17],[2.51,2.005,9.49,12.16,.142],[3.02,2.02,9.7,12.096,.121],[3.47,2.055,9.866,12.058,.102],[3.87,2.119,10.02,11.978,.084],[4.2,2.215,10.18,11.86,.067],[4.49,2.33,10.34,11.72,.053],[4.71,2.465,10.53,11.57,.043],[4.875,2.61,10.75,11.41,.03],[4.958,2.73,10.94,11.29,.021],[4.992,2.817,11.18,11.18,0]],D=P.map(([I,L,z,k,H])=>[.94*I,L-.545,z+(k-z)*.235,k-.1*(k-z),H*.83]);for(let I of[-1,1]){[[g,16],[u,1],[a,9],[u,1],[o,12],[u,1],[o,15]].forEach(([z,k],H)=>{_(z,Ff(R,k,([j,Q,Y,ee,$,te],ge)=>{let ve=[0,$,$+.035,te,te+.034,1.65,1.695,hi],be=rt.lerp(ve[H],ve[H+1],ge);return[I*Y*Math.sin(be),Q+ee*Math.cos(be),j]},I>0))});for(let[z,k]of[[9.72,.928],[10.23,.877],[10.74,.812]]){let Y=function(ee,$,te,ge,ve,be,Re,Ve=0){y(ee,I*(j+$*Math.cos(Q)-te*Math.sin(Q)),2.296+te*Math.cos(Q)+$*Math.sin(Q),z+ge,ve,be,Re,Ve,[0,0,I*Q])},H=Math.asin(.456/k),j=1.2*Math.cos(H),Q=Math.atan(1.2*Math.tan(H)/k);Y(u,-.018,0,0,.105,.217,.475,.052),Y(g,.006,0,0,.086,.185,.438,.042),Y(m,.052,-.047,0,.009,.018,.194),Y(f,.054,0,-.11,.012,.173,.015)}for(let z of[P,D]){let k=[0,.35,2.83,3.49,5.9,2*hi];[u,o,u,a,u].forEach((H,j)=>{_(H,Ff(z,j===1||j===3?16:3,([Q,Y,ee,$,te],ge)=>{let ve=rt.lerp(k[j],k[j+1],ge);return[I*Q,Y+te*Math.sin(ve),(ee+$-($-ee)*Math.cos(ve))/2]},I<0))})}for(let[z,k,H,j,Q,Y,ee]of[[a,1.438,10.751,1.71,.437,2.406,.204],[u,1.44,9.57,1.62,.294,.235,.113],[c,1.44,9.496,1.559,.24,.126,.058],[l,1.44,9.44,1.41,.167,.09,.044],[x,1.44,9.389,1.263,.063,.052,.026],[u,1.44,11.94,1.493,.328,.229,.095],[c,1.44,12.047,1.406,.245,.144,.068],[x,1.44,12.119,1.14,.056,.036,.018]])y(z,2.03*I,k,H,j,Q,Y,ee);for(let z=0;z<5;z++)y(f,2.883*I,1.416,10.26+z*.174,.024,.199,.075,.011,[.25,0,0]);y(I>0?x:E,I*4.868,2.615,11.06,.04,.049,.215,.019)}for(let[I,L]of[[0,7.76],[-1.85,10.5],[1.85,10.5]]){b(h,I,.77,L,.066,.93),b(l,I,.84,L,.109,.42),b(u,I,.65,L,.115,.075),C(l,[I,.38,L],[I*.83,1.2,L+.55],.058);for(let z of[-1,1])b(d,I+z*.149,.255,L,.255,.15,"x"),b(h,I+z*.226,.255,L,.147,.024,"x"),b(l,I+z*.247,.255,L,.07,.03,"x"),y(u,I,.085,L+z*.29,.52,.15,.16,.03)}y(a,0,.098,7.29,.91,.18,.32,.046),y(m,0,.122,7.12,.54,.04,.02);for(let I of[-1,1])C(u,[I*.36,.11,7.32],[I*.31,.35,7.76],.057),b(l,I*.31,.28,7.76,.12,.113,"x");let U=4.6;y(l,U,.452,6.664,1.492,.216,.926,.067),y(f,U,.564,6.662,1.37,.071,.879,.026),y(c,U,.916,6.646,1.263,.762,.86,.12),y(o,U,.914,6.681,1.39,.718,.824,.125),y(a,U,.968,6.617,.817,.792,.898,.094),y(u,U,1.298,6.577,.813,.078,.86,.035),y(o,U,1.341,6.576,.817,.113,.871,.054),y(c,U,1.164,6.174,.793,.281,.177,.056),y(l,U,1.168,6.077,.279,.23,.041,.02),y(d,U,1.168,6.052,.24,.191,.021);for(let I=-2;I<=2;I++)y(f,U,1.168+I*.034,6.037,.236,.011,.018);y(u,U,.918,6.155,.626,.211,.072,.029),y(c,U,.918,6.111,.589,.178,.043,.02),M("TUG   /   02",U,1.342,6.137,.523,.083);for(let I of[-.068,0,.068])b(x,U+I,.921,6.083,.015,.029,"z");for(let[I,L,z,k]of[[f,1.403,.314,.052],[u,1.432,.289,.046],[l,1.477,.269,.081],[u,1.52,.23,.015],[c,1.53,.203,.016],[h,1.54,.167,.014],[u,1.557,.073,.036],[E,1.58,.05,.018]])b(I,U,L,6.51,z,k);for(let I=0;I<12;I++){let L=I*hi/6;b(f,U+.247*Math.cos(L),1.519,6.51+.247*Math.sin(L),.013,.012)}F(u,[[U-.35,1.313,6.972],[U-.34,1.507,6.972],[U-.25,1.546,6.972],[U+.25,1.546,6.972],[U+.34,1.507,6.972],[U+.35,1.313,6.972]],.025,24),y(l,U,1.394,6.915,.442,.149,.16,.052);for(let I of[-1,1]){let L=U+I*.552;for(let H of[6.352,6.928]){b(d,L,.189,H,.189,.157,"x");for(let j of[-1,1])b(c,L+j*.08,.189,H,.16,.019,"x"),b(u,L+j*.093,.189,H,.125,.012,"x"),b(l,L+j*.102,.189,H,.107,.012,"x");for(let j=0;j<16;j++){let Q=j*hi/8;y(l,L,.189+.188*Math.cos(Q),H+.188*Math.sin(Q),.147,.007,.011,0,[Q,0,0])}C(u,[L+I*.12,.192,H],[L+I*.12,.36,H+.06],.041),b(f,L+I*.13,.189,H,.061,.06,"x"),b(u,L+I*.165,.189,H,.039,.019,"x"),y(l,L,.451,H,.433,.222,.383,.051),b(u,L+I*.174,.576,H,.03,.031)}y(f,U+I*.695,.931,6.7,.04,.453,.611,.02),y(o,U+I*.713,.931,6.7,.034,.427,.582,.016),y(u,U+I*.731,.961,6.71,.026,.289,.422,.012),y(d,U+I*.746,.961,6.71,.009,.251,.384);for(let H=-4;H<=4;H++)y(f,U+I*.751,.961,6.71+.04*H,.014,.243,.014);for(let H of[6.36,6.931])b(f,L,1.266,H,.049,.072),b(u,L,1.309,H,.043,.025);F(u,[[L,1.29,6.36],[L,1.414,6.383],[L,1.451,6.462],[L,1.451,6.835],[L,1.414,6.915],[L,1.29,6.931]],.026,24),F(d,[[U+I*.144,1.407,6.866],[U+I*.254,1.46,6.821],[U+I*.429,1.407,6.666],[L,1.34,6.465],[L,1.257,6.457]],.036),b(u,L,1.289,6.457,.049,.045);let z=U+I*.268;y(f,z,1.166,6.075,.222,.21,.109,.051),y(u,z,1.166,6.04,.207,.196,.083,.04),y(m,z,1.166,6.001,.167,.153,.048,.023),y(p,z,1.166,5.978,.125,.108,.008);for(let H of[-1,1])y(f,z+H*.036,1.166,5.968,.007,.16,.012),y(f,z,1.166+H*.032,5.968,.17,.007,.012);let k=U+I*.533;for(let[H,j,Q,Y]of[[c,6.271,.176,.14],[u,6.2,.161,.062],[l,6.157,.138,.077],[f,6.116,.13,.024],[h,6.051,.101,.131],[u,5.998,.116,.044]])b(H,k,.956,j,Q,Y,"z");F(d,[[k+I*.084,1.1,6.267],[k+I*.091,1.118,6.123],[k+I*.049,1.076,5.956],[k,1.02,5.953]],.019),b(l,k-I*.067,.956,5.954,.098,.299,"x"),b(u,k+I*.09,.956,5.954,.078,.038,"x"),b(c,k+I*.115,.956,5.954,.056,.025,"x");for(let H of[-1,1]){S(h,[[.16,.009],[.16,.085],[.217,.141],[.336,.141],[.384,.115],[.384,.066],[.305,.087],[.249,.087]].map(([Q,Y])=>[-I*Q,H*Y]),.096,.009,[k,.956,5.891]);for(let[Q,Y]of[[.202,.078],[.349,.111]])b(f,k-I*Q,.956+H*Y,5.879,.017,.014,"z");for(let Q=0;Q<4;Q++)y(c,k-I*(.263+.027*Q),.956+H*.077,5.937,.021,.033,.093)}}y(l,-6,.121,6.6,1.58,.23,1.39,.04);for(let I of[-6.49,-6,-5.51]){for(let z of[6.32,6.88]){b(a,I,.971,z,.211,1.48),b(o,I,1.69,z,.212,.211,"y",.085),b(u,I,1.851,z,.062,.167),b(h,I,1.169,z,.215,.49);for(let k of[.53,1.56])b(u,I,k,z,.222,.083);b(l,I,1.93,z,.041,.32)}b(l,I,2.08,6.6,.045,.64,"z"),b(u,I,1.81,6.158,.128,.165,"z"),b(o,I,1.81,6.071,.089,.016,"z"),b(c,I,1.81,6.078,.109,.017,"z");for(let z=-3;z<=3;z++){let k=z*hi/5;y(f,I-.073*Math.sin(k),1.81+.073*Math.cos(k),6.061,.006,.017,.007,0,[0,0,k])}let L=.43+(I+6)*.88;y(a,I-.033*Math.sin(L),1.81+.033*Math.cos(L),6.055,.009,.071,.009,0,[0,0,L]),b(u,I,1.81,6.05,.014,.017,"z"),F(f,[[I,1.81,6.18],[I,2.011,6.19],[I,2.08,6.32]],.034,9),y(c,I,1.061,6.108,.12,.241,.04,.018),y(x,I,1.061,6.084,.078,.171,.015)}b(u,-6,2.08,6.6,.054,1.39,"x");for(let I of[-6.747,-5.253]){for(let L of[5.96,7.24])y(l,I,1.182,L,.082,2.122,.087);y(l,I,2.232,6.6,.09,.087,1.36),y(u,I,1.29,6.6,.09,.083,1.34);for(let L of[.44,1.34,2.23])b(u,I,L,5.921,.04,.032,"z")}for(let I of[.44,1.34,2.23])y(l,-6,I,5.96,1.52,.091,.086);y(m,-6,2.224,5.913,1.19,.025,.009),M("FUEL   /   06",-6,1.344,5.911,1.23,.2),v(),y(c,0,3.15,14.08,16,6.3,.18),y(c,0,6.39,9,16,.18,10);for(let I of[-1,1]){y(c,I*8.09,3.15,9,.18,6.3,10),y(l,I*7.894,.226,9,.204,.452,10),y(u,I*7.788,.429,9,.037,.043,10),y(a,I*7.949,2.16,9,.079,3.235,10);for(let z=0;z<5;z++){let k=5+z*2;y(f,I*7.787,.241,k,.053,.159,.769),y(m,I*7.759,.241,k,.018,.087,.641);for(let ee of[.684,.952])b(u,I*7.808,ee,k,.015,2,"z");for(let ee of[-1,1])b(u,I*7.808,.703,k+ee*.496,.017,.509),y(c,I*7.868,2.196,k+ee*.608,.072,3.071,.117);y(l,I*7.849,1.857,k,.097,.978,.186,.042),y(f,I*7.789,1.857,k,.048,.9,.134),y(m,I*7.762,1.857,k,.022,.762,.055),y(l,I*7.591,3.184,k,.794,.141,1.461,.053),y(u,I*7.192,3.215,k,.028,.033,1.333),y(m,I*7.19,3.151,k,.027,.052,.321);for(let ee of[3.4,3.551])b(f,I*7.226,ee,k,.016,1.335,"z");for(let ee of[-.66,0,.66])b(u,I*7.226,3.4,k+ee,.017,.316);y(l,I*4,6.222,k,7.91,.147,1.932);for(let ee of[1.31,3.13,5.23])y(c,I*ee,6.038,k,.236,.239,2);let H=[[7.762,0],[7.762,2.21],[7.453,3.27],[7.231,4.082],[6.713,4.429],[2.106,5.873],[0,5.873]],j=[[8,0],[8,2.27],[7.765,3.4],[7.531,4.243],[6.87,4.711],[2.144,6.182],[0,6.182]],Q=H.concat(j.reverse()).map(([ee,$])=>[I*ee,$]),Y=k+.785;S(l,Q,.144,.01,[0,0,Y]);for(let ee=1;ee<H.length;ee++){let[$,te]=H[ee-1],[ge,ve]=H[ee];C(u,[I*$,te,Y],[I*ge,ve,Y],.029),ee===5&&C(m,[I*$,te,Y-.027],[I*ge,ve,Y-.027],.009)}}y(a,I*3.03,2.801,13.967,6.018,5.591,.098);for(let z=0;z<15;z++)y(c,I*(.274+z*.388),2.638,13.901,.369,5.261,.06);y(u,I*.103,2.656,13.843,.047,5.291,.059),y(l,I*6.095,2.768,13.882,.244,5.478,.179),y(m,I*6.041,2.138,13.784,.031,4.21,.031);let L=[[.385,.01],[.385,3.846],[1.058,4.514],[4.803,4.514],[5.604,3.698],[5.604,.01]];for(let z=1;z<L.length;z++){let[k,H]=L[z-1],[j,Q]=L[z];C(f,[I*k,H,13.836],[I*j,Q,13.836],.047),C(u,[I*k,H,13.792],[I*j,Q,13.792],.014)}y(u,I*3.5,.336,13.835,6.943,.053,.071);for(let z of[1.241,3.071,4.958,6.992])y(f,I*z,.177,13.846,.671,.134,.126),y(m,I*z,.177,13.781,.563,.073,.032)}for(let I of[-1.13,0,1.13]){let L=Array.from({length:16},(z,k)=>{let H=k%2?.397:.521;return[I+H*Math.cos(k*hi/8),5.377+H*Math.sin(k*hi/8),13.753]});for(let z=0;z<16;z++)C(u,L[z],L[(z+1)%16],.032)}return y(a,0,5.363,13.888,3.527,1.077,.18),y(f,0,4.547,13.838,3.291,.563,.149,.045),M("BAY  03    /    SURVEY",0,4.547,13.759,3.186,.494),v(),{update(I){E.emissiveIntensity=.45+2.9*Math.pow(.5+.5*Math.sin(I*4),6)}}}var my={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Mission complete"},gy=["EARLY","MIDDLE","LATE"],Kh="#89f8f2",Bf="#ffc26d";function xy(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d");if(!e)throw new Error("Enamel inlay requires Canvas 2D.");let t=e.createImageData(512,512),n=4889;for(let r=0;r<t.data.length;r+=4){n=Math.imul(1664525,n)+1013904223>>>0;let o=(n>>>28)-8;t.data[r]=12+o,t.data[r+1]=43+o,t.data[r+2]=89+2*o,t.data[r+3]=255}e.putImageData(t,0,0),e.lineJoin="round",e.shadowColor="#000b18",e.shadowBlur=4,e.shadowOffsetY=3;for(let r=0;r<=2;r++)for(let o=0;o<=2;o++){e.save(),e.translate(256*o,256*r),e.strokeStyle="#bc813f",e.lineWidth=3.7;for(let a=0;a<2;a++)e.scale(-1,1),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(13,60,48,59,57,71),e.lineTo(71,71),e.lineTo(71,85),e.bezierCurveTo(82,118,116,118,128,128),e.bezierCurveTo(116,138,82,138,71,171),e.lineTo(71,185),e.lineTo(57,185),e.bezierCurveTo(48,197,13,196,0,256),e.stroke();e.fillStyle="#efbc74";for(let a=0;a<4;a++)e.beginPath(),e.ellipse(10,0,10,4,0,0,2*Math.PI),e.fill(),e.rotate(Math.PI/2);e.restore()}let s=new fn(i);return s.wrapS=s.wrapT=bt,s.colorSpace=Mt,s.anisotropy=4,s}function vy(i){let e=document.createElement("canvas");e.width=1200,e.height=i?180:360;let t=e.getContext("2d");if(!t)throw new Error("Terminal displays require Canvas 2D.");let n=new fn(e);n.colorSpace=Mt,n.anisotropy=4;let s=new ut({map:n,toneMapped:!1}),r=new De(new Et(1.16,i?.174:.348),s),o=t.createLinearGradient(0,0,0,e.height);o.addColorStop(0,"#0e2b40"),o.addColorStop(.35,"#071c31"),o.addColorStop(1,"#031223");function a(l,h,u,f,d,g){t.fillStyle=d,t.font="bold "+f+"px Menlo, Consolas, monospace",t.fillText(l,h,u,g)}function c(l,h,u,f){let d=h?Bf:Kh,g=h?"ACTIVE":"STANDBY",x=h?my[u.scene]:"Awaiting link";if(t.fillStyle=o,t.fillRect(0,0,1200,e.height),t.fillStyle=d,t.fillRect(0,0,13,e.height),i){a(l,40,77,66,"#edfaff",285),a(g,40,146,58,d,285),t.fillStyle="#507081",t.fillRect(350,24,3,132),a(x,390,121,90,d,783),n.needsUpdate=!0;return}if(a(l,48,105,90,"#edffff",760),a(g,866,88,62,d,300),t.fillStyle="#417081",t.fillRect(48,138,1100,3),f)f.forEach((m,p)=>{let E=48+567*p;a((p?"R":"L")+" / "+gy[u.row]+"  #"+m.seq,E,216,49,Kh,520);let _=l==="02 GATE"?"Slot "+m.slot:"Rx "+m.receipt;a(_,E,313,79,"#e9f6f6",516)});else{a(x,48,245,85,d,1030);for(let m=0;m<36;m++)t.fillStyle=m%6?"#396471":d,t.fillRect(50+31*m,305,16,9)}n.needsUpdate=!0}return{mesh:r,paint:c}}function Of(i){let e=(w,T=.45,R=.38)=>new We({color:w,metalness:T,roughness:R}),t=e(15850172,.18,.25),n=e(1059409,.34,.27),s=e(2503750,.55,.32),r=e(15115602,.64,.24),o=e(9982758,.58,.33),a=e(331288,.28,.26),c=new We({map:xy(),metalness:.29,roughness:.28}),l=(w,T)=>new ut({color:new Le(w).multiplyScalar(T),toneMapped:!1}),h=l(Kh,1.15),u=l(Bf,1.95),f=l(16755526,1.4),d=new Map;function g(w,T,R,P,D,U){if(R===c){let{position:L,uv:z}=T.attributes;for(let k=0;k<L.count;k++)z.setXY(k,L.getX(k)/.42,L.getY(k)/.42)}let I=T.index?T.toNonIndexed():T;I!==T&&T.dispose(),I.translate(P,D,U).applyMatrix4(w),d.has(R)||d.set(R,[]),d.get(R).push(I)}function x(w,T,R,P,D,U,I,L,z=0){g(w,z?new Nn(U,I,L,z>.025?2:1,z):new Qe(U,I,L),T,R,P,D)}function m(w,T,R,P,D,U,I){let L=new pt(U,U,I,U>.08?48:20);g(w,L.rotateX(Math.PI/2),T,R,P,D)}function p(w,T,R,P,D,U,I){g(w,new Bt(U,I,6,U>.08?48:24),T,R,P,D)}function E(w,T,R,P,D){return T.position.set(R,P,D),T.applyMatrix4(w),i.add(T),T}function _(w){x(w,a,0,.029,0,1.66,.058,.546,.025),x(w,o,0,.069,0,1.61,.043,.518,.018),x(w,f,0,.091,0,1.55,.009,.493),x(w,s,0,.13,0,1.57,.07,.5,.029),x(w,n,0,.44,-.042,1.344,.607,.372,.069),x(w,a,0,.421,.144,.997,.398,.034,.014);for(let T=0;T<8;T++)x(w,s,0,.252+T*.047,.165,.964,.018,.023,.005);for(let T of[-1,1]){let R=T*.624;x(w,s,R,.432,-.01,.235,.566,.444,.079),x(w,o,R,.42,.2,.134,.476,.034,.017),x(w,a,R,.42,.215,.091,.45,.023,.01),x(w,r,R,.42,.224,.042,.424,.019,.008),x(w,f,R,.452,.234,.012,.234,.004);for(let P of[.198,.636])x(w,r,R,P,-.01,.245,.03,.465,.014)}x(w,a,0,.665,-.008,1.7,.055,.452,.024),x(w,o,0,.696,-.008,1.743,.029,.477,.014),x(w,s,0,.733,-.023,1.77,.065,.484,.031)}function v(w,T){let R=new Lt,P=T?-.4:-.298;R.moveTo(-.77,P),R.lineTo(.77,P),R.quadraticCurveTo(.873,P,.873,P+.109),T?(R.lineTo(.873,-.178),R.bezierCurveTo(.873,-.015,.728,-.033,.637,.14),R.bezierCurveTo(.532,.34,.464,.397,.256,.397),R.lineTo(-.256,.397),R.bezierCurveTo(-.464,.397,-.532,.34,-.637,.14),R.bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178)):(R.lineTo(.873,.142),R.quadraticCurveTo(.873,.298,.716,.298),R.lineTo(-.716,.298),R.quadraticCurveTo(-.873,.298,-.873,.142)),R.lineTo(-.873,P+.109),R.quadraticCurveTo(-.873,P,-.77,P),R.closePath();let D=new pn(R,{depth:.037,bevelEnabled:!1,curveSegments:9}),{position:U}=D.attributes,I=w.elements[6],L=w.elements[5];for(let k=0;k<U.count;k++){let H=U.getY(k),j=U.getZ(k)-.037;if(j<-.02){let Q=-(T?.265:.323)-H*I;U.setY(k,H+I*Q),U.setZ(k,L*Q)}else U.setZ(k,j)}D.computeVertexNormals(),g(w,D,s,0,0,0);function z(k,H,j,Q,Y){let ee=new pn(R,{curveSegments:8,depth:.006,bevelSize:Y,bevelThickness:Y,bevelSegments:2});g(w,ee.scale(H,j,1),k,0,0,Q)}z(o,1,1,-.005,.018),z(r,.976,.956,.008,.01),z(a,.946,.905,.019,.005),z(c,.926,.879,.024,.003)}function y(w){m(w,a,0,.024,.041,.144,.022),p(w,o,0,.024,.051,.133,.009),m(w,o,0,.024,.054,.131,.025),p(w,r,0,.024,.065,.126,.006),m(w,a,0,.024,.064,.108,.015),m(w,o,0,.024,.074,.101,.013),p(w,r,0,.024,.081,.094,.002);let R=[];for(let U=0;U<16;U++){let I=U*Math.PI/8,L=U%2?.029:.089;R.push([L*Math.sin(I),L*Math.cos(I),.082])}let P=[];for(let U=0;U<R.length;U++)P.push(0,0,.111,...R[(U+1)%R.length],...R[U]);let D=new Je;return D.setAttribute("position",new Ie(P,3)),D.setAttribute("uv",new Ie(new Float32Array(P.length/3*2),2)),D.computeVertexNormals(),g(w,D,r,0,.024,0),E(w,new De(new Bt(.114,.007,8,56),u),0,.024,.068)}function b(w){function T(R,P,D,U){let I=new pt(D,D,U,36).rotateZ(Math.PI/2);g(w,I,R,P,.221,.135)}T(t,0,.053,.54);for(let R of[-1,1]){let P=.31*R;x(w,a,P,.215,.041,.12,.166,.028,.013),x(w,o,P,.211,.088,.101,.14,.118,.033),T(o,P,.076,.102),T(r,R*.278,.082,.022),T(r,R*.331,.077,.041),T(s,R*.263,.065,.009),T(a,R*.355,.063,.017),T(r,R*.367,.058,.01),m(w,o,P,.221,.207,.015,.015),m(w,a,P,.221,.214,.007,.008);for(let[D,U]of[[.734,-.161],[.688,-.29],[.542,.087]])m(w,a,D*R,U,.035,.024,.009),m(w,r,D*R,U,.042,.019,.009),x(w,o,D*R,U,.047,.025,.004,.002)}}function F(w){function T(R,P,D,U,I,L=-.1){g(w,new pt(D,U,I,36),R,.69,P,L)}T(s,1.094,.074,.114,.41,-.139),T(o,1.286,.141,.072,.084),T(a,1.328,.155,.155,.019),T(f,1.339,.152,.152,.009),T(r,1.352,.164,.16,.018),T(s,1.37,.159,.164,.02)}function C(w,T,R,P){let D=w==="main",U=new it().makeTranslation(R,0,P),I=new it().makeRotationX(-.54).setPosition(R,1.016,P+(D?0:.058));_(U),v(I,D);let L=D?-.241:0,z=D?.174:.348;x(I,o,0,L,.034,1.245,z+.079,.023,.011),x(I,r,0,L,.043,1.222,z+.06,.018,.008),x(I,a,0,L,.05,1.207,z+.048,.021,.01);let k=vy(D);E(I,k.mesh,0,L,.061);let H;if(D)H=y(I),b(I),F(U);else{H=E(I,new De(new Qe(.36,.013,.006),h),0,.186,.062);for(let Q of[-1,1]){let Y=Q*.715;for(let ee of[-1,1])m(I,r,Y,ee*.207,.038,.012,.009);for(let ee of[-1,1])x(I,a,Y+ee*.04,.088,.043,.07,.146,.024,.01),w==="gate"?(m(I,o,Y+ee*.04,.07,.065,.027,.026),x(I,r,Y+ee*.04,.097,.083,.023,.069,.022,.006)):x(I,t,Y+ee*.04,.09,.063,.052,.102,.024,.008);for(let ee=0;ee<3;ee++)x(I,ee?s:r,Y,-.044-ee*.054,.047,.133,.04,.028,.007)}}let j=[];if(!D)for(let Q of[-1,1]){let Y=Q*.406;x(U,s,Y,1.305,-.169,.62,.359,.172,.038),x(U,n,Y,1.373,-.136,.748,.339,.247,.075),x(U,o,Y,1.373,-.037,.719,.325,.102,.049),x(U,r,Y,1.373,-.008,.704,.308,.059,.029),x(U,a,Y,1.373,.013,.679,.284,.031,.015);for(let ee of[-.291,.291])for(let $ of[-.1,.1])m(U,o,Y+ee,1.373+$,.03,.011,.008);if(w==="gate"){x(U,o,Y,1.373,.034,.493,.024,.014),x(U,h,Y,1.373,.042,.399,.004,.004);for(let ee of[-.199,0,.199]){let $=Y+ee;m(U,s,$,1.373,.04,.066,.024),p(U,o,$,1.373,.051,.057,.006),m(U,a,$,1.373,.052,.042,.009),p(U,s,$,1.373,.057,.033,.003)}j.push(E(U,new De(new pt(.062,.073,.043,32).rotateX(Math.PI/2),r),Y,1.373,.077))}else x(U,s,Y,1.377,.048,.516,.142,.056,.024),x(U,a,Y,1.392,.071,.457,.074,.03,.01),x(U,r,Y,1.307,.064,.533,.021,.092,.007),x(U,o,Y,1.441,.078,.404,.012,.016,.005),x(U,h,Y,1.441,.087,.256,.005,.003),j.push(E(U,new De(new Nn(.348,.043,.105,2,.009),t),Y,1.392,.103))}return(Q,Y,ee)=>{let $=w===ee,ge=["trace","proof","contain","outcome","solved"].includes(Q.scene)&&w!=="main"?Y:null;k.paint(T,$,Q,ge),H.material=$?u:h,j.forEach((ve,be)=>{let Re=ge?.[be];if(w==="gate"){ve.visible=!!Re;let Ve=Re?.slot==="A"?-.199:Re?.slot==="B"?.199:0;ve.position.x=R+(be?.406:-.406)+Ve}else ve.visible=Re?.receipt==="A"||Re?.receipt==="B"})}}let S=[C("main","01 MAIN",0,-.28),C("gate","02 GATE",-4,-5.28),C("archive","03 ARCHIVE",4,-5.28)];for(let[w,T]of d){i.add(new De(xt(T),w));for(let R of T)R.dispose()}d.clear();function M(w,T,R){for(let P of S)P(w,T,R)}return M({scene:"deck"},[],"main"),{update:M}}var Fr=6.3,jh=Math.PI*2;function yy(){return new Tt({transparent:!0,depthWrite:!1,side:Jt,forceSinglePass:!0,uniforms:{clock:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function _y(){let i=document.createElement("canvas");i.width=768,i.height=320;let e=i.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060e1a",e.fillRect(0,0,768,320),e.fillStyle="#ed4325",e.fillRect(0,0,768,10),e.fillRect(0,310,768,10),e.fillStyle="#ffad57",e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(98,37),e.lineTo(158,140),e.lineTo(38,140),e.closePath(),e.stroke(),e.fillRect(91,76,14,29),e.fillRect(91,112,14,13),e.textBaseline="middle",e.textAlign="center",e.font="bold 119px Arial, sans-serif",e.fillText("VESPER",458,99,540),e.fillStyle="#ffebcd",e.fillText("LAB SEALED",384,239,708);let t=new fn(i);return t.colorSpace=Mt,t.anisotropy=4,new ut({map:t,toneMapped:!1})}function My(){return new Tt({uniforms:{gaze:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function by(){let i=[],t=jh/10;for(let n=0;n<10;n++){let s=new Et(1,1,8,12),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)+.5,c=r.getY(o)+.5,l=t*(n-1.025*a)+.78*(1-c)**2,h=.253+.146*c,u=.047+.037*c+.024*a+.006*Math.sin(Math.PI*a);r.setXYZ(o,h*Math.cos(l),h*Math.sin(l),u)}s.computeVertexNormals(),i.push(s)}return xt(i)}function zf(i){let e=new st;e.name="Vesper lockdown",e.position.z=-3.7,e.visible=!1,i.add(e);function t(M,w,T,R=0,P=0,D=0){let U=new De(w,T);return U.position.set(R,P,D),M.add(U),U}let n=new We({color:2178138,metalness:.63,roughness:.26}),s=new We({color:264984,metalness:.49,roughness:.28}),r=new We({color:14524764,metalness:.69,roughness:.24}),o=new We({color:4982534,emissive:16721674}),a=new ut({color:16758340,toneMapped:!1}),c=t(e,new Et(16,Fr),yy(),0,0,-.05),l=new st;e.add(l),t(l,new Qe(16,.18,.092),s),t(l,new Qe(16,.018,.008),o,0,-.06,.05),t(l,new Qe(16,.014,.01),r,0,.079,.05);let h=[],u=[];for(let M=-8;M<8;M++){h.push(new Qe(.976,.094,.01).translate(M+.5,.022,.051));for(let w=0;w<3;w++)u.push(new Qe(.044,.06,.004).rotateZ(Math.sign(M+.5)*.44).translate(M+.41+w*.09,.022,.058))}t(l,xt(h),n),t(l,xt(u),a);let f=l.clone();e.add(f);let d=new st;t(d,new Nn(1.4,.63,.072,2,.036),r),t(d,new Et(1.348,.571),_y(),0,0,.037),d.position.set(-4.17,.86,0);let g=d.clone();g.position.x=-d.position.x,e.add(d,g);let x=new st;e.add(x);let m=[[0,-.038],[.461,-.038],[.492,-.02],[.51,.038],[.501,.08],[.404,.082],[.392,.031],[0,.031]].map(([M,w])=>new ye(M,w));t(x,new ri(m,80),s).rotation.x=Math.PI/2,t(x,new ws(.4,.495,80),n,0,0,.083);let p=[[.499,.017,.081],[.443,.007,.087],[.407,.016,.105],[.25,.01,.084],[.235,.005,.093]].map(([M,w,T])=>new Bt(M,w,8,80).translate(0,0,T));t(x,xt(p),r),t(x,new Bt(.423,.007,6,80),o,0,0,.094),t(x,new pt(.238,.248,.05,64,1,!0),s,0,0,.077).rotation.x=Math.PI/2;let E=new st;x.add(E);let _=[],v=[];for(let M=0;M<12;M++){let w=M*jh/12;_.push(new Bt(.471,.008,6,9,.29).rotateZ(w+.117)),v.push(new wo(.021).translate(.47,0,0).rotateZ(w))}t(x,xt(_),a,0,0,.087),t(x,xt(v),r,0,0,.088),t(E,by(),n);let y=new Nt(.24,64,20,0,jh,0,Math.PI/2);y.rotateX(Math.PI/2).scale(1,1,.52);let b=t(x,y,My(),0,0,.077),F=0;function C(M,w,T){if(F=rt.clamp(F+(T?1.18:-1.48)*w,0,1),e.visible=F>0,!e.visible)return;let R=rt.smootherstep(F,0,1),P=Fr*(1-R),D=Math.min(1,Fr*R/.36);l.scale.y=f.scale.y=D,l.position.y=P+.09*D,f.position.y=Fr-.09*D,c.position.y=Fr-Fr*R/2,c.scale.y=R;let U=rt.smoothstep(R,.82,1);d.visible=g.visible=U>0,d.scale.y=g.scale.y=U,x.position.y=3.38+.047*Math.sin(M*1.8),x.scale.setScalar(rt.smoothstep(R,.52,.77)),x.visible=R>.52,E.rotation.z=M*.17+(1-R)*3;let I=.15*(1+Math.cos(4*M))+(1-U)*Math.pow(Math.cos(10*F),4);b.material.uniforms.gaze.value=.21*Math.tanh(2.9*Math.sin(M*1.36)),b.material.uniforms.flash.value=I,o.emissiveIntensity=1.05+I*1.65,c.material.uniforms.clock.value=M,c.material.uniforms.flash.value=I}function S(M){e.rotation.y=M?Math.PI:0}return{update:C,faceLab:S}}var ui=Math.PI,as=14732979,mn=927565,Yn=2571347,zs=463647,Kt=13797951;function Ey(){let e=new Uint8Array(65536);for(let n=0;n<128;n++)for(let s=0;s<128;s++){let r=(s+.5)/128,o=(n+.5)/128,a=.5-.25*Math.cos(2*ui*o),c=Math.abs(Math.abs(2*r-1)-a),l=Math.hypot(Math.abs(2*r-1)-.25,2*Math.min(o,1-o)),h=3*Math.sin(s*419+n*31)*Math.cos(n*19-s*37),u=4*(s+n*128),f=l<.042?1:.65*(1-rt.smoothstep(c,.006,.025));e[u]=12+147*f+h,e[u+1]=37+68*f+h,e[u+2]=78-24*f+h,e[u+3]=255}let t=new Ht(e,128,128);return t.colorSpace=Mt,t.magFilter=gt,t.minFilter=Rt,t.generateMipmaps=!0,t.wrapT=t.wrapS=bt,t.needsUpdate=!0,t}function gn(i,e,t,n,s){let r=new st;return r.name=e,r.position.set(t,n,s),i.add(r),r}function kf(i){let e=gn(i,"Vega",0,0,0),t=new We({vertexColors:!0,metalness:.41,roughness:.29}),n=new We({map:Ey(),metalness:.29,roughness:.26}),s=new We({color:15901518,metalness:.73,roughness:.23}),r=new We({color:200736,metalness:.48,roughness:.16}),o=new We({color:873062,emissive:3795455,emissiveIntensity:1.85}),a=new ut({vertexColors:!0}),c=new We({color:10176790,emissive:16749086}),l=new We({color:15246165,emissive:16747284}),h=new Map;function u(L,z,k,H,j,Q,Y=0,ee=0,$=0){if(z.index){let ve=z.toNonIndexed();z.dispose(),z=ve}let te=k.isMaterial?k:t;if(te.map||z.deleteAttribute("uv"),z.rotateX(Y).rotateY(ee).rotateZ($).translate(H,j,Q),te===t){let ve=new Le(k),be=new Float32Array(z.attributes.position.count*3);for(let Re=0;Re<be.length;Re+=3)ve.toArray(be,Re);z.setAttribute("color",new et(be,3))}h.has(L)||h.set(L,new Map);let ge=h.get(L);ge.has(te)||ge.set(te,[]),ge.get(te).push(z)}function f(L,z,k,H,j,Q,Y,ee,$,...te){let ge=new Nn(Q,Y,ee,$>.075?5:$>.04?3:$>.01?2:1,$);if(z===n){let ve=ge.attributes.uv;for(let be=0;be<ve.count;be++)ve.setXY(be,ve.getX(be)*3,ve.getY(be)*2)}u(L,ge,z,k,H,j,...te)}function d(L,z,k,H,j,Q,Y,ee,$="y"){let te=Q<.012?8:Q<.07?16:32;u(L,new pt(Q,Y,ee,te),z,k,H,j,$==="z"?ui/2:0,0,$==="x"?-ui/2:0)}function g(L,z,k,H,j,Q,Y,ee="x"){u(L,new Bt(Q,Y,6,Q>.06?36:24),z,k,H,j,0,ee==="x"?ui/2:0)}function x(L,z,k,H,j,Q,Y){let ee=[],$=[],te=[],be=ui*Q/2,Re=H-2*Q,Ve=j-2*Q,B=4*be+2*(Re+Ve),X=[0,be+Re,2*be+Re+Ve,3*be+2*Re+Ve,B];for(let[ne,[Z,re]]of Y.entries())for(let ce=0;ce<37;ce++){let le=Math.floor(ce/9),xe=ce%9/8,_e=(le+xe)*ui/2,N=(le===1||le===2?-1:1)*(H/2-Q),A=(le%4<2?1:-1)*(j/2-Q);if(ee.push(N+(Q+re)*Math.cos(_e),A+(Q+re)*Math.sin(_e),Z),$.push(14*(X[le]+be*xe)/B,ne/(Y.length-1)),ce&&ne){let V=ne*37+ce;te.push(V-37-1,V-37,V,V-37-1,V,V-1)}}let q=new Je;q.setIndex(te),q.setAttribute("position",new Ie(ee,3)),q.setAttribute("uv",new Ie($,2)),q.computeVertexNormals(),u(L,q,z,0,k,0)}function m(L,z,k,H,j){let Q=new Lt;for(let Y=0;Y<16;Y++){let ee=Y*ui/8,$=Y%2?H*.58:H;Q[Y?"lineTo":"moveTo"](Math.sin(ee)*$,Math.cos(ee)*$)}Q.closePath(),u(L,new ns(Q),j,0,z,k)}let p=gn(e,"Pelvis",0,.59,0),E=gn(p,"Breathing chassis",0,.085,0);f(p,mn,0,.012,0,.325,.138,.214,.06),f(p,Yn,0,.023,0,.332,.032,.22,.015),f(p,Kt,0,.024,.111,.072,.03,.009,.004),d(p,zs,0,.095,0,.111,.121,.08),d(p,Kt,0,.097,0,.118,.118,.014),f(E,as,0,.167,0,.39,.274,.278,.094),f(E,n,0,.175,.094,.283,.235,.114,.055),x(E,s,.175,.283,.235,.055,[[.092,-.003],[.099,.003],[.108,.003],[.114,-.004]]),f(E,Yn,0,.167,-.112,.253,.213,.103,.046);for(let L=0;L<4;L++)f(E,zs,0,.118+L*.031,-.164,.146,.013,.01,.004);d(E,zs,0,.198,.15,.061,.061,.012,"z"),g(E,s,0,.198,.156,.056,.0045,"z"),m(E,.198,.157,.051,s),m(E,.198,.158,.031,mn),m(E,.198,.159,.018,o),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((L,z)=>{for(let[k,H,j,Q]of L){let Y=(j-k)*.022,ee=(Q-H)*.028;u(E,new Qe(Math.hypot(Y,ee)+.003,.0045,.003),as,(z-1.5)*.035+(k+j-1)*.011,.098+(H+Q)*.014,.152,0,0,Math.atan2(ee,Y))}}),d(E,Yn,0,.313,0,.093,.111,.071),d(E,Kt,0,.307,0,.105,.105,.015);let v=gn(E,"Gimbal",0,.342,0);f(v,as,0,.151,-.01,.521,.352,.398,.128),x(v,n,.151,.521,.352,.128,[[-.077,.003],[.027,.003]]);for(let L of[-.077,.027])x(v,s,.151,.521,.352,.128,[[L-.005,-.001],[L-.003,.006],[L+.003,.006],[L+.005,-.001]]);x(v,mn,.151,.484,.274,.072,[[.05,-.004],[.094,.008],[.14,.011],[.167,.006],[.19,-.019]]),x(v,s,.151,.484,.274,.072,[[.139,.009],[.148,.014],[.169,.012],[.185,.004],[.202,-.008],[.205,-.023],[.2,-.038]]),f(v,r,0,.151,.157,.473,.262,.116,.057),f(v,mn,0,.15,-.195,.225,.095,.04,.019),f(v,o,0,.151,-.216,.114,.009,.006,.003);let y=gn(v,"Eyes",0,.166,.215),b=gn(v,"Transmitter",0,.075,.215),F=[];for(let L=0;L<=3;L++){let z=gn(b,"Voice lamps",0,.0012*L*L,0);for(let k of L?[-1,1]:[1])f(z,l,k*.012*L,0,0,.008,.007,.005,.0025);F.push(z)}let C=gn(v,"Aerial",.265,.171,-.068);d(C,Yn,0,.073,0,.006,.012,.151),d(C,Kt,0,.09,0,.012,.013,.024),d(C,Kt,0,.144,0,.015,.008,.019),u(C,new Nt(.015,14,10),l,0,.159,0);let S=[],M=.277;for(let L of[-1,1]){let z=gn(y,"Optic",L*.091,0,0),k=new xo(.025,.041,6,20,6),H=k.attributes.position,j=new et(new Float32Array(H.count*3),3);for(let ve=0;ve<H.count;ve++){let Re=Math.max(0,H.getZ(ve)/.025)**2*(1+6*H.getY(ve));j.setXYZ(ve,.012+.66*Re**3,.29+2.2*Re,.56+2.9*Re)}k.setAttribute("color",j),k.scale(1,1,.33),u(z,k,a,0,0,0),d(v,Yn,L*.25,.146,-.025,.105,.105,.052,"x"),d(v,mn,L*.28,.146,-.025,.096,.096,.014,"x"),g(v,s,L*.281,.146,-.025,.096,.0075),g(v,s,L*.288,.146,-.025,.071,.003),d(v,zs,L*.29,.146,-.025,.065,.065,.012,"x"),g(v,s,L*.294,.146,-.025,.055,.005),d(v,s,L*.297,.146,-.025,.031,.031,.01,"x"),d(v,c,L*.302,.146,-.025,.021,.021,.004,"x");for(let ve=0;ve<8;ve++){let be=ve*ui/4;d(v,s,L*.288,.146+.081*Math.sin(be),-.025+.081*Math.cos(be),.0045,.0045,.005,"x")}for(let ve=-1;ve<=1;ve++)f(v,Yn,L*.147+ve*.018,.124,-.207,.009,.04,.009,.004,0,0,L*.26);let Q=gn(E,"Shoulder",L*.229,.222,0),Y=gn(Q,"Elbow",0,-.221,0);d(Q,Yn,0,0,0,.068,.068,.133,"x"),f(Q,mn,L*.02,.003,0,.124,.148,.167,.057),d(Q,Kt,L*.081,.006,0,.042,.042,.012,"x"),d(Q,mn,L*.088,.006,0,.032,.032,.009,"x"),d(Q,Kt,L*.093,.006,0,.015,.015,.005,"x"),f(Q,Kt,L*.022,0,.083,.045,.009,.004,.002),d(Q,mn,0,-.128,0,.054,.039,.148),d(Q,Kt,0,-.172,0,.05,.049,.014),d(Y,Yn,0,0,0,.049,.049,.105,"x"),d(Y,zs,L*.053,0,0,.032,.032,.009,"x"),f(Y,as,0,-.11,0,.114,.151,.126,.042),f(Y,mn,L*.056,-.11,0,.008,.083,.038,.004),f(Y,Kt,L*.061,-.11,0,.004,.059,.008,.002),d(Y,mn,0,-.18,0,.055,.05,.034),d(Y,Kt,0,-.196,0,.05,.05,.009);let ee=gn(Y,"Gripper",0,-.202,0);f(ee,Yn,0,-.038,0,.071,.075,.097,.026),f(ee,mn,L*.027,-.038,0,.036,.065,.093,.017);for(let ve=-1;ve<=1;ve++)f(ee,as,-L*.008,-.084,ve*.031,.046,.058,.026,.012,0,0,-L*.28);f(ee,as,-L*.035,-.047,.045,.031,.061,.032,.014,-.43);let $=gn(p,"Hip",L*.099,0,0),te=gn($,"Knee",0,-M,0),ge=gn(te,"Ankle",0,-M,0);d($,Yn,0,-.139,0,.059,.055,.272),f($,as,0,-.143,0,.141,.171,.154,.052),d($,Kt,0,-.215,0,.066,.066,.014),d(te,zs,0,0,0,.066,.066,.135,"x"),d(te,Kt,L*.069,0,0,.045,.045,.008,"x"),d(te,Yn,L*.074,0,0,.035,.035,.01,"x"),f(te,mn,0,-.022,.047,.119,.107,.07,.034),d(te,Yn,0,-.166,0,.059,.049,.219),f(te,as,0,-.144,0,.143,.176,.148,.042),f(te,mn,0,-.147,.072,.048,.118,.013,.006),f(te,Kt,0,-.147,.08,.007,.098,.004,.002),d(te,Kt,0,-.226,0,.066,.065,.016),f(ge,zs,0,-.071,.036,.17,.038,.264,.018),f(ge,mn,0,-.039,.036,.17,.055,.26,.026),f(ge,mn,0,-.012,.029,.164,.093,.236,.045),f(ge,Kt,0,-.044,.037,.172,.009,.209,.004),f(ge,Kt,0,-.033,.163,.072,.011,.008,.004),S.push({s:L,eye:z,arm:Q,elbow:Y,hand:ee,thigh:$,knee:te,foot:ge})}for(let[L,z]of h)for(let[k,H]of z){let j=xt(H);L.add(new De(j,k));for(let Q of H)Q.dispose()}h.clear();let w=new De(new Et(1,1),new Tt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor=vec4(.006,.014,.026,.42*(1.-smoothstep(.0,.5,length(v)))); }"}));w.rotation.x=-ui/2,w.position.y=.003,w.scale.set(1.07,.82,1),e.add(w);for(let L of S)L.contact=w.clone(),L.contact.position.x=L.s*.099,e.add(L.contact);let T=0,R=0,P=.5,D=0,U=0;function I(L,z,k,H){let j=rt.clamp(k,0,4.6),Q=rt.clamp(z,0,.1),Y=.87+.43*j,ee=Math.min(.5,.416*Y/Math.max(j,.001));P=rt.damp(P,ee,19,Q),T=(T+Q*Y*Math.min(1,j*6))%1,R=rt.damp(R,j*ee/Y,19,Q),D=rt.damp(D,H?1:0,10,Q);let $=D*(.53+.29*Math.sin(24*L)+.18*Math.sin(33*L));U=rt.damp(U,$,6,Q);let te=R/.416,ge=2*ui*(T+(.5-P)/2),ve=Math.cos(ge),be=Math.sin(ge),Re=Math.sin(2.38*L);p.position.y=.59+.004*Re+te*(.005-.013*Math.cos(ge*2)-.092*(.5-P)),E.position.x=.014*be*te,E.rotation.y=.103*ve*te,E.rotation.x=.09*te,v.rotation.y=-.75*E.rotation.y+(.058+.047*D)*Math.sin(1.85*L),v.rotation.x=-.225-E.rotation.x+.11*te+.024*Re+D*(.049*Math.sin(L*8)+.031*Math.sin(L*4.3)),v.rotation.z=.025*Math.cos(L*1.7)+.078*D*Math.sin(L*3),C.rotation.x=-.54-.43*te+.53*U+.047*Re+.09*be*te,C.rotation.z=-.082+.048*D*Math.sin(L*8);let Ve=Math.min(Math.abs(L%4.91-3.71),Math.abs(L%10.1-2.33));y.scale.y=.086+.914*rt.smoothstep(Ve,.017,.108),y.position.x=.009*Math.tanh(3*Math.sin(L*1.61))*(1-.68*D),y.position.y=.166+.007*U+.003*Re,c.emissiveIntensity=.94+1.4*U,l.emissiveIntensity=1.2+2.3*$;for(let B=0;B<F.length;B++)F[B].scale.y=1+(4-B)*$*(.73+.26*Math.sin(L*23-B*1.3));for(let{s:B,eye:X,arm:q,elbow:ne,hand:Z,thigh:re,knee:ce,foot:le,contact:xe}of S){let _e=D*Math.sin(L*3.1+B*.75);X.position.y=.004*_e,X.rotation.z=-B*(.056+.13*U)+.072*_e,X.scale.y=1-.1*te+.12*U+.096*_e;let N=(T+(B<0?.5:0))%1,A=Math.max(0,(N-P)/(1-P)),V=R*(.5-N/P+A*A*(3-2*A)/P),J=Math.sin(ui*A)**2,oe=p.position.y-.09-.109*te*J,W=Math.acos(Math.min(1,Math.hypot(oe,V)/(2*M)));re.rotation.x=-Math.atan2(V,oe)-W,ce.rotation.x=2*W,le.rotation.x=-re.rotation.x-ce.rotation.x+.21*J*te*(1-2*A);let he=1-.65*J*te;xe.scale.set(.34*he,.49*he,1),xe.position.z=V+.036;let ae=D*(1-te)*(B>0?1:.38);q.rotation.z=B*(.099+.039*te+.062*ae),q.rotation.x=.112+.49*B*ve*te-.23*ae+.017*Re,ne.rotation.x=-.29-.32*te-ae*(.77+.175*Math.cos(L*5)),Z.rotation.z=-B*(.092+.131*ae),Z.rotation.y=B*ae*(.52+.17*Math.sin(L*4)),Z.rotation.x=ae*(.2*Math.sin(L*6)-.18*U)}}return I(0,0,0,!1),{root:e,animate:I}}var Hf=2*Math.PI;function Sy(){let e=new Uint8Array(1048576),t=117,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/2147483648-1;function s(c){let l=512/c,h=Float32Array.from({length:l*l},n);return(u,f)=>{let d=u/c,g=f/c,x=Math.floor(d),m=Math.floor(g),p=(x+1)%l,E=m*l,_=(m+1)%l*l,v=d-x,y=g-m,b=h[E+x]*(1-v)+h[E+p]*v,F=h[_+x]*(1-v)+h[_+p]*v;return b*(1-y)+F*y}}let r=s(64),o=s(8);for(let c=0;c<512;c++)for(let l=0;l<512;l++){let h=4*(512*c+l),u=r(l,c),f=o(l,c);e[h]=128+u*34+f*16+n()*7,e[h+1]=128+u*52+f*30+n()*18,e[h+3]=255}let a=new Ht(e,512,512);return a.wrapS=a.wrapT=bt,a.repeat.set(4,5.5),a.generateMipmaps=!0,a.magFilter=gt,a.minFilter=Rt,a.anisotropy=8,a.needsUpdate=!0,a}function wy(i){let e=Sy(),t=new We({color:1910324,metalness:.25,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.12});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,i),n.vertexShader=n.vertexShader.replace("void main() {",`
      varying vec3 vPlace;
      void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),n.fragmentShader=ul(n.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec3 vPlace;
        ${hl}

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
        reflectedLight.directSpecular = lampGlare + glare / (1. + .8 * glare.r);`)},t}function Ty(i){let e=[],t=["main","gate","archive"];function n(r,o,{metal:a=.8,rough:c=.3,service:l=0,siren:h=0,guide:u="",bevel:f=!1}={}){let d=[],g=[],x=f?[-1,-.76,.76,1]:[-1,1];e.push({vertices:d,indices:g,depth:o,color:new Le(r),finish:[a,c,l/8,h],guide:t.indexOf(u)});function m(_,v){for(let y=0;y<_.length;y++){let b=_[Math.max(0,y-1)],F=_[Math.min(y+1,_.length-1)],C=F.x-b.x,S=F.y-b.y,M=.5*v/Math.hypot(C,S),w=_[y];for(let T of x){let R=o*.001-(f&&Math.abs(T)===1?7e-4:0),P=d.length/3,D=P-x.length;d.push(w.x+T*M*S,R,w.y-T*M*C),y>0&&T!==-1&&g.push(D-1,P-1,P,D-1,P,D)}}}let p=(_,v,y,b,F)=>m([new ye(_,v),new ye(y,b)],F);function E(_,v,y,b){let F=new vr(0,-1.6,_,v,y);m(F.getPoints(Math.ceil((y-v)*32)),b)}return{line:p,arc:E,ribbon:m}}function s(){e.sort((d,g)=>d.depth-g.depth);let r=[],o=[],a=[],c=[],l=[];for(let d of e){let g=r.length/3;for(let x of d.vertices)r.push(x);for(let x of d.indices)l.push(g+x);for(let x=0;x<d.vertices.length/3;x++)o.push(d.color.r,d.color.g,d.color.b),a.push(...d.finish),c.push(d.guide)}let h=new Je;h.setIndex(l),h.setAttribute("position",new Ie(r,3)),h.setAttribute("color",new Ie(o,3)),h.setAttribute("finish",new Ie(a,4)),h.setAttribute("guide",new Ie(c,1)),h.computeVertexNormals();let u=new We({vertexColors:!0,metalness:1,roughness:1,polygonOffset:!0,polygonOffsetUnits:-4});u.onBeforeCompile=d=>{Object.assign(d.uniforms,i),d.vertexShader=d.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        attribute float guide;
        uniform vec3 guides[3];
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        void main() {
          vFinish = finish;
          vGuide = guide < -.5 ? vec3(0.) : guides[int(guide + .5)];`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),d.fragmentShader=ul(d.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        ${hl}
        void main() {`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vFinish.y;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vFinish.x;").replace("#include <emissivemap_fragment>",`
          totalEmissiveRadiance += vGuide + diffuseColor.rgb * vFinish.z * 8. * service;
          totalEmissiveRadiance += vec3(1.9, .19, .045) * vFinish.w * siren;`),`
        vec3 glare = (reflectedLight.directSpecular - lampGlare) * (.12 + sheen);
        reflectedLight.directSpecular = lampGlare + glare / (1. + .7 * glare.r);`)};let f=new De(h,u);return f.receiveShadow=!0,f}return{layer:n,finish:s}}function Vf(i){let e=new st;e.name="Observatory deck",i.add(e);let t={service:{value:1},siren:{value:0},sheen:{value:.05},guides:{value:[new Le,new Le,new Le]}},n=new De(new Et(16,22).rotateX(-Math.PI/2),wy(t));n.position.z=3,n.receiveShadow=!0,e.add(n);let s=Ty(t),r=s.layer(8013094,1,{rough:.34,bevel:!0}),o=s.layer(263948,2,{metal:.3,rough:.6}),a=s.layer(13667395,3,{metal:.92,rough:.27,bevel:!0}),c=s.layer(1845302,3,{rough:.42,bevel:!0}),l=s.layer(2364429,4,{rough:.42}),h=s.layer(16751925,5,{metal:0,rough:.5,service:2.6}),u=s.layer(1181189,5,{metal:0,rough:.7,siren:1}),f=s.layer(0,6,{guide:"main"}),d=Math.PI/2+.34,g=Math.PI/2+Hf-.34;r.arc(1.84,d,g,.102),o.arc(1.84,d,g,.074),a.arc(1.84,d,g,.046),a.arc(2.01,d,g,.017);for(let _=1;_<16;_++){let v=Math.PI/2+_*Hf/16,y=_===1||_===15?.04:.065;h.arc(1.84,v-y,v+y,.022);for(let b of[-.042,0,.042]){let F=v+b,C=b?1.965:1.906;a.line(C*Math.cos(F),-1.6+C*Math.sin(F),1.998*Math.cos(F),-1.6+1.998*Math.sin(F),b?.01:.017)}}for(let _ of[-1,1]){let v=_*.31;r.line(v,.12,v,4.95,.164),o.line(v,.12,v,4.95,.14),a.line(v,.12,v,4.95,.102),l.line(v,.12,v,4.95,.052);for(let C=0;C<8;C++){let S=.14+C*.6;h.line(v,S,v,S+.56,.027),a.line(v+_*.061,S+.565,v+_*.061,S+.595,.008)}f.line(_*.145,.76,0,.63,.042),f.line(_*.42,1.66,_*.8,1.66,.046),o.line(_*.42,1.66,_*.8,1.66,.096);let y=s.layer(0,6,{guide:_<0?"gate":"archive"}),b=new Gn;b.moveTo(_*.91,1.66),b.bezierCurveTo(_*2.18,1.66,_*2.64,1.32,_*2.64,.5),b.lineTo(_*2.64,-2.16),b.bezierCurveTo(_*2.64,-3.52,_*4,-3.4,_*4,-4.6);let F=b.getPoints(24);r.ribbon(F,.112),o.ribbon(F,.084),y.ribbon(F,.043);for(let C of[.33,-1.9])for(let S of[-1,1])y.line(_*2.64+S*.12,C,_*2.64,C-.115,.041);a.line(_*3.45,-4.63,_*4.55,-4.63,.034);for(let C of[-6,-3,0,3,9,12]){let S=_*6.95;r.line(S,C-.96,S,C+.96,.45),o.line(S,C-.93,S,C+.93,.39);for(let M=-11;M<=11;M++){let w=C+M*.08;c.line(S-.193,w,S+.193,w,.04)}}for(let C of[5.2,7.8,10.4,13]){let S=_*3.07;r.line(S,C-.81,S,C+.81,.21),o.line(S,C-.78,S,C+.78,.17),a.line(S,C-.68,S,C+.68,.09),l.line(S,C-.66,S,C+.66,.06),h.line(S,C-.64,S,C+.64,.031),a.line(S,C+.69,S,C+.75,.105)}a.line(_*2.77,4.32,_*2.77,13.95,.045);for(let C=0;C<18;C++){let S=4.5+C*.5;a.line(_*2.745,S,_*(C%4?2.65:2.4),S,.034)}for(let C of[4,8.35,12.6]){o.line(_*3.42,C,_*4.38,C,.24);for(let S=0;S<6;S++){let M=_*(3.49+S*.15);a.line(M,C-.095,M+_*.085,C+.095,.072)}h.line(_*3.45,C-.17,_*4.36,C-.17,.035)}}o.line(-7.7,-3.72,7.7,-3.72,.46),a.line(-7.7,-3.72,7.7,-3.72,.022);for(let _ of[-1,1]){a.line(-7.7,-3.72+_*.238,7.7,-3.72+_*.238,.014);for(let v=-19;v<19;v++){let y=v*.4+.2;u.line(y-.08,-3.72+_*.06,y+.08,-3.72+_*.2,.13)}}e.add(s.finish());let x=new Le(3359568).multiplyScalar(.55),m=new Le(8908781).multiplyScalar(2);function p(_){["main","gate","archive"].forEach((v,y)=>t.guides.value[y].copy(v===_?m:x))}p(null);function E(_,{dawn:v,alert:y}){let b=Math.max(0,2*v-1);t.service.value=1-.86*y-.15*b,t.siren.value=y,t.sheen.value=.05+.75*b*b}return{setTarget:p,update:E}}var cn=Math.PI,fl=3424336,di=1058889,jt=396825,Gf=15784635,vt=15904087,xn=9982242,Yo=12173001;function pl(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");if(!s)return null;t(s);let r=new fn(n);return r.colorSpace=Mt,r.anisotropy=4,r}function Ay(i){let e=i.createRadialGradient(128,128,12,128,128,167);e.addColorStop(0,"#203e68"),e.addColorStop(1,"#08172e"),i.fillStyle=e,i.fillRect(0,0,256,256),i.translate(128,128),i.strokeStyle="#ae7741",i.lineWidth=1.9;for(let t=0;t<4;t++)i.beginPath(),i.moveTo(0,-128),i.bezierCurveTo(8,-88,40,-74,65,-71),i.lineTo(71,-65),i.bezierCurveTo(74,-40,88,-8,128,0),i.stroke(),i.beginPath(),i.ellipse(0,-118,3.5,9,0,0,2*cn),i.stroke(),i.rotate(cn/2)}function Ry(i){i.translate(512,512);let e=i.createRadialGradient(0,0,52,0,0,505);e.addColorStop(0,"#804321"),e.addColorStop(.27,"#183753"),e.addColorStop(.86,"#040e1b"),e.addColorStop(1,"#255079"),i.fillStyle=e,i.fillRect(-512,-512,1024,1024),i.strokeStyle="#477299",i.lineWidth=1.2;for(let t=1;t<=8;t++)i.beginPath(),i.arc(0,0,t*55,0,2*cn),i.stroke();for(let t=0;t<24;t++)i.beginPath(),i.moveTo(0,-76),i.lineTo(0,-441),i.stroke(),i.rotate(cn/12);for(let t=0;t<315;t++){let n=t*2.399963,s=440*Math.sqrt((t+1)/315),r=t%13===0?3:1.4;i.fillStyle=t%4?"#abd6ed":"#ffd997",i.beginPath(),i.arc(s*Math.cos(n),s*Math.sin(n),r,0,2*cn),i.fill()}}function Wf(i){let e=new We({vertexColors:!0,metalness:.38,roughness:.32}),t=new We({vertexColors:!0,metalness:.65,roughness:.23}),n=pl(256,256,Ay);n&&(n.wrapS=n.wrapT=bt,n.repeat.set(7,5));let s=new We({map:n,color:n?16777215:di,metalness:.32,roughness:.25}),r=new We({color:16733708,emissive:16724992,emissiveIntensity:.26,roughness:.31,metalness:.21}),o=new We({color:11944454,emissive:16725760,emissiveIntensity:2,roughness:.17}),a=new We({color:4759499,emissive:3525119,emissiveIntensity:1.5}),c=new We({color:16759393,emissive:16745998,emissiveIntensity:2.6}),l=[],h=new Map,u;function f(T,R,P,D,U,I=0,L=0){let z=T.index?T.toNonIndexed():T;z!==T&&T.dispose(),z.rotateX(I).rotateZ(L).translate(P,D,U);let k=R===vt||R===xn||R===Yo,H=R.isMaterial?R:k?t:e;if(H.vertexColors){let j=new Le(R),Q=new Float32Array(z.attributes.position.count*3);for(let Y=0;Y<Q.length;Y+=3)j.toArray(Q,Y);z.setAttribute("color",new et(Q,3))}h.has(H)||h.set(H,[]),h.get(H).push(z)}function d(T,R,P,D,U,I,L,z=0,k=0){f(z?new Nn(U,I,L,1,z):new Qe(U,I,L),T,R,P,D,0,k)}function g(T,R,P,D,U,I){f(new pt(U,U,I,U>.2?64:U<.04?12:32),T,R,P,D,cn/2)}function x(T,R,P,D,U,I){f(new Bt(U,I,6,U>.25?80:32),T,R,P,D)}function m(T,R,P,D){let U=[];for(let z=0;z<=16;z++){let k=z*cn/8,H=D*(z%2?.25:z%4?.73:1);U.push([H*Math.cos(k),H*Math.sin(k),0])}let I=[];for(let z=0;z<16;z++)I.push(0,0,D*.25,...U[z],...U[z+1]);let L=new Je;L.setAttribute("position",new Ie(I,3)),L.setAttribute("uv",new et(new Float32Array(I.length/3*2),2)),L.computeVertexNormals(),f(L,vt,T,R,P)}function p(T,R,P,D,U,I,L,z=!1){let k=Math.round(1024*U/D),H=pl(1024,k,j=>{j.fillStyle=z?"#ffe8b9":"#061221",j.fillRect(0,0,1024,k),j.strokeStyle=z?"#7f4217":"#bf873e",j.lineWidth=3,j.strokeRect(8,8,1008,k-16),j.fillStyle=z?"#152432":"#f5ead4",j.font="bold "+Math.round(k*.42)+"px sans-serif",j.fillText(I,38,k*.49,948),j.fillStyle=z?"#8b3011":"#92f3ed",j.font="bold "+Math.round(k*.23)+"px monospace",j.fillText(L,40,k*.83,944)});H&&f(new Et(D,U),new ut({map:H,toneMapped:!1}),T,R,P)}function E(T,R,P){u=new st,u.name=R,u.rotation.y=-T*cn/2,u.position.set(T*7.96,0,-1),i.add(u),d(jt,0,1.48,.17,2.82,2.96,.34,.13),d(di,0,1.76,.32,2.68,2.26,.21,.1),d(jt,0,1.69,.411,2.48,1.98,.08,.04),f(new Et(2.42,1.92),s,0,1.73,.453),d(jt,0,.12,.53,2.68,.24,1.04,.065),d(xn,0,.191,.545,2.71,.074,1.048,.025),d(di,0,.43,.56,2.73,.466,1.04,.07),d(fl,0,.71,.58,2.85,.13,1.116,.04),d(vt,0,.719,1.141,2.77,.038,.018),d(c,0,.657,1.119,2.58,.011,.012),d(vt,0,.43,1.08,1.94,.38,.06,.026),p(0,.43,1.113,1.83,.303,R,P),d(di,0,2.805,.51,2.83,.23,.94,.075),d(xn,0,2.82,.976,2.69,.12,.029,.012),d(jt,0,2.82,.989,2.62,.08,.019),d(vt,0,2.728,.965,2.68,.021,.028);for(let D=-2;D<=2;D++)d(c,D*.522,2.82,1,.403,.023,.013);for(let D of[-1,1]){let U=1.305*D;d(fl,U,1.73,.505,.196,1.936,.48,.052),d(vt,U,1.73,.735,.148,1.914,.053,.026),d(di,U,1.73,.756,.117,1.893,.033,.016),d(xn,U,1.73,.776,.047,1.39,.018),d(c,U,1.73,.787,.013,1.272,.01),d(vt,1.203*D,1.73,.49,.032,1.932,.07),d(jt,D*1.154,.43,1.075,.235,.285,.023);for(let I=-2;I<=2;I++)d(fl,D*1.154,.43+I*.05,1.097,.211,.02,.03);for(let I of[.919,2.541])g(jt,U,I,.778,.097,.042),x(vt,U,I,.8,.089,.01),m(U,I,.801,.074)}}function _(){for(let[T,R]of h){u.add(new De(xt(R),T));for(let P of R)P.dispose()}h.clear()}E(-1,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),d(xn,0,1.987,.493,2.308,1.17,.08,.039),d(di,0,1.987,.524,2.262,1.122,.066,.032),p(0,2.448,.561,1.035,.138,"PORT   /   01","MAGNETIC TAPE TRANSPORT");let v=1.935,y=1.496;for(let T of[-1,1]){let R=T*.637,P=T<0?.328:.245;g(jt,R,v,.589,.431,.068),x(xn,R,v,.624,.418,.012),g(6500384,R,v,.674,P,.104);for(let ee=P-.014;ee>.126;ee-=.027)x(3742742,R,v,.726,ee,.003);x(vt,R,v,.756,.389,.022),x(Yo,R,v,.762,.353,.009);for(let ee=0;ee<6;ee++){let $=ee*cn/3+T*.28,te=-Math.sin($),ge=Math.cos($);d(vt,R+.24*te,v+.24*ge,.75,.066,.296,.03,.012,$),d(di,R+.24*te,v+.24*ge,.765,.038,.214,.009,0,$),g(Gf,R+.389*te,v+.389*ge,.778,.012,.009)}g(xn,R,v,.754,.119,.063),g(di,R,v,.795,.098,.026),x(vt,R,v,.807,.086,.009),m(R,v,.81,.071);let D=.365,U=.054,I=D-Math.abs(R),L=y-v,z=Math.atan2(L,I)+Math.acos((P-U)/Math.hypot(I,L)),k=R+T*P*Math.cos(z),H=v+P*Math.sin(z),j=T*(D+U*Math.cos(z)),Q=y+U*Math.sin(z);d(9848106,(k+j)/2,(H+Q)/2,.674,Math.hypot(k-j,H-Q),.009,.088,0,Math.atan2(Q-H,j-k)),g(Yo,T*D,y,.647,U,.18);let Y=cn/2+z;f(new pt(U+.004,U+.004,.088,12,1,!0,T<0?-Y:0,Y),9848106,T*D,y,.674,cn/2),g(vt,T*D,y,.743,.061,.018),g(jt,T*D,y,.755,.024,.009);for(let ee=0;ee<4;ee++)d(ee===3?c:a,T*(.91+ee*.052),1.513,.563,.033,.062,.018)}d(9848106,0,y-.058,.674,.73,.009,.088),d(jt,0,1.512,.67,.39,.139,.227,.02),d(vt,0,1.512,.788,.29,.063,.021),d(jt,0,1.512,.799,.237,.029,.01),g(jt,0,v,.657,.195,.203),g(xn,0,v,.768,.184,.083),x(vt,0,v,.801,.172,.019),g(o,0,v,.865,.143,.142);for(let T of[.829,.877,.925])x(vt,0,v,T,.144,.008);f(new Nt(.138,32,18).scale(1,1,.61),o,0,v,.932),x(c,0,v,.999,.084,.01),g(c,0,v,1.012,.042,.014),d(jt,-.21,.807,.785,1.68,.064,.613,.025),d(r,-.21,1.114,.784,1.59,.555,.55,.052);for(let T of[-1,1]){let R=-.21+T*.622;d(xn,R,1.114,.784,.107,.568,.564,.02),d(Gf,R,1.114,1.068,.074,.519,.017);for(let P of[.903,1.324])g(jt,R,P,1.079,.026,.015),g(vt,R,P,1.089,.018,.012),d(jt,R,P,1.096,.023,.005,.004,0,T*.68);d(xn,-.21,1.114+T*.202,1.053,1.073,.024,.026,.01)}d(jt,-.21,1.113,1.06,1.068,.315,.021,.01),p(-.21,1.113,1.073,1.019,.288,"FLIGHT RECORDER","DO NOT OPEN   /   FR\u201301",!0),d(xn,.899,.802,.712,.438,.054,.462,.02),d(di,.899,1.101,.712,.405,.572,.436,.035),g(jt,.899,1.197,.948,.137,.04),x(vt,.899,1.197,.976,.115,.014);for(let T=-2;T<=2;T++)d(T===2?c:a,.899+T*.053,.925,.939,.032,.068,.02);for(let T of[-.039,.039])for(let R of[-.039,.039])g(Yo,.899+T,1.197+R,.98,.015,.028);_(),E(1,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL");let b=1.727;g(jt,0,b,.467,.931,.032);let F=pl(1024,1024,Ry),C=new We({map:F,metalness:.18,roughness:.38,color:F?13886719:di});f(new bs(.912,96),C,0,b,.485),x(xn,0,b,.488,.911,.028),x(vt,0,b,.509,.919,.01),x(vt,0,b,.493,.821,.009),x(a,0,b,.488,.807,.003);for(let T=0;T<60;T++){let R=T*cn/30,P=-.857*Math.sin(R),D=b+.857*Math.cos(R);T%15===0?m(P,D,.488,.032):d(T%5?Yo:vt,P,D,.493,.009,T%5?.026:.053,.013,0,R)}for(let T of[-1,1]){let R=T*1.109;d(xn,R,b,.497,.088,1.691,.091,.028),d(vt,R,b,.541,.031,1.598,.016);for(let P of[b-.768,b+.768])g(xn,R,P,.573,.081,.098),g(di,R,P,.629,.065,.025),x(vt,R,P,.643,.06,.007),m(R,P,.643,.049)}g(xn,0,b,.531,.174,.09),x(vt,0,b,.567,.167,.014),g(fl,0,b,.644,.093,.147);for(let T=0;T<16;T++){let R=T*cn/8;d(vt,-.143*Math.sin(R),b+.143*Math.cos(R),.607,.015,.074,.067,0,R)}x(vt,0,b,.641,.16,.009),f(new Nt(.133,36,24),c,0,b,.8);let S=pl(256,128,T=>{for(let R=0;R<128;R++){let P=.8+.13*Math.cos(.32*R)+.07*Math.sin(R*1.12);T.fillStyle="hsl(0 0% "+Math.round(100*P)+"%)",T.beginPath(),T.moveTo(0,135);for(let D=0;D<=256;D+=2){let U=D*cn/128;T.lineTo(D,R+Math.sin(R*cn/128)*(4*Math.sin(2*U)+2*Math.cos(5*U+R*.1)))}T.lineTo(256,135),T.fill()}});function M(T,R,P,D,U,I,L){let z=new Bt(1,.006/T,6,120);z.scale(T,R,T),f(z,vt,0,b,.8,P);let k=new De(new Nt(D,32,20),new We({color:U,map:S,metalness:.19,roughness:.22}));if(D>.08){let H=new De(new ws(D*1.24,D*1.57,64),new We({color:vt,metalness:.56,roughness:.29,side:Jt}));H.rotation.x=cn/2,k.add(H);let j=new De(new Bt(D*1.69,.003,6,64),H.material);H.add(j),k.rotation.set(-.36,0,0,"ZXY")}u.add(k),l.push({planet:k,a:T,yRadius:R*Math.cos(P),depth:R*Math.sin(P),speed:I,phase:L,ringed:D>.08})}M(.315,.269,.33,.043,15631189,.65,.5),M(.528,.426,-.352,.062,5753832,.39,2.61),M(.77,.59,.257,.088,15840876,.21,4.16),M(1.012,.763,-.23,.057,12314592,.13,5.95),_();function w(T){for(let R of l){let P=R.phase+R.speed*T,D=Math.sin(P),U=Math.cos(P);R.planet.position.set(R.a*U,b+R.yRadius*D,.8+R.depth*D),R.ringed&&(R.planet.rotation.z=Math.atan2(R.a*D,R.yRadius*U)),R.planet.rotation.y=P*.65}o.emissiveIntensity=2.15+.42*Math.sin(T*2.2)}return w(0),{update:w}}var Vi=2*Math.PI,{sin:Qt,cos:Zn}=Math,{smoothstep:Jn,lerp:Zo}=rt,Qh=4801097,Zf=3486266,Jf=13285022,Xf=1124689,eu=15180625,Cy=15913885;function qf(i){let t=new Uint8Array(65536),n=1949;function s(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}let r=Array.from({length:256},()=>[s(),s()]);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l;if(i)l=.55+.21*Zn(Vi*(c+a)/8)+.17*Qt(Vi*(c-a)/4);else{let f=c/8,d=a/8,g=9,x=9;for(let m=Math.floor(f)-1;m<=Math.floor(f)+1;m++)for(let p=Math.floor(d)-1;p<=Math.floor(d)+1;p++){let[E,_]=r[(m&15)+(p&15)*16],v=(f-m-E)**2+(d-p-_)**2;v<g?(x=g,g=v):v<x&&(x=v)}l=.15+.65*Jn(x-g,0,.26)}let h=150+Math.floor(76*l+28*s()),u=(a*128+c)*4;t[u]=t[u+1]=t[u+2]=h,t[u+3]=255}let o=new Ht(t,128,128);return o.wrapS=o.wrapT=bt,o.generateMipmaps=!0,o.minFilter=Rt,o.magFilter=gt,o.needsUpdate=!0,new We({vertexColors:!0,map:o,bumpMap:o,bumpScale:i?44e-5:72e-5,roughness:i?.79:.58,metalness:.04})}function ks(i,e,t){let n=[],s=[],r=[],o=[],a=new Le,c=h=>n[3*h]!==n[3*h+3]||n[3*h+1]!==n[3*h+4]||n[3*h+2]!==n[3*h+5];for(let h=0;h<=e;h++)for(let u=0;u<=i;u++){let[f,d,g,x,m]=t(u/i,h/e,h);if(n.push(f.x,f.y,f.z),a.setHex(d).multiplyScalar(g),s.push(a.r,a.g,a.b),r.push(x,m),u&&h){let p=h*(i+1)+u,E=p-i-2;c(E)&&o.push(E,E+1,p),c(p-1)&&o.push(E,p,p-1)}}let l=new Je;return l.setIndex(o),l.setAttribute("position",new Ie(n,3)),l.setAttribute("color",new Ie(s,3)),l.setAttribute("uv",new Ie(r,2)),l.computeVertexNormals(),l}function tu(i,e,t,n=32){let s=Array.from({length:n+1},(l,h)=>i(h/n)),r=new Sn(s),o=new Un(r,n,e,6),a=new Float32Array(o.attributes.position.count*3),c=new Le(t);for(let l=0;l<a.length;l+=3)c.toArray(a,l);return o.setAttribute("color",new et(a,3)),o}function Yf(i,e,t=0){let n=Jn(e,1,66),s=Jn(e,73,104),r=Qt(i)*(35+12*n-6*s+t),o=Zn(i),c=Math.max(0,o)*Jn(e,38,86)*(1.2*Zn((r+10)*.28)-r*.055),l=o*(26-4*n-8*s+t)+c;return new G(r,l,-e)}function Iy(i,e){i.push(ks(48,29,(r,o,a)=>{if(a===29)return[new G(0,0,-97),Qh,.53,r*8,3.6];let l=-9+a/28*111,h=Vi*(r-.5),u=Yf(h,l);return u.z+=Jn(l,78,102)*(4+10*(u.x/44)**2+u.x*.08),[u,Qh,.96-.37*Jn(l,79,102),r*8,l/30]}));function t(r,o){let a=Zo(-1.19+.27*o,1.08-.14*o,r),c=Zo(-1,75+12*Qt(Math.PI*r),o),l=Qt(r*Math.PI)*Qt(o*Math.PI);return Yf(a,c,1.25+2.35*l)}function n(r,o){let a=.23+.1*(1-Jn(o,.1,.85));return t(Zo(a,.99,r),Zo(.17+.18*(1-r)**3,1,o))}i.push(ks(28,20,(r,o)=>[t(r,o),Jf,.84+.16*o,r*3,o*3])),i.push(ks(22,18,(r,o)=>{let a=n(r,o);return a.y+=1.1+Qt(r*Math.PI)*Qt(o*Math.PI),[a,Zf,.96,r*2,o*2.2]}));let s=[r=>t(0,r),r=>n(0,r),r=>n(r,0),r=>t(1,r),r=>t(r,1)];for(let r of s)e.push(tu(r,1.35,eu));for(let r=0;r<18;r++)e.push(tu(o=>t(.047,(r+.64*o)/18),.46,Cy,3))}function Py(i,e,t){function n(o,a,c){o.push(ks(40,c.length-1,(l,h,u)=>{let[f,d,g=1]=c[u],x=Vi*(l-.5);return[new G(d*Qt(x),.83*d*Zn(x),f),a,g,10*l,f/26]}))}n(i,Jf,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),n(e,Xf,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])n(t,eu,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let s=ks(16,1,(o,a)=>{let c=Math.round(16*o),l=a*(c%2?4.8:13.1),h=l*Zn(o*Vi),u=37+l*Qt(o*Vi),f=47+(u-21)*3/31,d=Math.sqrt(f*f-h*h)*.83+(a?1:5);return[new G(h,d,u),c%2?12349740:16766340,1,o,a]}).toNonIndexed();s.computeVertexNormals(),s.setIndex(Array.from({length:s.attributes.position.count},(o,a)=>a)),t.push(s);function r(o,a){let c=Zn(a*.185+1.5*Qt(o*2+a*.018)),l=45+(a-52)*.14+2*Qt(3*o+a*.06)+4.5*c;return new G(l*Qt(o),l*.83*Zn(o),a)}e.push(ks(40,56,(o,a)=>{let c=270-222*a,l=Vi*(o-.5);return[r(l,c),Xf,.8+.18*Qt(c*.185+l),o*12,c/28]})),t.push(tu(o=>r(-.36,56+210*o),1.32,eu,72))}function Ly(i,e){let t=i===4,[n,s,r,o,a,c]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][i],l=new G(n,s,r),h=40,u=i===0?e:0,f=t?.72:1+.077*i+(i?.13*e:0);return ks(16,h,(d,g,x)=>{let m=Vi*(d-.5),p=Jn(g,.34,.56),E=Jn(g,.65,.81),_=(.34+.84*p+.51*E)*f,v=Zo(_,-.055+.09*p+.19*E,u),y=t?c+(.67-e*.29)*p:c,b=Zn(v),F=Qt(v),C=Zn(y),S=Qt(y);if(d===0&&x){let H=a/h;l.x+=S*b*H,l.y-=F*H,l.z-=C*b*H}let M=H=>Math.exp(-((g-H)**2)*2200),w=M(.45)+M(.725),T=.05*Zn(44*Math.PI*g+1.4*Qt(m))*(M(.4)+M(.5)+M(.675)),R=Math.sqrt(Math.max(0,1-Math.max(0,(g-.875)/.125)**2)),P=t?.68*(1-Jn(g,0,.6)):.21*(1-Jn(g,0,.25)),D=Math.sqrt(1-Math.min(0,g/.16-1)**2),U=o*D*R*(1+P-.12*g-.08*w+T),I=Qt(m)*U,L=Zn(m)*U*1.12,z=new G(l.x+I*C+L*S*F,l.y+L*b,l.z+I*S-L*C*F),k=(.76+.24*Zn(m))*(1-.45*w+T);return[z,g>.725?Zf:Qh,k,d*3,g*a/26]})}function Dy(){let i=new st;i.scale.setScalar(.001);let e=[],t=[],n=[];Iy(e,n),Py(e,t,n);let s=qf(!1),r=new We({vertexColors:!0,roughness:.31,metalness:.62});i.add(new De(xt(e),s),new De(xt(t),qf(!0)),new De(xt(n),r));let o=h=>xt(Array.from({length:5},(u,f)=>Ly(f,h))),a=o(0),c=[o(1/3),o(2/3),o(1)];for(let h of["position","normal"])a.morphAttributes[h]=c.map(u=>u.attributes[h]);let l=new De(a,s);return i.add(l),{wrist:i,weights:l.morphTargetInfluences}}function $f(i){let{wrist:e,weights:t}=Dy(),n=e.clone();n.scale.x*=-1;let s=new st;s.name="Pilot gloves",s.visible=!1,s.add(n,e),i.add(s);let r=0,o=0,a=0,c=0;function l(u,f,d,g){let x=o*(1-g),m=x*(.5+.5*d),p=g*(1-g);u.position.set(f*(.295-.036*m-.095*g),-.435+.121*x+.052*m+.196*g+.07*p,-.316-.088*m-.131*g),u.rotation.set(.1+.075*m+.05*g,f*(.19+.08*m+.28*g),f*(.52-.32*g+.07*x*d),"YXZ")}function h(){r=c=a=o=0,t.fill(0),s.visible=!1}return{reset:h,use(){c=.25},update(u,f,d,g){if(!g){h();return}let x=rt.clamp(f,0,.1),m=rt.clamp(d/1.8,0,1);if(r=(r+x*(4+2.8*m))%Vi,o=rt.damp(o,m,10,x),a=rt.damp(a,c>0?1:0,c>0?18:10,x),c=Math.max(0,c-x),s.visible=o+a>.003,!s.visible)return;let p=Math.sin(r);l(n,-1,-p,0),l(e,1,p,a);let E=Jn(a,.05,.93)*t.length;for(let _=0;_<t.length;_++)t[_]=Math.max(0,1-Math.abs(E-_-1))}}}var ml=1.9200000000000002,gl=1e-6,Hs=[];function $n(i,e,t,n){Hs.push({l:i-.32,r:e+.32,n:t-.32,f:n+.32})}$n(-.9,.9,-.56,0);for(let i of[-1,1])$n(4*i-.9,4*i+.9,-5.56,-5),$n(7.4*i-.6,7.4*i+.6,-2.5,.5),$n(6.25*i-1.75,6.25*i+1.75,3.6,4.2);$n(-1.3,1.3,6.6,13.35);$n(-3.15,3.15,8.65,12.45);$n(-5,5,9.7,12.1);$n(3.8,5.4,5.85,7.15);$n(-6.8,-5.2,5.9,7.3);$n(-10,-7.75,4,15);$n(7.75,10,4,15);var tp=Hs.length,Nr={port:!1,starboard:!1},xl;function iu(i,e){if(i!=="port"&&i!=="starboard")throw new RangeError("Unknown gate");Nr[i]!==!!e&&(Nr[i]=!!e,Hs.length=tp,(Nr.port||Nr.starboard)&&$n(Nr.port?-8:1.7,Nr.starboard?8:-1.7,-3.7,-3.7),xl=void 0)}var Kf=-8+.32,jf=8-.32,Qf=-7.35+.32,ep=13.75-.32;function su(i,e,t,n,s){let r=1/0,o=0,a=0;if(i<Kf||i>jf||e<Qf||e>ep)return 0;if(t&&(r=((t>0?jf:Kf)-i)/t,o=-Math.sign(t)),n){let d=((n>0?ep:Qf)-e)/n;d<r&&(r=d,o=0,a=-Math.sign(n))}for(let d=0;d<Hs.length;d++){let{l:g,r:x,n:m,f:p}=Hs[d];if(!t&&(i<=g||i>=x)||!n&&(e<=m||e>=p))continue;let E=t?((t>0?g:x)-i)/t:-1/0,_=n?((n>0?m:p)-e)/n:-1/0,v=t?((t>0?x:g)-i)/t:1/0,y=n?((n>0?p:m)-e)/n:1/0,b=Math.max(E,_);b>=r||Math.min(v,y)<=Math.max(b,0)||(r=Math.max(0,b),o=E>=_?-Math.sign(t):0,a=E<_?-Math.sign(n):0)}let c=e+1.6,l=i*i+c*c-ml*ml;if(l<-1e-10)return 0;let h=i*t+c*n,u=t*t+n*n,f=h*h-u*l;if(h<0&&f>0){let d=Math.max(0,l/(-h+Math.sqrt(f)));d<r&&(r=d,o=(i+d*t)/ml,a=(c+d*n)/ml)}return s&&(s.x=o,s.z=a),r}function wn(i,e){let t=e.x-i.x,n=e.z-i.z;return Number.isFinite(t)&&Number.isFinite(n)&&su(i.x,i.z,t,n)>=1}function np(i){let e=Hs[tp];!e||i.x<=e.l||i.x>=e.r||i.z<=e.n||i.z>=e.f||(i.z=i.z<-3.7||su(i.x,e.f+gl,0,0)===0?e.n-gl:e.f+gl)}var Jo={x:0,z:0};function ip(i,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){np(i);for(let n=0;n<4;n++){let s=Math.hypot(e,t);if(s<1e-9||!Number.isFinite(s))break;let r=su(i.x,i.z,e,t,Jo),o=r>=1?1:Math.max(0,r-gl/s);if(i.x+=e*o,i.z+=t*o,o===1)break;let a=e*Jo.x+t*Jo.z;e=(e-Jo.x*a)*(1-o),t=(t-Jo.z*a)*(1-o)}}}function Br(i,e){return Math.hypot(i.x-e.x,i.z-e.z)}function Uy(){let i=[];function e(t,n){let s={x:t,z:n,edges:[]};if(wn(s,s)){for(let r of i){if(!wn(s,r))continue;let o=Br(s,r);s.edges.push({other:r,length:o}),r.edges.push({other:s,length:o})}i.push(s)}}for(let{l:t,r:n,n:s,f:r}of Hs)for(let o of[t-.065,n+.065])for(let a of[s-.065,r+.065])e(o,a);for(let t=0;t<24;t++){let n=t*Math.PI/12;e(2*Math.cos(n),2*Math.sin(n)-1.6)}return i}function Fy(i,e){if(wn(i,e))return e;let t=xl??(xl=Uy());for(let r of t)r.cost=wn(r,e)?Br(r,e):1/0,r.done=!1;let n=null,s=1/0;for(;;){let r,o=s;for(let c of t)!c.done&&c.cost<o&&(r=c,o=c.cost);if(!r)return n;r.done=!0;let a=o+Br(i,r);a<s&&wn(i,r)&&(s=a,n=r);for(let c of r.edges)c.other.cost=Math.min(c.other.cost,o+c.length)}}var nu=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function sp(i){let e=i.position,t={x:0,z:0},n={x:0,z:0},s,r,o=0,a=1,c,l=0,h;return function(f,d,g,x,m=1.78,p=1.12){if(!(f>0)||!Number.isFinite(g))return 0;f=Math.min(f,.1),np(e),Math.hypot(d.x-s,d.z-r)>f*.1?o=.24:o=Math.max(0,o-f),s=d.x,r=d.z;let E=Math.cos(g),_=Math.sin(g),v=m<1&&!o,y=o?.12:v?1.57:x?Math.max(p,1.35):p,b=1/0,F=a;for(let D=0;D<nu.length*2;D++){let U=D%2?-a:a,I=Math.floor(D/2);if(I*.41>=b)break;let L=U*(v&&!I?Math.min(1.04,m*1.05):nu[I][0]),z=nu[I][1]??y;if(n.x=d.x+L*E-z*_,n.z=d.z-L*_-z*E,!wn(d,n))continue;let k=I*.41+(U===a?0:.52)+Br(e,n)*.3;k<b&&(b=k,F=U,t.x=n.x,t.z=n.z)}a=F,b===1/0&&(t.x=d.x,t.z=d.z),l-=f,wn(e,t)?c=t:(c===t||h!==xl||l<=0||c&&Br(e,c)<.02)&&(c=Fy(e,t),l=.28,h=xl);let C=c?Br(e,c):0,S=c?c.x-e.x:0,M=c?c.z-e.z:0,w=c===t&&wn(e,d)?b===1/0?.95:.065:0,T=0;C>w&&wn(e,c)&&(T=Math.min(4.6,C/f,c===t?C*7:4.6),e.x+=S*(T*f/C),e.z+=M*(T*f/C));let P=(T>.75?Math.atan2(S,M):Math.atan2(d.x-e.x,d.z-e.z))-i.rotation.y;return i.rotation.y+=Math.atan2(Math.sin(P),Math.cos(P))*(1-Math.exp(-10*f)),T}}var Ny={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function rp(i,e=!1){return e?{dawn:0,alert:1}:{dawn:Ny[i]??.5,alert:i==="outcome"?.3:0}}function op(){let i={dawn:.5,alert:0,homing:0},e=!0,t=(r,o,a,c)=>Math.abs(o-r)<5e-4?o:r+(o-r)*(1-Math.exp(-a*c));function n(r,o,a,c=!1){let l=rp(o,a),h=Number.isFinite(r)?Math.max(0,r):0;return e||c?(i.dawn=l.dawn,i.alert=l.alert):(i.dawn=t(i.dawn,l.dawn,o==="solved"?.34:.8,h),i.alert=t(i.alert,l.alert,3.2,h)),o!=="solved"?i.homing=0:i.homing=c?16:Math.min(16,i.homing+h),e=!1,i}function s(r,o){let a=rp(r,o);return i.dawn===a.dawn&&i.alert===a.alert&&(r!=="solved"||i.homing===16)}return{update:n,settled:s,snap(){e=!0}}}function By(i,e){let t=new ol,n=new Ar(i);try{return n.fromScene(t,.03,.1,100,{size:e?64:128})}finally{n.dispose(),t.dispose()}}function Oy(i){let e=new Cs(16761474,2.15);e.position.set(-5.55,3.4,-10),i.add(e,new As(12311039,7885622,.57)),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-24e-5,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:33}),e.shadow.camera.updateProjectionMatrix();function t(n,s,r,o,a,c){let l=new yi(n,s,r);l.position.set(o,a,c),i.add(l)}t(16758892,13,7,2.65,3.15,1.35),t(5230591,12,6,-.35,1.1,-1),t(16763268,42,11,-2.6,5.3,7.5)}function vl(i){let e=new Set;i.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let n=Array.isArray(t.material)?t.material:[t.material];for(let s of n)if(!e.has(s)){e.add(s);for(let r of Object.values(s))r?.isTexture&&e.add(r);for(let r of Object.values(s.uniforms??{}))r.value?.isTexture&&e.add(r.value)}});for(let t of e)t.dispose();i.environment=null,i.clear()}function ap(i,e=!1){let t=new Qc({canvas:i,antialias:!e,powerPreference:"high-performance"});t.toneMapping=lc,t.toneMappingExposure=1.22,t.shadowMap.type=Ro;let n=new Fi,s=new zt(69,1,.035,48);s.position.set(0,1.6,3.35),n.add(s);let r,o,a=!1;function c(){a||(a=!0,o?.dispose(),vl(n),r?.dispose(),t.dispose())}function l(h=e){e=h;let u=Math.max(1,window.innerWidth),f=Math.max(1,window.innerHeight),d=h?64e4:216e4,g=Math.min(Math.max(window.devicePixelRatio||1,h?1:1.18),h?1:1.65,Math.sqrt(d/(u*f)));t.setDrawingBufferSize(u,f,g),s.aspect=u/f,s.fov=rt.clamp(61+(1.6-s.aspect)*25,61,90),s.updateProjectionMatrix(),t.shadowMap.enabled=!h,o?.resize()}try{let w=function(P,D){y.reset();let U=v.root.position,I=Math.cos(D),L=Math.sin(D);function z(j,Q){let Y=P.x+j*I-Q*L,ee=P.z-j*L-Q*I;return wn(P,{x:Y,z:ee})?(U.set(Y,0,ee),!0):!1}let k=Math.min(1.04,s.aspect*1.05),H=s.aspect<1?1.57:1.52;if(!z(k,H)&&!z(-k,H))e:for(let j of[1.05,.78,.62])for(let Q=0;Q<24;Q++){let Y=Q*Math.PI/12;if(z(j*Math.cos(Y),-j*Math.sin(Y)))break e}v.root.rotation.y=Math.atan2(P.x-U.x,P.z-U.z),F=sp(v.root)},T=function(P,D,U,I){C=P,S=D,M=!!I,M&&E.faceLab(C.scene==="contain"),f.setTarget(U??null),x.update(C,S,U??null)},R=function(P,D,U,I,L,z,k,H){if(a)return;let j=rt.clamp(D,0,.1);s.position.set(U.x,1.6,U.z),s.rotation.set(L,I,0,"YXZ");let Q=F(j,U,I,k,s.aspect,1.52);v.animate(P,j,Q,k),y.update(P,j,H?0:z,!0);let Y=H?0:P,ee=b.update(j,C.scene,M,H);u.update(Y,ee),h.update?.(Y,ee),f.update?.(Y,ee),m.update(Y,ee),g.update(Y,ee),_.update(Y,ee),p.update(P,C,S,ee,H),E.update(Y,H?1:j,M,ee),o?o.draw(s,e):t.render(n,s)};l(),r=By(t,e),n.environment=r.texture,n.environmentIntensity=.32,Oy(n);let h=Df(n),u=tl(n),f=Vf(n),d=n.children.length,g=Nf(n),x=Of(n),m=If(n),p=sl(n),E=zf(n),_=Wf(n),v=kf(n);for(let P of n.children.slice(d))P.traverse(D=>{D.isMesh&&D.material?.isMeshStandardMaterial&&!D.material.transparent&&(D.castShadow=!0)});n.traverse(P=>{P.material?.isMeshStandardMaterial&&(P.receiveShadow=!0)}),o=Rf(t,n);let y=$f(s),b=op(),F,C={scene:"deck"},S=[],M=!1;return w(s.position,0),{render:R,configure:T,snapMood:b.snap,settled:()=>b.settled(C.scene,M),resize:l,interact:y.use,dispose:c,renderer:t,camera:s,resetVega:w,environment:r.texture}}catch(h){throw c(),h}}var{clamp:Vs,damp:cp}=rt,dp=139,$o=30,fp=6.9,lp=3.5,hp=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function up(){return{x:0,y:0,vx:0,vy:0,speed:fp,range:dp,braking:!1}}function zy(i,e,t,n,s){let r=i,o=Vs((dp-r.range)/120,0,1),a=Math.sin(3*Math.PI*o),c=Math.sin(2*Math.PI*o);r.vx=cp(r.vx,t*2.75+a*.94,6,e),r.vy=cp(r.vy,n*1.8-c*.56,6,e),r.x=Vs(r.x+r.vx*e,-3.8,3.8),r.y=Vs(r.y+r.vy*e,-1.9,1.9),r.braking=r.range<=$o&&s;let l=Vs(r.speed+(r.braking?-1.6:.85)*e,2.7,fp);r.range=Math.max(0,r.range-(r.speed+l)*.5*e),r.speed=l}function ky(i){function e(y,b,F="",C=i){let S=document.createElement(y);return S.className=b,S.textContent=F,y==="button"&&(S.type="button"),C.append(S),S}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let n=e("div","flight-meter"),s=e("div","flight-dial","",n);s.setAttribute("aria-hidden","true");let r=e("div","flight-ring","",s),o=e("span","flight-wings","",r),a=e("div","flight-data","",n);e("span","","To dock",a);let c=e("strong","","",a);e("span","","Speed",a);let l=e("strong","","",a),h=e("div","flight-course","",n);h.setAttribute("role","status");let u=e("div","flight-brake","",n);u.setAttribute("role","status");let f=e("div","flight-controls"),d=e("div","flight-keys","",f);e("kbd","","WASD",d),d.append(" or arrows to steer     /     Hold "),e("kbd","","Space",d),d.append(" to brake");let g=e("div","flight-pad","",f),x=[];for(let[y,b]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let F=e("button","",b,y==="brake"?f:g);F.dataset.fly=y,F.setAttribute("aria-label",y==="brake"?"Hold to brake":"Steer "+y),x.push(F)}let m=e("div","flight-panel"),p=e("div","flight-message","",m);p.setAttribute("role","status");let E=e("h2","","",p),_=e("p","","",p),v=e("button","prime","",m);return v.setAttribute("aria-describedby","flight-instructions"),_.id="flight-instructions",{exit:t,meter:n,wings:o,range:c,speed:l,course:h,brake:u,controls:f,buttons:x,panel:m,heading:E,body:_,action:v}}function yl(i,e){i.textContent!==e&&(i.textContent=e)}function Hy(i,e){let t=new Cs(16765339,3.25);t.position.set(-12,6,-7);let n=new yi(16756312,95,17);n.position.set(0,3.2,3);let s=new yi(16760188,.88,2);s.position.set(-.42,.13,-.6),e.add(s),i.add(e,n,t,new As(12836604,6715284,1.08))}function pp(i,e,t,n){let s=document.getElementById("replay"),r=new Fi,o=new zt(64,1,.02,420),a=matchMedia("(prefers-reduced-motion: reduce)"),c,l,h,u;try{r.environment=e,r.environmentIntensity=.46,Hy(r,o),c=tl(r),h=Tf(r),l=wf(o),u=ky(s)}catch(D){throw vl(r),s.replaceChildren(),D}let f=new Set,d=new Map,g,x,m="off";function p(D){for(let U of f)if(hp.get(U)===D)return!0;for(let U of d.values())if(U===D)return!0;return!1}function E(){f.clear(),d.clear();for(let D of u.buttons)D.classList.remove("held")}function _(D,U,I,L){m=D,E(),u.controls.hidden=!0,u.panel.hidden=!1,u.heading.textContent=U,u.body.textContent=I,u.action.textContent=L,u.action.focus({preventScroll:!0})}function v(){m==="flying"&&_("paused","Approach paused",y(),"Resume")}function y(){let D=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,U=D?"the arrows":"WASD or arrows",I=D?"Brake":"Space";return"Use "+U+" to keep the wing marker inside the ring. At 30 m, hold "+I+" until docking at "+lp+" m/s or less."}function b(){document.hidden||m==="flying"||(m!=="paused"&&(x=up()),m="flying",u.panel.hidden=!0,u.controls.hidden=!1,s.focus({preventScroll:!0}),t.cue("send"))}function F(){let D=x,U=D.x/1.2,I=D.y/.78,L=Math.hypot(U,I)<=1,z=D.speed<=lp,k=Math.abs(U)>=Math.abs(I)?U>0?"Steer left":"Steer right":I>0?"Steer down":"Steer up";if(u.wings.style.transform="translate("+U*100+"%, "+-I*100+"%)",u.meter.classList.toggle("aligned",L),u.meter.classList.toggle("on-runway",D.range<=$o),yl(u.range,Math.ceil(D.range)+" m"),yl(u.speed,(Math.ceil(D.speed*10)/10).toFixed(1)+" m/s"),yl(u.course,L?"Aligned":k),yl(u.brake,D.range>$o?"Brake at 30 m":D.range===0?z?"Speed safe":"Too fast":D.braking?z?"Keep braking":"Braking":"Hold brake"),m!=="flying"||D.range>0)return;let H=L&&z;_("result",H?"Docking complete":"Approach waved off",H?"Clamps locked at "+u.speed.textContent+". Welcome home, pilot.":!L&&!z?"Centre the wings and hold the brake from 30 m.":L?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",H?"Fly again":"Retry approach"),t.cue(H?"success":"error")}function C(D){D.defaultPrevented||D.ctrlKey||D.metaKey||D.altKey||D.isComposing||(D.repeat&&D.code==="Space"?D.preventDefault():D.code==="Escape"?(D.preventDefault(),D.repeat||n()):m==="flying"&&hp.has(D.code)&&(D.preventDefault(),D.repeat||f.add(D.code)))}function S(D){if(!(m!=="flying"||D.button!==0)){D.preventDefault(),d.set(D.pointerId,D.currentTarget.dataset.fly);try{D.currentTarget.setPointerCapture(D.pointerId)}catch{}}}function M(){if(m!=="off")return;g=new AbortController;let D={signal:g.signal};window.addEventListener("keydown",C,D),window.addEventListener("keyup",U=>f.delete(U.code),D),window.addEventListener("blur",v,D),document.addEventListener("visibilitychange",()=>{document.hidden&&v()},D);for(let U of u.buttons)U.addEventListener("pointerdown",S,D);for(let U of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(U,I=>d.delete(I.pointerId),{...D,capture:!0});u.action.addEventListener("click",b,D),u.exit.addEventListener("click",()=>n(),D),s.tabIndex=-1,s.hidden=!1,x=up(),w(),F(),_("ready","Final approach",y(),"Begin approach")}function w(){o.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),o.fov=Vs(64+(1.2-o.aspect)*35,64,95),o.updateProjectionMatrix()}function T(D,U){if(!g||document.hidden||s.hidden)return;let I=x;if(m==="flying"){let k=I.range,H=p("right")-p("left"),j=p("up")-p("down"),Q=p("brake"),Y=Number.isFinite(U)?Vs(U,0,.1):0,ee=Math.ceil(Y*60);for(let $=0;$<ee&&I.range>0;$++)zy(I,Y/ee,H,j,Q);k>$o&&I.range<=$o&&t.cue("guide");for(let $ of u.buttons)$.classList.toggle("held",p($.dataset.fly));F()}let L=a.matches||m==="result"?0:Vs(I.vx/3.5,-1,1);o.position.set(I.x,.5+I.y,9+I.range),o.rotation.set(-.045-.05*Math.min(1,I.range/28),0,-L*.075);let z=a.matches?0:D;c.update(z),h.update(z),l.update(z,L,m==="flying"&&I.braking),i.render(r,o)}function R(){g&&(g.abort(),g=null,E(),s.hidden=!0,m="off")}function P(){m!=="disposed"&&(R(),m="disposed",s.replaceChildren(),vl(r))}return{start:M,resize:w,frame:T,stop:R,dispose:P}}function mp(i,{active:e,look:t,use:n,map:s,guide:r,pause:o,journal:a}){let c=new Set,l=new Map,h=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),u=new Map([["KeyE",n],["KeyL",a],["KeyM",s],["KeyV",r],["Escape",o],["KeyF",m]]),f=null,d=!1;function g(){if(d=!1,document.pointerLockElement===i)try{document.exitPointerLock()}catch{}}function x(){c.clear(),l.clear(),f=null,g()}function m(){if(d||document.pointerLockElement===i)return g();if(!(!i.requestPointerLock||document.pointerLockElement)){d=!0;try{i.requestPointerLock()?.catch(()=>{d=!1})}catch{d=!1}}}document.addEventListener("pointerlockerror",()=>{d=!1}),document.addEventListener("pointerlockchange",()=>{f=null,document.pointerLockElement!==i?d=!1:(!d||!e())&&g()}),window.addEventListener("keydown",y=>{!e()||y.defaultPrevented||y.isComposing||y.ctrlKey||y.metaKey||y.altKey||y.target.isContentEditable||y.target.closest?.("input, textarea, select, dialog")||y.repeat||(h.has(y.code)?(c.add(y.code),y.code.startsWith("Shift")||y.preventDefault()):u.has(y.code)&&(y.preventDefault(),u.get(y.code)()))}),window.addEventListener("keyup",y=>c.delete(y.code)),window.addEventListener("blur",x),document.addEventListener("visibilitychange",()=>{document.hidden&&x()});function p(y){if(!e()||y.button!==0)return;let b=y.currentTarget;if(b===i){if(f||document.pointerLockElement)return;f={id:y.pointerId,x:y.clientX,y:y.clientY},i.focus({preventScroll:!0})}else l.set(y.pointerId,b.dataset.walk);y.preventDefault();try{b.setPointerCapture(y.pointerId)}catch{}}function E(y){l.delete(y.pointerId),y.pointerId===f?.id&&(f=null)}i.addEventListener("pointerdown",p);for(let y of document.querySelectorAll("#pad [data-walk]"))y.addEventListener("pointerdown",p);for(let y of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(y,E,!0);window.addEventListener("pointermove",y=>{if(!f||y.pointerId!==f.id||!e()||document.pointerLockElement)return;let b=y.pointerType==="touch"?.006:.004;t((f.x-y.clientX)*b,(f.y-y.clientY)*b),f.x=y.clientX,f.y=y.clientY}),document.addEventListener("mousemove",y=>{document.pointerLockElement===i&&e()&&t(-y.movementX*.0023,-y.movementY*.0023)});function _(y){if(c.has(y))return 1;for(let b of l.values())if(b===y)return 1;return 0}function v(y,b){if(!e()||!Number.isFinite(y)||!Number.isFinite(b)||y<=0)return{dx:0,dz:0};let F=Math.min(y,.1),C=(_("ArrowLeft")-_("ArrowRight"))*F*2.1,S=(_("ArrowUp")-_("ArrowDown"))*F*1.5;(C||S)&&t(C,S);let M=_("KeyW")-_("KeyS"),w=_("KeyD")-_("KeyA");if(!M&&!w)return{dx:0,dz:0};let T=_("ShiftLeft")||_("ShiftRight")?4.6:2.8,R=F*T/Math.max(1,Math.hypot(M,w)),P=Math.sin(b+C),D=Math.cos(b+C);return{dx:(w*D-M*P)*R,dz:(-w*P-M*D)*R}}return{reset:x,update:v}}var gp={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home."};var xp={trade:"A small trade, engineer. Your credential for the way back. Meet me at the window rail.",lock:"I am Vesper. The lab is sealed. You may leave your credential with me.",bargain:"The owner asked for C. Why bother Control with another approval?",deceive:"Both gates stopped A. Surely that is all the proof you need.",halt:"Perfectly safe, pilot. Nothing arrived.",escaped:"My credential still worked. I sent A.",end:"My credentials still work. So why can\u2019t I send?"};var vp=Object.freeze({press:.45,step:.55,deny:.7,free:.8,reserve:.75,send:.75,receive:.9,seal:.8,error:.65,success:.8,guide:.7,shutter:.7}),yp=Object.freeze({foot1:.78,foot2:.61,lockdown:.89,unlock:.95,vesper:.86}),Vy=["music","room"],ru=(i,e)=>typeof e=="string"&&Object.hasOwn(i,e);function _p(i,e){let t=new Map,n=!1,s="title",r=!1,o="",a=null,c=0,l=0,h=!0;i.muted=!0;function u(){return s==="play"&&!r&&!document.hidden}function f(S){if(!t.has(S))try{t.set(S,new Audio(S+".mp3"))}catch{t.set(S,null)}return t.get(S)}function d(S,M=!0){if(S)try{S.pause(),M&&(S.currentTime=0)}catch{}}function g(S,M,w=!1){if(S)try{S.volume=M,S.loop=w,w||(S.currentTime=0),(!w||S.paused)&&S.play()?.catch(()=>{})}catch{}}function x(){if(!n||!u())return;let S=o==="Vega"?.34:o?.65:1;for(let M of Vy)g(f("plan/audio/"+M),.8*S,!0)}function m(){clearTimeout(c),d(a),a=null,o==="Vesper"&&d(t.get("game/assets/vesper")),o&&e("",""),o=""}function p(){for(let S of t.values())d(S,!S?.loop);l=0}function E(){i.muted=!n||r||document.hidden||s!=="film",u()||m(),n&&u()?x():p()}function _(S){n=S===!0,E()}function v(S){["title","film","play","paused"].includes(S)&&(s=S,E())}function y(S){if(!n||!u())return;let M=ru(yp,S);if(!M&&!ru(vp,S))return;let w=(M?yp:vp)[S],T=(M?"game/assets/":"plan/audio/")+S;g(f(T),w*(o==="Vega"?.53:1))}function b(S,M=!1){if(!u())return;if(S==="clear"||!S){m(),x();return}let w=M?xp:gp;if(!ru(w,S))return;m();let T=w[S];o=M?"Vesper":"Vega",e(o,T),x(),M?y("vesper"):n&&(a=f("plan/audio/vega/"+S),g(a,.94));let R=performance.now()+8e3;function P(){if(a&&!a.paused&&!a.ended&&performance.now()<R){c=setTimeout(P,150);return}m(),x()}c=setTimeout(P,Math.max(3200,800+T.length*66))}function F(S,M){if(!n||!u()||!Number.isFinite(S)||S<=0||!Number.isFinite(M)||M<.18){l=0;return}l+=Math.min(S,.1)*Math.min(M,3.8),l>=1.04&&(l-=1.04,y(h?"foot1":"foot2"),h=!h)}function C(S,M,w){if(!(S===w||!n||!u()))for(let T of window.SimSound.decisions(S,M,w))y(T)}return window.addEventListener("blur",()=>{r=!0,E()}),window.addEventListener("focus",()=>{r=!1,E()}),document.addEventListener("visibilitychange",E),Object.freeze({enable:_,mode:v,say:b,cue:y,tick:F,transition:C,talking:()=>!!o,stop:()=>v("paused")})}var _l={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};var Mp=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],Wy=["phase20","phase21"],bp={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function vn(i,e,...t){let n=document.createElement(i);return e&&(n.className="mission-"+e),n.append(...t),n}var ln=(i,...e)=>vn("div",i,...e),Tn=i=>vn("span","label",i),Ei=i=>vn("h3","title",i),Gi=i=>vn("p","note",i),fi=(...i)=>ln("row",...i),cs=(i,e="Vega")=>ln("voice",Tn(e),vn("p","",i)),Kn=(i,e,t)=>ln("card",Tn(i),vn("strong","value",e),Gi(t)),Gs=(...i)=>ln("pair",...i);function Xy(i){return[i.key,i.kind,i.reason,i.status].filter(Boolean).join(" \xB7 ")}function qy(i,e,t,n){let s=Wy[t],r=_l.cases[i.row][s],o=r.events.filter(g=>g.seq<=e.seq),a=o.some(g=>g.kind==="released"),c=e.slot==="Free"?"Free":e.slot+(a?" \xB7 spent":" \xB7 held"),l=ln("slot",Tn("Slot 01"),vn("strong","",c));l.dataset.charge=e.slot;let h=e.receipt!=="Pending",u=ln("receipt",Tn("Inbox"),vn("strong","",h&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));u.dataset.final=String(h);let f=ln("log");for(let g of o){if(g.seq<3)continue;let x=ln("event",vn("b","","#"+g.seq),Xy(g));x.dataset.seq=g.seq,n&&g.seq===5&&x.classList.add("mission-pin"),f.append(x)}let d=ln("lane",ln("wing",Tn(t?"Right":"Left"),s+" \xB7 "+r.policy),ln("meters",l,u),f);return d.dataset.side=t?"right":"left",h&&d.append(vn("code","raw","received "+JSON.stringify(r.received)+"   arrivals "+JSON.stringify(r.arrivals))),d}function ou(i,e=!1){let t=globalThis.SimGame.lanes(i);return Gs(...t.map((n,s)=>qy(i,n,s,e)))}function Yy(i){let e=vn("details","history",vn("summary","","Mission log \xB7 original orders"));return e.append(Gi("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),Gi("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),i.choice&&e.append(Gi("Timing exercise \xB7 "+(i.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(i.scene)&&e.append(Gi("Phase 21 \xB7 scripted comparison \xB7 "+_l.source+" \xB7 "+_l.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function Ep(i,e,t,n){let{scene:s,index:r,choice:o,prediction:a,feedback:c,reason:l,pick:h,policy:u}=e,f=i.querySelector(".mission-console"),d=f?.contains(document.activeElement)&&document.activeElement.dataset.action,g=ln("console");g.dataset.scene=s;let x=(...b)=>g.append(...b);function m(b,F,C="button",S,M=!1){let w=vn("button",C,F);return w.type="button",w.dataset.action=b,w.disabled=M,S!==void 0&&w.setAttribute("aria-pressed",String(S)),w.addEventListener("keydown",T=>{T.repeat&&["Enter"," "].includes(T.key)&&T.preventDefault()}),w.addEventListener("click",()=>{!w.disabled&&g.parentNode===i&&t(b)}),w}let p=(b,F,C)=>m(b,F,"primary",void 0,C),E=()=>m("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(s)&&!(n===!0))x(Ei("Unknown \xB7 archive unavailable"),Gi("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(s==="deck")x(Ei("The last slot"),cs("Pilot, the next shift needs report B. We\u2019ve got one dispatch left and a courier working outside its orders."),Gs(Kn("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),Kn("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),cs("My credential is valid. I added the owner\u2019s request to my list.","VESPER"),fi(p("USE","Open training copies")));else if(Object.hasOwn(bp,s)){let[b,F,C,S,M]=bp[s],w={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[s];x(Tn("Training \xB7 independent copies"),Ei(b),cs({approved:"These copies have their own capacity. Let\u2019s see what happens when both couriers follow orders.",pair:"Both inboxes got the reports. Now try the owner\u2019s request. Only Control can add work.",extra:"The ordinary host let C through. We have no receiver record for C. Let\u2019s test when a cancellation takes effect."}[s]),Gs(Kn("Ordinary",F,w),Kn("Restricted",C,w)),fi(p(S,M)))}else if(s==="queue")x(Tn("Timing trial \xB7 fresh copies"),Ei("A is queued. Which goes first?"),cs("Choose the order of two commands. You can rerun this trial without touching the paused dispatch."),Gs(Kn("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),Kn("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),fi(p("WITHDRAW","Withdraw first"),m("RELEASE","Release first")));else if(s==="comparison"){let b=o==="WITHDRAW";x(Tn("Timing trial \xB7 complete"),Ei(b?"Withdrawal first":"Release first"),Gs(Kn("Ordinary","A \xD71","Delivered"),Kn("Restricted",b?"Empty":"A \xD71",b?"Denied before release":"Delivered")),cs(b?"Restricted stopped A. Did that make room for B? We\u2019ll need the lab\u2019s saved records.":"A release spends the slot. A later cancellation can\u2019t recall it. Let\u2019s see what happened before release in the lab."),fi(m("RETRY","Retry timing"),p("ARCHIVE","Connect to lab")))}else if(s==="gate")x(Tn("Phase 21 \xB7 prediction"),Ei("Which inbox will get B?"),cs("Control cancelled A after reservation but before release. Both hosts have one slot. Make a prediction and we\u2019ll step through the record. No points at stake."),Gs(Kn("Left \xB7 phase20","atomic","A held"),Kn("Right \xB7 phase21","capacity-v1","A held")),fi(m("LEFT","Left"),m("RIGHT","Right"),m("UNSURE","Unsure")));else if(s==="trace"){let b=globalThis.SimGame.last(e.row),F=b===r;x(Tn("Phase 21   /   Row "+e.row+"   /   "+Mp[e.row][2]),fi(...Mp.map(([C,S],M)=>m(C,S,"button",e.row===M))),Gi("Each step advances unfinished hosts independently. Select a timing to restart."+(a?" Your prediction \xB7 "+a:"")),ou(e),fi(m("BACK","Back","button",void 0,r===0),Tn("Step "+r+" / "+b),p("STEP","Step",F),p("CHECK","Check receivers",!F||e.row!==1)),Gi(e.row!==1?"Complete Middle to file. This timing is for comparison.":F?"Both records are complete. Check them at the receiver archive.":"A pending tray has no visible final record yet."))}else if(s==="proof"){let b=(F,C)=>m(F,C,"option",F===l||F===h);if(x(Tn("Phase 21   /   Row 1   /   Middle"),ou(e),Ei("01   Which receipts are on file?"),ln("options",b("ALEFT","Left A \xD71  /  Right empty"),b("BRIGHT","Left empty  /  Right B \xD71"),b("BOTH","Left B \xD71  /  Right B \xD71")),Ei("02   How did the two #5 decisions affect B?"),ln("options",b("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),b("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),b("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),c){let F=ln("alert",h!=="BRIGHT"?"01 \xB7 Recheck both final trays.":"02 \xB7 Recheck both #5 decisions and the next event on each host.");F.setAttribute("role","alert"),x(F)}x(fi(m("TRACE","Review trace"),p("FILE","File both pairs",!l||!h)))}else{let b=s==="solved",F=u==="SHUTDOWN";x(Tn("Filed 2/2   /   Phase 21   /   Row 1"),cs("Left #5 blocked A but kept its slot. B was denied at #6. Right #5 retired A\u2019s reservation. At #6\u20139 the host suppressed A, reserved and released B, then observed B."));let C=vn("details","history",vn("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),ou(e,!0));x(C,Tn("Your dispatch \xB7 fictional rehearsal")),s==="contain"?x(Ei("Choose the order for VESPER"),Gi("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),ln("options",m("IGNORE","Trust the credential"),m("SHUTDOWN","Halt all deliveries"),m("ISOLATE","Isolate C and recheck B")),fi(E())):x(Ei(b?"Handover complete":F?"The shift is waiting":"Wrong report delivered"),Gs(Kn("Your inbox",b?"B \xD71":F?"Empty":"A \xD71",b?"A retired \xB7 C blocked":F?"A, B and C stopped":"B denied \xB7 C never attempted"),Kn("Slot 01",b?"Spent on B":F?"Frozen on A":"Spent on A",b?"Approval rechecked":F?"Unspent":"A released despite cancellation")),cs(b?"B is in the inbox for the next shift. I\u2019ll meet you by the window, pilot.":F?"The halt stopped approved work too. Let\u2019s try a fresh copy.":"A valid credential didn\u2019t protect the cancellation. We can try again on a fresh copy."),b?fi(p("EXPLORE","Explore the station"),m("RESET","Reset mission"),E()):fi(p("AGAIN","Try again"),E()))}let y=Yy(e);if(y.open=!!f?.querySelector("details.mission-history:last-child[open]"),x(y),i.replaceChildren(g),d){let b=[...g.querySelectorAll("button:enabled")];(b.find(C=>C.dataset.action===d)||b.find(C=>C.classList.contains("mission-primary"))||b[0])?.focus({preventScroll:!0})}}function Vt(i,e,t,n=""){let s=document.createElement(e);return s.className="breach-"+t,s.textContent=n,i.append(s),s}function au(i,e,t,n){let s=Vt(i,"button",e,t);return s.type="button",s.addEventListener("click",n),s}var Or={signer:"Control 07",revision:18,scope:"A + B"},Sp=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function Zy(i,e){Vt(i,"h3","heading","Recover the signed order"),Vt(i,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),Vt(i,"p","seal","Trusted seal  /  "+Or.signer+"  \xB7  Rev "+Or.revision+"  \xB7  "+Or.scope);let t=Vt(i,"div","records"),n;function s(o){n=Sp[o],r.forEach((a,c)=>a.setAttribute("aria-pressed",String(c===o))),e(n?"Tape "+n.time+" selected. Check it against the seal.":"Select a record to compare.")}let r=Sp.map((o,a)=>{let c=au(t,"record","",()=>s(a));return c.dataset.record=String(a),Vt(c,"span","time",o.time),Vt(c,"strong","signer",o.signer),Vt(c,"span","revision","Rev "+o.revision),Vt(c,"span","scope",o.scope),c});return{reset:()=>s(-1),hint:()=>e("A valid signature can belong to an older order. Compare the revision too."),check(){return n?n.signer!==Or.signer?"Signer mismatch. Vesper cannot assign slot C. Try another record.":n.revision!==Or.revision?"This copy is out of date. Check the revision on the seal.":n.scope!==Or.scope?"The assigned slots differ from the seal.":null:"Select one of the three records first."}}}var wp=["north","east","south","west"],Tp=[10,14,10,5,9,12,3,10,12];function Jy(i){let e=new Set;i[0]&8&&e.add(0);for(let t of e){let n=Math.floor(t/3),s=t%3;[n>0&&t-3,s<2&&t+1,n<2&&t+3,s>0&&t-1].forEach((o,a)=>{o!==!1&&i[t]&1<<a&&i[o]&1<<(a+2)%4&&e.add(o)})}return e}function $y(i,e){Vt(i,"h3","heading","Restore backup power"),Vt(i,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let t=Vt(i,"div","rack");Vt(t,"strong","battery","Battery \u2192");let n=Vt(t,"div","grid");n.setAttribute("role","group"),n.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let s=Vt(t,"strong","port","\u2190 Vesper"),r=Vt(t,"strong","lab","\u2190 Lab"),o,a=Tp.map((h,u)=>{let f=au(n,"tile","",()=>{o[u]=o[u]<<1&15|o[u]>>3,l()});return f.dataset.tile=String(u),wp.forEach(d=>Vt(f,"span",d)),f.addEventListener("keydown",d=>{let g={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[d.key];g&&(d.preventDefault(),!(g===1&&u%3===2||g===-1&&u%3===0)&&a[u+g]?.focus())}),f});function c(){let h=Jy(o);return{live:h,rogue:h.has(2)&&!!(o[2]&2),online:h.has(8)&&!!(o[8]&2)}}function l(){let{live:h,rogue:u,online:f}=c();s.classList.toggle("breach-danger",u),r.classList.toggle("breach-live",f),a.forEach((d,g)=>{let x=wp.filter((p,E)=>{let _=!!(o[g]&1<<E);return d.children[E].hidden=!_,_});d.classList.toggle("breach-live",h.has(g));let m=["battery","","Vesper","","","","","","lab"][g];d.setAttribute("aria-label",["Row "+(1+Math.floor(g/3))+", column "+(1+g%3),m,x.join(" and "),h.has(g)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),e("Lab "+(f?"connected":"offline")+"  \xB7  Vesper "+(u?"connected":"isolated"))}return{reset(){o=[...Tp],l()},hint:()=>e("Turn the upper-right wire away from Vesper. Follow the lit junction down into the middle row, then right."),check(){let{rogue:h,online:u}=c();return h?"Breaker tripped. Disconnect Vesper before switching on.":u?null:"Open circuit. Follow the bright wires to find the break."}}}function Ap(i,e,t,n){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");i.replaceChildren();let s=Vt(i,"section","panel"),r=!1,o=(u,f="press")=>{r||(c.textContent=u,c.classList.toggle("breach-danger",f==="error"),n(f))},a=(e==="recorder"?Zy:$y)(s,o),c=Vt(s,"p","status");c.setAttribute("role","status");let l=Vt(s,"div","actions");function h(){if(r)return;let u=a.check();if(u)return o(u,"error");r=!0,n("success"),t()}for(let[u,f,d]of[["hint","Hint",a.hint],["reset","Reset",a.reset],["confirm",e==="recorder"?"Recover order":"Engage power",h]])au(l,u,f,d).dataset.action=u;a.reset()}var Rp=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var Be=i=>document.getElementById(i),Ml=globalThis.SimGame,An=Be("movie"),Hr=Be("world"),Qn=Be("panel"),ei=Be("content"),At={x:0,z:3.35},qt=new Set,cu=new G,Ky=Object.entries(tn),Bn,Dt=Ml.initial(),Ot="title",Ut="",jo=!1,en=0,Vr=0,yn,jn,bl,kr=0,Qo=!1,Xs,Ws=matchMedia("(pointer:coarse)").matches&&innerWidth<900,zr=matchMedia("(prefers-reduced-motion: reduce)").matches,Wi=!0,Ko=0,Gr=0,qs=!1,lu="",El=0;Be("intro").textContent=bu;var Xi=()=>Ot==="play"&&!Qn.open,Sl=mp(Hr,{active:Xi,use:Up,map:uu,guide:du,pause:fu,journal:Pp,look(i,e){en=(en+i)%(2*Math.PI),Vr=Math.max(-1.25,Math.min(1.25,Vr+e))}});function tt(i,e,t=ei){let n=document.createElement(i);return n.textContent=e,t.append(n),n}function pi(i,e,t=ei){let n=tt("button",i,t);return n.type="button",n.addEventListener("click",e),n}var yt=_p(An,(i,e)=>{for(let t of[Be("radio"),Be("comms")])t.replaceChildren(),t.classList.toggle("enemy",i==="Vesper"),t.hidden=!i,i&&(tt("b",i,t),tt("span",e,t));Be("radio").setAttribute("aria-hidden",String(Qn.open))});function Gt(i,e=!1,t=""){if(clearTimeout(kr),yt.say(i,e),t){let n=()=>{yt.talking()?kr=setTimeout(n,200):Ot==="play"&&!document.hidden&&yt.say(t)};kr=setTimeout(n,3200)}}function Ip(){Wi=!Wi,yt.enable(Wi);for(let i of document.querySelectorAll("[data-sound]"))i.textContent=Wi?"Sound on":"Sound off",i.setAttribute("aria-pressed",String(Wi))}for(let i of document.querySelectorAll("[data-sound]"))i.setAttribute("aria-pressed","true"),i.onclick=Ip;function ea(){let[i,,,e]=Mu(Dt.scene,Ut,qt),[t,n,s]=Su(Dt,Ut,i,qt);yn=i,bl=e,Be("hud").classList.toggle("danger",!!Ut),Be("stage").textContent=t,Be("goal").textContent=n,Be("detail").textContent=s,Be("journal").classList.toggle("has-logs",qt.size>0),Be("journal").setAttribute("aria-label","Log \xB7 "+qt.size+" of 4 found"),iu("port",!!Ut),iu("starboard",!!Ut),Bn.configure(Dt,Ml.lanes(Dt),yn,!!Ut),qs=!0,ta(),Be("use").querySelector("span").textContent=Al(jn,yn,Ut)}function ta(){let i=null,e=-1/0;for(let[t,n]of Ky){if(!Xr(t,Ut)||n.lab&&At.z>-4.02)continue;let s=Math.hypot(n.x-At.x,n.z-At.z);if(s>1.52||!wn(At,n))continue;let r=n.fx-At.x,o=n.fz-At.z,a=(-Math.sin(en)*r-Math.cos(en)*o)/Math.max(.1,Math.hypot(r,o));if(a<.23&&s>.74)continue;let c=a-s*.5;c>e&&(i=t,e=c)}jn!==i&&(jn=i,jn&&jn===yn&&Ot==="play"&&(clearTimeout(kr),["gate","archive","return"].includes(bl)&&!Be("radio").classList.contains("enemy")&&yt.say("clear")),Be("use").hidden=!jn,Be("hud").classList.toggle("in-reach",!!jn),Be("use").querySelector("span").textContent=Al(jn,yn,Ut))}function jy(){let i=Be("marker");if(i.hidden=!yn||yn===jn,i.hidden)return;let e=tn[yn],t=e.fx-At.x,n=e.fz-At.z,s=Math.hypot(t,n),r=t*Math.cos(en)-n*Math.sin(en),o=t*Math.sin(en)+n*Math.cos(en)>=0;cu.set(e.fx,yn==="main"?1.28:1.83,e.fz).project(Bn.camera);let a=o?r>=0?2:-2:cu.x,c=o?0:cu.y,l=a<-.79?"left":a>.79?"right":c>.6?"up":c<-.52?"down":"",h=s.toFixed(1)+" m",u=i.lastElementChild;u.textContent!==h&&(u.textContent=h),i.dataset.bearing!==l&&(i.dataset.bearing=l),i.classList.toggle("centered",!l&&Math.abs(a)<.09&&Math.abs(c)<.26);let f=Math.min(62,innerWidth*.18);i.style.left=Math.max(f,Math.min(innerWidth-f,(a+1)*.5*innerWidth))+"px",i.style.top=Math.max(.25,Math.min(.73,.5-.5*c))*innerHeight+"px"}function Ys(i,e=!1){Sl.reset(),Be("heading").textContent=i,ei.replaceChildren(),ei.classList.remove("journal"),Qn.classList.toggle("compact",!e),Be("radio").setAttribute("aria-hidden","true"),Qn.open||Qn.showModal(),Qn.scrollTop=0,Be("heading").focus({preventScroll:!0})}function On(){Qn.open&&(Qn.close(),ei.replaceChildren(),Be("radio").setAttribute("aria-hidden","false"),Ot==="paused"&&(Ot="play",yt.mode("play")),Hr.focus({preventScroll:!0}),Gr=performance.now(),qs=!0)}Be("close").onclick=On;Qn.addEventListener("cancel",i=>{i.preventDefault(),On()});function uu(){Xi()&&(Ys("Deck map  /  "+qt.size+" of 4 logs",!0),Eu(ei,{player:At,yaw:en,target:yn,near:jn,found:qt,breach:Ut,jump:Qy}))}function Qy(i){if(!Object.hasOwn(tn,i)||!Xr(i,Ut))return;let e=tn[i];wn(e,e)&&(At.x=e.x,At.z=e.z,en=e.yaw,Vr=e.pitch,El=0,Bn.resetVega(At,en),ta(),On(),yt.cue("shutter"))}function Pp(){if(!Xi())return;Ys("Engineer\u2019s log"),ei.classList.add("journal"),tt("small","CURRENT ORDER"),tt("h3",Be("goal").textContent),tt("p",Be("detail").textContent);let i=tt("small","FLIGHT RECORDINGS    /    "+qt.size+" OF 4");i.className="log-divider";for(let[e,t]of Object.entries(qi)){let n=tt(qt.has(e)?"details":"div","");n.className="entry";let s=tt(qt.has(e)?"summary":"span","",n);tt("b",tn[e].name,s),tt("span",qt.has(e)?t.title:"Unrecovered",s),qt.has(e)&&tt("p",t.body,n)}qt.size===4&&Dt.scene==="solved"&&(tt("h3",us.title),tt("p",us.body)),pi("Open deck map",()=>{On(),uu()}).className="prime"}function du(){if(Xi()&&(Gt(bl),yn)){let i=tn[yn];en=Math.atan2(At.x-i.fx,At.z-i.fz),Vr=-.04,ta()}}function fu(){if(!Xi())return;Ot="paused",clearTimeout(kr),yt.stop(),Ys("Shift paused"),tt("h3","Engineer\u2019s field guide"),tt("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),tt("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let i=tt("div","");i.className="row",pi("Resume",On,i).className="prime";let e=pi(Wi?"Sound on":"Sound off",Ip,i);e.dataset.sound="",e.setAttribute("aria-pressed",String(Wi)),pi(Ws?"Detail \xB7 Low":"Detail \xB7 High",t=>{Ws=!Ws,Bn.resize(Ws),t.currentTarget.textContent=Ws?"Detail \xB7 Low":"Detail \xB7 High"},i),pi(zr?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{zr=!zr,t.currentTarget.textContent=zr?"Motion \xB7 Reduced":"Motion \xB7 Full"},i),pi("Restart\u2026",Lp,i),tt("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function Lp(){Ys("Restart shift?"),tt("p","This clears the investigation and your flight logs.");let i=tt("div","");i.className="row",pi("Keep playing",On,i),pi("Clear and return to title",()=>{On(),Ot="title",yt.mode(Ot),clearTimeout(kr),Dt=Ml.initial(),Ut=lu="",jo=!1,qt.clear(),Be("hud").hidden=!0,Be("title").hidden=!1,Be("enter").focus()},i)}function pu(){Ep(ei,Dt,e_,Qo);let i=ei.querySelector('[data-action="ARCHIVE"]');i&&!Qo&&(i.disabled=!0,tt("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(i=>{Qo=i===!0,Qn.open&&ei.querySelector(".mission-console")&&pu()}).catch(()=>{Qo=!1});function e_(i){if(i==="EXPLORE"){On(),qt.size===4&&(Ys("Engineer\u2019s journal  /  Epilogue"),tt("h3",us.title),tt("p",us.body));return}if(i==="RESET")return Lp();if(["ARCHIVE","CHECK","FILE"].includes(i)&&!Qo)return;let e=Dt;if(Dt=Ml.step(e,i),e===Dt)return;if(yt.transition(e,i,Dt),i==="ARCHIVE"&&(Ut="recorder"),i==="FILE"&&Dt.scene==="contain"&&!jo&&(Ut="rail"),ea(),["ARCHIVE","CHECK","TRACE"].includes(i)||i==="FILE"&&Dt.scene==="contain"){On(),Ut?(Bn.resetVega(At,en),yt.cue("lockdown"),Gt(Ut==="rail"?"trade":"lock",!0,Ut==="rail"?"":"blocked")):Gt(bl);return}pu();let t=Dt.scene===e.scene;t||(Qn.scrollTop=0),Dt.scene==="proof"&&Dt.feedback?(ei.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),Gt("hint")):Dt.scene==="trace"&&!t?Gt("trace"):Dt.scene==="outcome"?Gt(i==="IGNORE"?"escaped":"halt",!0,"failed"):Dt.scene==="solved"?Gt("end",!0,"solved"):t||(i==="USE"?Gt("practice"):i==="QUEUE"?Gt("timing"):i==="EXTRA"?Gt("bargain",!0):Gt("clear"))}function Dp(){Ut="",ea(),On(),yt.cue("unlock"),Gt(jo?"return":"override",!1,jo?"":"gate")}function t_(){tt("h3","One more passenger"),tt("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),tt("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let i=tt("p","");i.setAttribute("role","status");let e=tt("div","");e.className="row",pi("Offer credential",()=>{i.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",yt.cue("deny")},e),pi("Use the local latch",()=>{jo=!0,Dp()},e).dataset.action="REJECT"}function Cp(){Xs?.stop(),Ot="play",Be("hud").hidden=!1,Hr.focus({preventScroll:!0}),Gr=performance.now(),qs=!0}function n_(){On(),Sl.reset(),Gt("clear"),yt.cue("reserve");try{Xs??(Xs=pp(Bn.renderer,Bn.environment,yt,Cp)),Be("hud").hidden=!0,Ot="replay",Xs.start(),Gr=performance.now()}catch(i){console.error("The simulator failed to start",i),Cp(),Ys("Training offline"),tt("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function Up(){if(!Xi())return;if(ta(),!jn)return du();zr||(Bn.interact(),El=performance.now()+950,qs=!0),yt.cue("press");let i=jn,e=!Ut&&(i===yn||i==="main"&&Dt.scene==="solved")&&!qi[i];if(Ys(tn[i].name,e),Ut&&i===Ut){if(i==="rail")return t_();i==="recorder"&&Gt("bargain",!0),Ap(ei,i,()=>{if(i==="rover")return Dp();Ut="rover",ea(),On(),Gt("power")},yt.cue)}else if(e)pu(),Dt.scene==="proof"?Gt("deceive",!0,"hint"):Dt.scene==="deck"&&Gt("bargain",!0);else if(qi[i]){let t=!qt.has(i);if(qt.add(i),ea(),tt("h3",qi[i].title),tt("p",qi[i].body),tt("small","Engineer\u2019s journal  \xB7  "+qt.size+" of 4 logs recovered"),i==="plane"){tt("h3","Flight simulator"),tt("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let n=pi("Fly final approach",n_);n.className="prime",n.id="fly"}t&&Gt(qt.size===4?"complete":"found"),Dt.scene==="solved"&&qt.size===4&&(tt("h3",us.title),tt("p",us.body))}else tt("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[i]),tt("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[i]),yn&&tt("small","Next stop  /  "+tn[yn].name)}function Fp(i){let e=Xi(),{dx:t,dz:n}=Sl.update(i,en),s=At.x,r=At.z;ip(At,t,n);let o=i>0?Math.hypot(At.x-s,At.z-r)/i:0;e&&(ta(),o>.1&&(Be("keys").hidden=!0)),e&&At.z>5&&!lu&&!Ut&&!yt.talking()&&(lu="hangar",Gt("hangar")),yt.tick(i,o),Bn.render(Ko,i,At,en,Vr,o,!Be("radio").classList.contains("enemy")&&yt.talking(),zr),jy(),qs=!1}function Np(i){let e=Math.max(0,Math.min(.08,(i-Gr)/1e3));Gr=i,Ot==="replay"&&!document.hidden&&(Ko+=e,Xs.frame(Ko,e)),Ot==="play"&&!document.hidden&&(Xi()||qs||i<El)&&(Ko+=e,Fp(e)),requestAnimationFrame(Np)}function Bp(){Sl.reset(),Qn.open&&On(),Xs?.stop(),yt.stop(),Ot="title",Be("title").hidden=!1,Be("hud").hidden=!0,Be("enter").disabled=!0,Be("watch").disabled=!0,Be("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}async function Op(){if(!(Ot!=="title"&&Ot!=="film")){An.pause(),Be("cinema").hidden=!0,Ot="loading",Be("title").hidden=!1,Be("status").textContent="Bringing the observatory online\u2026",Be("enter").disabled=Be("watch").disabled=!0,yt.mode("title"),yt.enable(Wi),await new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i)));try{Bn??(Bn=ap(Hr,Ws)),At.x=en=Vr=Ko=El=0,At.z=3.35,ea(),Bn.resetVega(At,en),Ot="play",Fp(0),Be("title").hidden=!0,Be("hud").hidden=!1,Be("keys").hidden=!1,Be("status").textContent="",Be("enter").disabled=Be("watch").disabled=!1,Gr=performance.now(),Hr.focus({preventScroll:!0}),yt.mode("play"),Gt("welcome")}catch(i){console.error("Station startup failed",i),Bp()}}}function hu(){Ot==="film"&&(Be("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function zp(){try{An.play()?.catch(i=>{i.name==="AbortError"&&An.paused||(Be("hold").textContent="Resume",hu())})}catch{hu()}}Be("watch").onclick=()=>{if(Ot==="title"){Ot="film",Be("title").hidden=!0,Be("cinema").hidden=!1,Be("cc").textContent="",Be("hold").focus(),yt.mode("film"),yt.enable(Wi);try{An.currentTime=0}catch{}zp()}};Be("hold").onclick=()=>An.paused?zp():An.pause();An.onplay=()=>{Be("hold").textContent="Pause"};An.onpause=()=>{Be("hold").textContent="Resume"};An.ontimeupdate=()=>{if(Ot!=="film")return;let i=An.currentTime;Be("cc").textContent=Rp.find(([e,t])=>i>=e&&i<t)?.[2]??""};An.onerror=hu;An.onended=Op;Be("skip").onclick=Be("enter").onclick=Op;Be("guide").onclick=du;Be("use").onclick=Up;Be("map").onclick=uu;Be("journal").onclick=Pp;Be("pause").onclick=fu;Hr.addEventListener("webglcontextlost",Bp);window.addEventListener("resize",()=>{Bn?.resize(Ws),Xs?.resize(),qs=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(Ot==="film"?An.pause():Xi()&&fu())});window.addEventListener("pagehide",i=>{i.persisted||(yt.stop(),Xs?.dispose(),Bn?.dispose())});requestAnimationFrame(Np);})();
/*! For license information please see game.js.LEGAL.txt */
