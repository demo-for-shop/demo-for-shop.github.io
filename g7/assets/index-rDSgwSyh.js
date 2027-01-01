(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const n of a)if(n.type==="childList")for(const r of n.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function o(a){const n={};return a.integrity&&(n.integrity=a.integrity),a.referrerPolicy&&(n.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?n.credentials="include":a.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(a){if(a.ep)return;a.ep=!0;const n=o(a);fetch(a.href,n)}})();const Qt="modulepreload",Xt=function(e,t){return new URL(e,t).href},rt={},Yt=function(t,o,s){let a=Promise.resolve();if(o&&o.length>0){let r=function(m){return Promise.all(m.map(w=>Promise.resolve(w).then(b=>({status:"fulfilled",value:b}),b=>({status:"rejected",reason:b}))))};const c=document.getElementsByTagName("link"),h=document.querySelector("meta[property=csp-nonce]"),d=(h==null?void 0:h.nonce)||(h==null?void 0:h.getAttribute("nonce"));a=r(o.map(m=>{if(m=Xt(m,s),m in rt)return;rt[m]=!0;const w=m.endsWith(".css"),b=w?'[rel="stylesheet"]':"";if(!!s)for(let u=c.length-1;u>=0;u--){const y=c[u];if(y.href===m&&(!w||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${m}"]${b}`))return;const f=document.createElement("link");if(f.rel=w?"stylesheet":Qt,w||(f.as="script"),f.crossOrigin="",f.href=m,d&&f.setAttribute("nonce",d),document.head.appendChild(f),w)return new Promise((u,y)=>{f.addEventListener("load",u),f.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${m}`)))})}))}function n(r){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=r,window.dispatchEvent(c),!c.defaultPrevented)throw r}return a.then(r=>{for(const c of r||[])c.status==="rejected"&&n(c.reason);return t().catch(n)})};/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _t={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $t=([e,t,o])=>{const s=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(t).forEach(a=>{t[a]!=null&&s.setAttribute(a,String(t[a]))}),o!=null&&o.length&&o.forEach(a=>{const n=$t(a);s.appendChild(n)}),s},Jt=(e,t={})=>{const s={..._t,...t};return $t(["svg",s,e])};/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ce=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tt=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const St=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zt=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l4 2"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ea=[["path",{d:"M12 16h.01"}],["path",{d:"M16 16h.01"}],["path",{d:"M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z"}],["path",{d:"M8 16h.01"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ta=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const it=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xt=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ct=[["path",{d:"M12 19v3"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aa=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sa=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oa=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tt=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const At=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const at=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}],["path",{d:"M20.7 3.3 9.34 14.66"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lt=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ra=[["path",{d:"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"}],["path",{d:"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25"}],["circle",{cx:"18",cy:"20",r:"2"}],["circle",{cx:"8",cy:"20",r:"2"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mt=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ia=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ie=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nt=[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"}],["path",{d:"M15 18H9"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"}],["circle",{cx:"17",cy:"18",r:"2"}],["circle",{cx:"7",cy:"18",r:"2"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const la=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const He=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],na=250,Lt=e=>Math.round(e*na),ca={Black:"#181c22",White:"#f1f3f6","Raw Alloy":"#c6cdd6",Checkerplate:"#aeb6c0","Flat Plate":"#d5dae1",Poly:"#1d1f22",Galvanised:"#9aa3ab",Stainless:"#dfe3e7"},da={Black:"Black powder coat",White:"White powder coat","Raw Alloy":"Mill finish / raw aluminium",Checkerplate:"Aluminium checker plate","Flat Plate":"Aluminium flat plate",Poly:"Black moulded poly",Galvanised:"Galvanised steel",Stainless:"Stainless steel"},l=(e,[t,o,s],a,n,r,c,h={})=>({sku:e,lengthMm:t,widthMm:o,heightMm:s,colour:a,colourHex:ca[a],finish:da[a],price:"$"+n.toLocaleString("en-AU"),shipKg:r,cubicM3:c,sizeLabel:`${t}mm`,dimensions:[t,o,s].filter(Boolean).join(" × ")+" mm",image:`${e}.jpg`,gallery:[`${e}.jpg`],...h}),fe=e=>({sizeLabel:`${e} × 600mm`}),ct=["Toyota HiLux","Ford Ranger","Isuzu D-MAX","Mazda BT-50","Mitsubishi Triton","Nissan Navara","Holden Colorado","LDV T60","Volkswagen Amarok"],ye=[{id:"trays",name:"Ute Trays",short:"Trays",image:"tray-0.jpg",startingFrom:"$2,600",builderPart:"tray",tagline:"Dual cab aluminium trays, from a fully equipped touring tray to hard-working commercial decks.",subsets:[{id:"touring",label:"Touring"},{id:"commercial",label:"Commercial"}]},{id:"canopies",name:"Aluminium Canopies",short:"Canopies",image:"UCS18-M.jpg",startingFrom:"$1,699",builderPart:"canopy",tagline:"Fully seam-welded 2.5mm marine-grade canopies in five lengths, three finishes, fixed or lift-off.",subsets:[{id:"part-tray",label:"Part-Tray"},{id:"full-length",label:"Full-Length"},{id:"lift-off",label:"Lift-Off"}]},{id:"toolboxes",name:"Tradesman Toolboxes",short:"Toolboxes",image:"1258-FC.jpg",startingFrom:"$339",builderPart:"box",tagline:"Full-door, half-door, low-profile, drawer, truck and under-tray boxes from 600mm to 2390mm long.",subsets:[{id:"full-door",label:"Full-Door"},{id:"half-door",label:"Half-Door"},{id:"low-profile",label:"Low-Profile"},{id:"drawer-box",label:"With Drawers"},{id:"truck",label:"Truck"},{id:"under-tray",label:"Under-Tray"}]},{id:"accessories",name:"Drawers & Accessories",short:"Accessories",image:"DR645-3B.jpg",startingFrom:"$25",builderPart:"drawer",tagline:"Drawers, pantry and shelving for canopies and toolboxes, water holders, racks, carriers and tray extras.",subsets:[{id:"toolbox-drawers",label:"Toolbox Drawers"},{id:"canopy-drawers",label:"Canopy Drawers"},{id:"tray-drawers",label:"Under-Tray"},{id:"racks",label:"Racks & Pins"},{id:"fitout",label:"Canopy & Box Fit-Out"},{id:"water",label:"Water"},{id:"extras",label:"Carriers & Tray Extras"}]}],ue=["Fully seam-welded construction","One-piece roof and floor with no joins","Two gas struts per door","Key-lockable whale tail locks with padlock provision","Rubber seals to resist weather and dust"],O=["Full seam-welded construction","Full-length 304 stainless steel piano hinge","Keyed-alike whale tail locks","Gas struts hold the lid open","Adjustable, removable internal shelf","Rubber seal to resist dust and water"],me={body:"G7 aluminium tray",parts:{canopy:"Headboard"}},z={body:"G7 aluminium tray",parts:{box:"Left deck"}},S=[1770,860],q=[{id:"touring-tray",category:"trays",subset:"touring",name:"Dual Cab Touring Tray",badge:"Flagship",material:"50 × 50mm SHS sub-frame, checker plate floor",summary:"Black touring tray with a full-length trundle drawer, two under-tray boxes, flared mudguards and 260mm drop sides.",highlights:["Full-length trundle drawer with gas strut-assisted lid","Two integrated under-tray boxes with whale tail locks","75 × 50mm headboard with window protector","Eight recessed tie-down rings and tie rails","Full LED tail lamps; fitting mounts and kit included"],fits:ct,builderAction:{body:"G7 aluminium tray"},variants:[l("UTG-18V2",[1805,1820],"Black",6999,240,5.44,{image:"tray-0.jpg",gallery:["tray-0.jpg","tray-1.jpg","tray-5.jpg","tray-6.jpg","UTG-18V2.jpg"]})]},{id:"commercial-tray",category:"trays",subset:"commercial",name:"Dual Cab Commercial Tray",badge:"Work Ready",material:"Aluminium with ribbed floor",summary:"Flat-deck work tray with 250mm drop sides, a 3 inch tube headboard and full-length rope rails.",highlights:["Flush headboard to maximise deck space","250mm drop sides with over-centre latches","Ribbed floor for heavy use","Full-length rope rails","Checker plate mudguards included"],fits:ct,builderAction:{body:"G7 aluminium tray"},variants:[l("UT-16",[1680,1840],"Raw Alloy",2600,95,3.74,{image:"UT-16.png",gallery:["UT-16.png"]}),l("UT-18",[1830,1890],"Raw Alloy",2600,95,4.11,{image:"UT-18.png",gallery:["UT-18.png"]})]},{id:"part-tray-canopy",category:"canopies",subset:"part-tray",name:"Part-Tray Canopy",badge:"Most Compact",material:"2.5mm 5052 marine-grade flat plate",summary:"Covers the front of the tray and leaves open deck behind it for bulky gear.",highlights:["Dual side access doors",...ue],builderAction:me,variants:[l("CRDM-2",[800,...S],"Raw Alloy",1699,65,1.85),l("CRDB-2",[800,...S],"Black",1899,65,1.85),l("CRDW-2",[800,...S],"White",1899,65,1.85),l("CRDM-3",[1e3,...S],"Raw Alloy",1999,71,2.22),l("CRDB-3",[1e3,...S],"Black",2199,71,2.22),l("CRDW-3",[1e3,...S],"White",2199,71,2.22),l("UCS12-M",[1200,...S],"Raw Alloy",2399,105,2.62),l("UCS12-B",[1200,...S],"Black",2599,115,2.62),l("UCS12-W",[1200,...S],"White",2599,105,2.62)]},{id:"full-length-canopy",category:"canopies",subset:"full-length",name:"Full-Length Canopy",badge:"Maximum Storage",material:"2.5mm 5052 marine-grade flat plate",summary:"Encloses most or all of a dual cab tray with a door down each side.",highlights:["Dual side access doors","3-point locking system",...ue],builderAction:me,variants:[l("UCS15-M",[1500,...S],"Raw Alloy",2999,130,4.08),l("UCS15-B",[1500,...S],"Black",3199,130,4.08),l("UCS15-W",[1500,...S],"White",3199,130,4.08),l("UCS18-M",[1800,...S],"Raw Alloy",3499,165,4),l("UCS18-B",[1800,...S],"Black",3799,165,4),l("UCS18-W",[1800,...S],"White",3799,175,4.8)]},{id:"three-door-canopy",category:"canopies",subset:"full-length",name:"3-Door Full-Length Canopy",badge:"Rear Access",material:"2.5mm 5052 marine-grade flat plate",summary:"The full-length canopy with an extra rear door, so long gear can load straight in from the tailgate end.",highlights:["Two side doors plus rear access door","3-point locking system",...ue],builderAction:me,variants:[l("UCS18-M3",[1800,...S],"Raw Alloy",3699,165,4),l("UCS18-W3",[1800,...S],"White",3999,175,4.8)]},{id:"lift-off-canopy",category:"canopies",subset:"lift-off",name:"Lift-Off Canopy",badge:"Removable",material:"2.5mm 5052 marine-grade flat plate, 50 × 50mm box section frame",summary:"Built with lift-off points so the canopy can stay at home when you need the whole tray.",highlights:["Lift-off ready points (legs sold separately)","Dual side access doors","3-point locking system",...ue],builderAction:me,variants:[l("UC12-MNL2",[1200,...S],"Raw Alloy",2899,115,2.62),l("UC12-PBNL2",[1200,...S],"Black",3099,115,2.62),l("UC12-PWNL2",[1200,...S],"White",3099,115,2.62),l("UC15-MNL2",[1500,...S],"Raw Alloy",3199,155,3.34),l("UC15-PBNL2",[1500,...S],"Black",3499,150,3.34),l("UC15-PWNL2",[1500,...S],"White",3499,100,3.34),l("UC18-MNL2",[1800,...S],"Raw Alloy",3899,195,4),l("UC18-PBNL2",[1800,...S],"Black",4199,175,4),l("UC18-PWNL2",[1800,...S],"White",4199,175,4)]},{id:"lift-off-canopy-41",category:"canopies",subset:"lift-off",name:"Lift-Off Canopy, 41mm Frame",badge:"Lift-Off Value",material:"2.5mm 5052 marine-grade flat plate, 41 × 41mm extrusion frame",summary:"The lower-cost 1200mm lift-off canopy, framed in 41mm extrusion instead of 50mm box section.",highlights:["Lift-off ready points (legs sold separately)","Dual side access doors","3-point locking system",...ue],builderAction:me,variants:[l("CL12-P",[1200,...S],"Raw Alloy",2199,110,2.62),l("CL12-B",[1200,...S],"Black",2499,110,2.62)]},{id:"full-door-toolbox",category:"toolboxes",subset:"full-door",name:"Full-Door Toolbox",badge:"Easiest Access",material:"2.5mm aluminium",summary:"The whole side opens, giving clear access to the full height of the box.",highlights:O,builderAction:z,variants:[l("1258-FC",[1200,540,850],"Checkerplate",729,36,.68),l("1458-FC",[1400,540,850],"Checkerplate",829,43,.83),l("1558-FC",[1500,540,850],"Checkerplate",939,45,.94),l("1558-FP",[1500,540,850],"Flat Plate",939,48,.87),l("1558-FW",[1500,540,850],"White",1139,45,.88),l("1568-FC",[1500,600,850],"Checkerplate",999,49,.94,fe(1500)),l("1568-FP",[1500,600,850],"Flat Plate",999,52,.96,fe(1500)),l("1758-FC",[1700,540,850],"Checkerplate",1069,52,1.03),l("1758-FP",[1700,540,850],"Flat Plate",1069,51,1.01),l("1758-FW",[1700,540,850],"White",1259,48,1),l("1858-FC",[1800,540,850],"Checkerplate",1099,54,1.04),l("1858-FP",[1800,540,850],"Flat Plate",1129,56,1.04),l("1858-FW",[1800,540,850],"White",1299,62,1.13),l("2158-FC",[2100,540,850],"Checkerplate",1299,65,1.34),l("2158-FP",[2100,540,850],"Flat Plate",1299,65,1.34),l("2158-FW",[2100,540,850],"White",1499,65,1.34),l("2168-FC",[2100,600,850],"Checkerplate",1499,60,1.42,fe(2100)),l("2358-FC",[2390,540,850],"Checkerplate",1499,65,1.5)]},{id:"half-door-toolbox",category:"toolboxes",subset:"half-door",name:"Half-Door Toolbox",badge:"Tray Sides Up",material:"2.5mm aluminium checker plate",summary:"The door opens above a 300mm fixed lower section, so you can reach your tools with the tray sides up.",highlights:O,builderAction:z,variants:[l("1258-HC",[1200,540,850],"Checkerplate",729,38,.72),l("1458-HC",[1400,540,850],"Checkerplate",829,43,.83),l("1558-HC",[1500,540,850],"Checkerplate",939,45,.85),l("1568-HC",[1500,600,850],"Checkerplate",999,50,.99,fe(1500)),l("1758-HC",[1700,540,850],"Checkerplate",1069,55,.98),l("1858-HC",[1800,540,850],"Checkerplate",1129,54,1.04),l("2158-HC",[2100,540,850],"Checkerplate",1299,65,1.34)]},{id:"low-profile-toolbox",category:"toolboxes",subset:"low-profile",name:"Low-Profile Toolbox",badge:"500mm High",material:"2.5mm aluminium",summary:"A lower 500mm-high box for setups where height is limited.",highlights:O.filter(e=>!/shelf|Keyed/.test(e)).concat("Whale tail locks"),builderAction:z,variants:[l("1265-C",[1200,600,500],"Checkerplate",639,30,.64),l("1565-C",[1500,600,500],"Checkerplate",719,37,.8),l("1565-P",[1500,600,500],"Flat Plate",719,37,.8),l("1765-C",[1700,600,500],"Checkerplate",789,39,.93)]},{id:"pro-box-2",category:"toolboxes",subset:"drawer-box",name:"Pro Box, 2 Drawer",badge:"Built-In Drawers",material:"2.5mm aluminium",summary:"Ute toolbox with two built-in drawers and open space for larger tools.",highlights:["Two fully built-in drawers",...O.filter(e=>!/Keyed/.test(e)),"Whale tail locks"],builderAction:z,variants:[l("1558-P2",[1500,540,850],"Checkerplate",1299,65,.93),l("1558-P2P",[1500,540,850],"Flat Plate",1299,65,.93),l("1758-P2",[1700,540,850],"Checkerplate",1499,75,1.03),l("1758-P2P",[1700,540,850],"Flat Plate",1499,75,1.03)]},{id:"pro-box-4",category:"toolboxes",subset:"drawer-box",name:"Pro Box, 4 Drawer",badge:"Most Organised",material:"2.5mm aluminium",summary:"Four built-in drawers for small tools and fixings, a fixed shelf above them and open space for the big gear.",highlights:["Four fully built-in drawers","Fixed shelf above the drawers",...O.filter(e=>!/Keyed/.test(e)),"Whale tail locks"],builderAction:z,variants:[l("1558-P4",[1500,540,850],"Checkerplate",1399,75,.93),l("1558-P4P",[1500,540,850],"Flat Plate",1399,75,.93),l("1558-P4W",[1500,540,850],"White",1599,75,.93),l("1758-P4",[1700,540,850],"Checkerplate",1599,85,1.03),l("1758-P4P",[1700,540,850],"Flat Plate",1599,85,1.03)]},{id:"foreman-3",category:"toolboxes",subset:"drawer-box",name:"Foreman, 3 External Drawers",badge:"Outside Access",material:"2.5mm aluminium",summary:"Three drawers that open from the outside, so you can grab small tools without lifting the main door.",highlights:["Three external drawers","Five whale tail locks",...O.filter(e=>!/Keyed/.test(e))],builderAction:z,variants:[l("1758-3C",[1700,540,850],"Checkerplate",1699,80,1.07),l("1758-3P",[1700,540,850],"Flat Plate",1699,80,1.05),l("TAL1758-3W",[1700,550,850],"White",1899,80,1.07)]},{id:"truck-toolbox",category:"toolboxes",subset:"truck",name:"Truck Toolbox",badge:"Light Truck",material:"2.5mm aluminium flat plate",summary:"Extra-large 1200mm-high box with a full side opening for light trucks.",highlights:O,builderAction:{vehicle:"Isuzu N-Series",...z},variants:[l("19612-P",[1900,600,1200],"Flat Plate",1699,75,1.7),l("19612-C",[1900,600,1200],"Checkerplate",1699,75,1.7)]},{id:"truck-toolbox-3",category:"toolboxes",subset:"truck",name:"Truck Toolbox, 3 Drawer",badge:"Light Truck",material:"2.5mm aluminium with extrusion wall bracing",summary:"The extra-large truck box with three sturdy drawers and an adjustable shelf.",highlights:["Three drawers","Five whale tail locks",...O.filter(e=>!/Keyed/.test(e))],builderAction:{vehicle:"Isuzu N-Series",...z},variants:[l("19612-CDX",[1900,600,1200],"Checkerplate",2599,115,1.85),l("19612-PDX",[1900,600,1200],"Flat Plate",2599,125,1.85)]},{id:"truck-toolbox-4",category:"toolboxes",subset:"truck",name:"Truck Toolbox, 4 Drawer",badge:"Light Truck",material:"2.5mm aluminium",summary:"The extra-large truck box fitted with four drawers.",highlights:["Four drawers",...O],builderAction:{vehicle:"Isuzu N-Series",...z},variants:[l("19612-CDI",[1900,600,1200],"Checkerplate",2299,105,1.85),l("19612-PDI",[1900,600,1200],"Flat Plate",2299,105,1.85)]},{id:"tradesman",category:"toolboxes",subset:"drawer-box",name:"Tradesman, 4 Drawer",badge:"Drawers & Shelves",material:"2.5mm aluminium",summary:"Four internal drawers, a full-length top shelf, two side shelves and an open cavity behind one full door.",highlights:["Four internal drawers","Full-length top shelf and two side shelves","Open cavity on the left",...O.filter(e=>!/shelf/.test(e))],builderAction:z,variants:[l("1558-TR",[1500,540,850],"Checkerplate",1499,65,.94),l("1558-TRP",[1500,540,850],"Flat Plate",1499,70,.93),l("1758-TR",[1700,540,850],"Checkerplate",1699,85,1.03),l("1758-TRP",[1700,540,850],"Flat Plate",1699,85,1.03),l("1758-TRW",[1700,540,850],"White",1999,85,1.03),l("2158-TR",[2100,540,850],"Checkerplate",1959,100,1.29),l("2158-TRP",[2100,540,850],"Flat Plate",1959,100,1.29),l("2158-TRW",[2100,540,850],"White",2199,100,1.29)]},{id:"rectangle-toolbox",category:"toolboxes",subset:"low-profile",name:"Rectangle Toolbox",badge:"Top Opening",material:"2.5mm aluminium checker plate",summary:"A plain top-opening box. The lid opening is 1140 × 310mm.",highlights:["Stainless steel T-handle locks","Full-length 304 stainless steel piano hinge","Fully welded construction"],variants:[l("TAL1243-R",[1220,400,350],"Checkerplate",399,20,.2)]},{id:"under-tray-box",category:"toolboxes",subset:"under-tray",name:"Under-Tray Toolboxes, Pair",badge:"Left & Right",material:"2mm aluminium",summary:"A left and right box that hang under the tray beside the rear wheel, tapered for departure angle.",highlights:["One left and one right box included","Whale tail locks","Full-length 304 stainless steel piano hinge","Rubber weather seal"],builderAction:{body:"G7 aluminium tray",parts:{underbox:"Behind rear wheels"}},variants:[l("624-C",[600,260,400],"Checkerplate",339,13,.18),l("724-C",[750,260,400],"Checkerplate",369,14,.2),l("724-P",[750,260,400],"Flat Plate",369,14,.22),l("724-W",[750,260,400],"White",429,16,.22)]},{id:"under-tray-box-recessed",category:"toolboxes",subset:"under-tray",name:"Under-Tray Toolboxes, Tie-Rail Recess, Pair",badge:"Left & Right",material:"2–2.5mm aluminium",summary:"Stepped back at the top so the box tucks in behind the tray’s tie rail.",highlights:["Recessed at the top to fit behind the tie rail","One left and one right box included","Whale tail locks","Rubber weather seal"],builderAction:{body:"G7 aluminium tray",parts:{underbox:"Behind rear wheels"}},variants:[l("723-P",[700,248,366],"Flat Plate",499,16,.27),l("723-B",[700,248,366],"Black",559,16,.27),l("724-XP",[750,260,400],"Flat Plate",429,14,.22),l("724-XC",[780,250,420],"Checkerplate",429,14,.22),l("823-P",[800,248,366],"Flat Plate",549,16,.31),l("823-B",[800,248,366],"Black",599,16,.31)]},{id:"under-tray-box-black-nt",category:"toolboxes",subset:"under-tray",name:"Under-Tray Toolboxes, No Tie-Rail Recess, Pair",badge:"Left & Right",material:"2.5mm aluminium (5052)",summary:"The 800mm black pair without the tie-rail recess.",highlights:["One left and one right box included","Whale tail locks","Fully welded construction"],builderAction:{body:"G7 aluminium tray",parts:{underbox:"Behind rear wheels"}},variants:[l("TAL823BNT",[800,248,366],"Black",499,16,.31)]},{id:"truck-underbody-box",category:"toolboxes",subset:"truck",name:"Truck Underbody Toolbox",badge:"Light Truck",material:"2.5mm aluminium flat plate, white powder coat",summary:"A square 900mm box that hangs under a truck tray.",highlights:["Whale tail locks","Full-length 304 stainless steel piano hinge","Two cable supports on the door"],builderAction:{vehicle:"Isuzu N-Series",body:"G7 aluminium tray",parts:{underbox:"Ahead of rear wheels"}},variants:[l("944-W",[900,450,450],"White",549,20,.36)]},{id:"drawer-unit-3",category:"accessories",subset:"toolbox-drawers",name:"3-Drawer Toolbox Unit",badge:"Fits Full-Door Boxes",material:"Aluminium",summary:"Drops inside G7 full-door toolboxes and still leaves room for the adjustable shelf above.",highlights:["Spring-loaded latches","Internal drawers 490 × 395 × 130mm","Also suits workbench and garage storage"],builderAction:{body:"G7 aluminium tray",parts:{box:"Left deck",unit:"Inside toolbox"}},variants:[l("DR645-3P",[600,450,550],"Raw Alloy",439,30,.37),l("DR645-3B",[600,450,550],"Black",459,30,.37)]},{id:"drawer-unit-4",category:"accessories",subset:"toolbox-drawers",name:"4-Drawer Toolbox Unit",badge:"Fits Full-Door Boxes",material:"Aluminium",summary:"The same footprint as the 3-drawer unit, split into four drawers for smaller parts.",highlights:["Four drawers in a 600 × 450 × 550mm unit"],variants:[l("DR645-4P",[600,450,550],"Raw Alloy",449,29,.37)]},{id:"canopy-drawer",category:"accessories",subset:"canopy-drawers",name:"Canopy Drawer, Single",badge:"Canopy Fit-Out",material:"2.5mm aluminium plate",summary:"One deep slide-out drawer for the canopy floor.",highlights:["500mm wide, 790mm deep, 300mm high","80mm riser available to clear door frames"],builderAction:{body:"G7 aluminium tray",parts:{canopy:"Headboard",drawer:"Canopy left"}},variants:[l("CDS30-AM",[500,790,300],"Raw Alloy",559,22,.53),l("CDS30-AB",[500,790,300],"Black",599,22,.58)]},{id:"canopy-double-drawer",category:"accessories",subset:"canopy-drawers",name:"Canopy Drawer, Double",badge:"Canopy Fit-Out",material:"2.5mm aluminium plate",summary:"Two stacked drawers in the same footprint as the single: 110mm on top, 160mm below.",highlights:["100kg locking ball-bearing slides","One-hand operation","830mm deep including handle","80mm riser available to clear door frames"],builderAction:{body:"G7 aluminium tray",parts:{canopy:"Headboard",drawer:"Canopy left"}},variants:[l("CDS30-BM",[500,790,300],"Raw Alloy",659,29,.53),l("CDS30-BB",[500,790,300],"Black",699,29,.58)]},{id:"under-tray-drawer",category:"accessories",subset:"tray-drawers",name:"Under-Tray Roller Drawer",badge:"Hidden Storage",material:"Aluminium drawer and housing",summary:"A long, low drawer that rolls out from underneath the tray.",highlights:["T-handle lock with 3-point locking","Roller bearings","Internal space 1560 × 680 × 125mm"],variants:[l("TD17-AL",[1700,750,170],"Raw Alloy",1099,43,.54)]},{id:"rear-ladder-rack",category:"accessories",subset:"racks",name:"76mm Rear Ladder Rack",badge:"Quick Remove",material:"76mm tube, brushed satin finish",summary:"Pod-mounted rear rack for loads too long for the tray. Rated to 100kg, evenly distributed.",highlights:["100kg maximum distributed weight","Pod mounts with backing plates for quick removal","Pre-drilled for load restraint pins (sold separately)","Height can be cut down from 950mm","Fitting hardware included"],builderAction:{body:"G7 aluminium tray",parts:{rack:"Rear edge"}},variants:[l("LR76-N",[1775,null,950],"Raw Alloy",399,15,.86,{dimensions:"1775 wide × 950 high mm"}),l("LR76-W",[1830,null,950],"Raw Alloy",429,15,1.08,{dimensions:"1830 wide × 950 high mm"})]},{id:"canopy-drawer-riser",category:"accessories",subset:"canopy-drawers",name:"Canopy Drawer Riser, 80mm",badge:"Canopy Fit-Out",material:"Aluminium",summary:"Lifts a canopy drawer 80mm so it slides out over the canopy door frame.",highlights:["Drawer height becomes 380mm on the riser"],variants:[l("CDR80M",[500,790,80],"Raw Alloy",89,2,.12),l("CDR80B",[500,790,80],"Black",99,2,.12)]},{id:"canopy-pantry",category:"accessories",subset:"fitout",name:"Canopy Pantry",badge:"Canopy Fit-Out",material:"Aluminium",summary:"A tall slide-out pantry with six compartments.",highlights:["Heavy duty locking slides","Six compartments","Side panel fits either side or comes off"],builderAction:{body:"G7 aluminium tray",parts:{canopy:"Headboard",pantry:"Canopy right"}},variants:[l("CP255M",[790,250,670],"Raw Alloy",559,25,.51),l("CP255B",[790,250,670],"Black",599,25,.51)]},{id:"shelf-unit",category:"accessories",subset:"fitout",name:"Shelf Unit",badge:"Canopy or Toolbox",material:"Aluminium",summary:"Three adjustable shelves for a canopy or a full-door toolbox at least 460mm deep inside.",highlights:["Three adjustable-height shelves","Units sit side by side","Requires assembly"],builderAction:{body:"G7 aluminium tray",parts:{canopy:"Headboard",shelf:"Canopy right"}},variants:[l("SHS-02",[575,450,550],"Raw Alloy",269,8,.37)]},{id:"toolbox-shelf",category:"accessories",subset:"fitout",name:"Toolbox Shelf",badge:"Spare Shelf",material:"Aluminium",summary:"An extra shelf cut to the length of your G7 toolbox.",highlights:["Lengths to suit 1200 to 2100mm boxes"],variants:[l("TBS1200",[1200,null,null],"Raw Alloy",80,5,.04),l("TBS1400",[1400,null,null],"Raw Alloy",80,5,.05),l("TBS1500",[1500,null,null],"Raw Alloy",80,8,.06),l("TBS1700",[1700,null,null],"Raw Alloy",90,5,.06),l("TBS1800",[1800,null,null],"Raw Alloy",90,5,.07),l("TBS2100",[2100,null,null],"Raw Alloy",100,5,.08)]},{id:"canopy-roof-rack",category:"accessories",subset:"racks",name:"Canopy Roof Rack",badge:"Mesh Floor",material:"Aluminium",summary:"A mesh-floor rack for long or bulky gear on the canopy roof. 1265mm wide inside.",highlights:["1800 × 1350 × 150mm outside","1265mm wide inside","Mesh floor"],builderAction:{body:"G7 aluminium tray",parts:{canopy:"Headboard",roofrack:"Canopy roof"}},variants:[l("RR18-A",[1800,1350,150],"Raw Alloy",599,16,1.28)]},{id:"canopy-ladder-rack",category:"accessories",subset:"racks",name:"Canopy Ladder Rack, 50 × 50",badge:"Bolt-On Kit",material:"50 × 50mm square tube",summary:"A single bar that bolts to the canopy roof. Fit two to carry a ladder.",highlights:["Bolt-on kit with internal fitting plate","Weld-on version available"],builderAction:{body:"G7 aluminium tray",parts:{canopy:"Headboard",roofbars:"Canopy roof"}},variants:[l("LR50-A",[null,50,200],"Raw Alloy",125,5,.07,{sizeLabel:"50 × 50mm",dimensions:"50 × 50mm tube, 200mm high"}),l("LR50-AW",[null,50,200],"Raw Alloy",69,5,.07,{sizeLabel:"50 × 50mm weld-on",dimensions:"50 × 50mm tube, 200mm high, weld-on"}),l("LR50-B",[null,50,200],"Black",149,5,.07,{sizeLabel:"50 × 50mm",dimensions:"50 × 50mm tube, 200mm high"}),l("LR50-W",[null,50,200],"White",149,5,.07,{sizeLabel:"50 × 50mm",dimensions:"50 × 50mm tube, 200mm high"}),l("LR50-B1820",[1460,50,200],"Black",159,5,.07)]},{id:"ladder-rack-pin",category:"accessories",subset:"racks",name:"Ladder Rack Pin",badge:"Sold Singly",material:"Stainless steel",summary:"A load restraint pin that screws into the rack tube to stop a ladder sliding off.",highlights:["174mm body, 22mm diameter","M12 threaded end","Price is for one pin"],builderAction:{body:"G7 aluminium tray",parts:{rack:"Rear edge",pins:"Rack tubes"}},variants:[l("LRP",[194,22,22],"Stainless",25,.3,.001,{sizeLabel:"194mm pin"})]},{id:"canopy-ladder",category:"accessories",subset:"fitout",name:"Canopy Ladder",badge:"Fold-Down",material:"Aluminium with 5mm checker plate treads",summary:"A fold-down ladder for reaching the canopy roof.",highlights:["860mm high, 360mm wide, 310mm deep","1540mm when folded down"],builderAction:{body:"G7 aluminium tray",parts:{canopy:"Headboard",ladder:"Canopy rear"}},variants:[l("CL860-A",[310,360,860],"Raw Alloy",499,8,.33,{sizeLabel:"860mm"}),l("CL860-B",[310,360,860],"Black",599,10,.33,{sizeLabel:"860mm"})]},{id:"lift-off-legs",category:"accessories",subset:"fitout",name:"Lift-Off Canopy Legs, Set of 4",badge:"Lift-Off Canopies",material:"Galvanised steel, 40 × 40 RHS inserts",summary:"Four legs for standing a lift-off canopy clear of the ute.",highlights:["Suits G7 canopies with 50 × 50 RHS lift-off points"],variants:[l("UCLG4",[null,null,null],"Galvanised",699,60,1.14,{sizeLabel:"Set of 4",dimensions:"40 × 40mm RHS inserts"})]},{id:"water-holder",category:"accessories",subset:"water",name:"Poly Water Holder",badge:"Under-Tray Mount",material:"Moulded poly",summary:"An under-tray water tank with a tap and a soap dispenser bottle.",highlights:["Moulded mounting holes","Soap dispenser provision, bottle included","Fits either side of the vehicle"],builderAction:{body:"G7 aluminium tray",parts:{tank:"Ahead of rear wheel, left"}},variants:[l("PWH15",[340,250,310],"Poly",175,6,.06,{sizeLabel:"15L"}),l("PWH30-S",[600,205,390],"Poly",195,6,.07,{sizeLabel:"30L"})]},{id:"jerry-can-holder",category:"accessories",subset:"extras",name:"Jerry Can Holder",badge:"Bolt-On",material:"Aluminium",summary:"Holds one jerry can; the taller version locks.",highlights:["Standard: 400 × 215 × 380mm","Lockable: 400 × 215 × 520mm"],builderAction:{body:"G7 aluminium tray",parts:{jerry:"Headboard, left"}},variants:[l("JCH-01",[400,215,380],"Raw Alloy",159,5,.05,{sizeLabel:"Standard"}),l("JCH-02",[400,215,380],"Black",199,5,.05,{sizeLabel:"Standard"}),l("JCH-03",[400,215,520],"Raw Alloy",269,8,.13,{sizeLabel:"Lockable"}),l("JCH-04",[400,215,520],"Black",299,8,.13,{sizeLabel:"Lockable"})]},{id:"spare-wheel-carrier",category:"accessories",subset:"extras",name:"Spare Wheel Carrier",badge:"Adjustable",material:"Heavy duty laser-cut steel",summary:"An adjustable carrier with a padlock point and a hand-tightened wing nut.",highlights:["Adjusts to suit different tyre sizes","Padlocking point","M20 wing nut, no tools needed"],builderAction:{body:"G7 aluminium tray",parts:{spare:"Headboard, right"}},variants:[l("SWC-01B",[null,null,null],"Black",499,15,.25,{sizeLabel:"Adjustable",dimensions:"Adjustable"})]},{id:"mud-guards",category:"accessories",subset:"extras",name:"4x4 Mud Guards",badge:"320mm Wide",material:"3mm aluminium",summary:"Tray mud guards with slotted holes and pre-drilled mud flap holes.",highlights:["320mm overall width","Slot holes for easy installation","Mud flaps sold separately"],variants:[l("MG320-P",[null,320,null],"Raw Alloy",299,10,1.22,{sizeLabel:"320mm wide",dimensions:"320mm wide"}),l("MG-320B",[null,320,null],"Black",359,10,1.08,{sizeLabel:"320mm wide",dimensions:"320mm wide"})]},{id:"window-protection",category:"accessories",subset:"extras",name:"Ute Tray Window Protection",badge:"Black Mesh",material:"Aluminium mesh, black powder coat",summary:"Mesh that protects the rear window from loads moving in the tray.",highlights:["1500mm wide × 350mm high","Easy DIY install"],variants:[l("WM-02",[1500,null,350],"Black",220,8,.17,{dimensions:"1500 wide × 350 high mm"})]},{id:"led-light-bar",category:"accessories",subset:"extras",name:"LED Light Bar",badge:"Lighting",material:"LED",summary:"Light bars in 120W, 126W and 216W.",highlights:["Three outputs"],builderAction:{body:"G7 aluminium tray",parts:{lightbar:"Headboard top"}},variants:[l("LB126w",[505,73,107],"Black",139,3,.01,{sizeLabel:"126W"}),l("LB120w",[515,80,60],"Black",180,3,.01,{sizeLabel:"120W"}),l("LB216w",[null,null,null],"Black",195,5,.002,{sizeLabel:"216W",dimensions:"216W"})]}],ze="DuraTray Oz Panther Premium",be=[{name:"G7 1680 tray (UT-16)",source:"G7",lengthMm:1680,widthMm:1840},{name:"G7 1805 tray (UTG-18V2)",source:"G7",lengthMm:1805,widthMm:1820},{name:"G7 1830 tray (UT-18)",source:"G7",lengthMm:1830,widthMm:1890},{name:`${ze}, dual cab`,source:"DuraTray",cab:"Dual cab",lengthMm:1860,widthMm:1900},{name:`${ze}, extra cab`,source:"DuraTray",cab:"Extra cab",lengthMm:2080,widthMm:1900},{name:`${ze}, single cab`,source:"DuraTray",cab:"Single cab",lengthMm:2495,widthMm:1900},{name:"DuraTray steel, Ranger Super Duty dual cab",source:"DuraTray",vehicle:"Ranger Super Duty",cab:"Dual cab",lengthMm:1800,widthMm:1950},{name:"DuraTray steel, Ranger Super Duty extra cab",source:"DuraTray",vehicle:"Ranger Super Duty",cab:"Extra cab",lengthMm:2150,widthMm:1950},{name:"DuraTray steel, Ranger Super Duty single cab",source:"DuraTray",vehicle:"Ranger Super Duty",cab:"Single cab",lengthMm:2460,widthMm:1950},{name:"Isuzu genuine alloy, D-MAX crew cab SX",source:"Isuzu UTE, via CarsGuide",vehicle:"Isuzu D-MAX",cab:"Dual cab",lengthMm:1800,widthMm:1777},{name:"Isuzu genuine alloy, D-MAX space cab SX",source:"Isuzu UTE, via CarsGuide",vehicle:"Isuzu D-MAX",cab:"Extra cab",lengthMm:2100,widthMm:1777},{name:"Isuzu genuine alloy, D-MAX single cab SX",source:"Isuzu UTE, via CarsGuide",vehicle:"Isuzu D-MAX",cab:"Single cab",lengthMm:2550,widthMm:1777}];function We(e,t){const o=Math.min(t.lengthMm-e.lengthMm,t.widthMm-e.widthMm);return o<0?"no":o<20?"tight":"yes"}const Rt=["Isuzu N-Series","Isuzu NPR","Isuzu F-Series","Hino 300 Series","Hino 500 Series","Fuso Canter","Fuso Fighter"],Dt=["LandCruiser 79",...Rt,"Tandem Trailers"],ua=["Toyota HiLux","Ford Ranger","Ranger Super Duty","Isuzu D-MAX","Mazda BT-50","Mitsubishi Triton","Nissan Navara",...Dt];function qt(e,t){return Dt.includes(e)?[]:e==="Ranger Super Duty"?be.filter(o=>o.vehicle===e&&o.cab===t):be.filter(o=>o.cab===t&&(!o.vehicle||o.vehicle===e))}function de(e){for(const t of q){const o=t.variants.find(s=>s.sku===e);if(o)return{product:t,variant:o}}return null}const ma=[{quote:"Ordered 4 to start with, then 2 more and then another 2. Well built, competitive price and fast delivery. Happy to recommend highly!",author:"Mark McCallum",date:"May 2018",sku:"1558-FC"},{quote:"Have just installed a pair of these and I couldn't be happier, they are top quality at a reasonable price. Highly recommend!",author:"Cameron",date:"August 2023",sku:"1758-HC"},{quote:"fits perfectly and looks great on the back of the ute highly recommend",author:"Jason",date:"February 2026",sku:"CRDB-2"}],B={"Toyota HiLux":[1.82,1.77,1.78,"Ute"],"Ford Ranger":[1.96,1.78,1.85,"Ute"],"Isuzu D-MAX":[1.86,1.81,1.8,"Ute"],"Isuzu N-Series":[2,4.04,2.18,"Truck"],"Isuzu F-Series":[2.3,4.96,2.59,"Truck"],"Hino 300 Series":[2.05,4.24,2.2,"Truck"],"Fuso Canter":[2.08,4.07,2.17,"Truck"],"Isuzu NPR":[2.23,4,2.27,"Truck"],"Hino 500 Series":[2.34,5,2.45,"Truck"],"Fuso Fighter":[2.4,5.01,2.48,"Truck"],"Tandem trailer":[1.91,3.06,1.02,"Trailer"]},Ft={"Toyota HiLux":{"Extra cab":.27,"Single cab":.75},"Ford Ranger":{"Extra cab":.36,"Single cab":.8},"Isuzu D-MAX":{"Extra cab":.23,"Single cab":.76}};function Ne(e){var r;const[t,o,s,a]=B[e.vehicle],n=e.body==="G7 aluminium tray"&&a==="Ute"?1.83:0;return[t,Math.max(o,n)+(((r=Ft[e.vehicle])==null?void 0:r[e.cab])??0),s,a]}const Ae=e=>q.filter(e).flatMap(t=>t.variants.map(o=>({...o,product:t.id,subset:t.subset,title:t.name}))),M=(...e)=>Ae(t=>e.includes(t.id)),Pt=e=>e.subset==="under-tray"||e.id==="truck-underbody-box",dt=Ae(e=>e.category==="toolboxes"&&!Pt(e)),ha=["Behind rear wheel, left","Behind rear wheel, right","Ahead of rear wheel, left","Ahead of rear wheel, right"],D={canopy:{name:"Canopy",options:Ae(e=>e.category==="canopies"),mounts:["Headboard","Rear deck"]},box:{name:"Toolbox",options:dt,mounts:["Left deck","Right deck"]},box2:{name:"Second toolbox",options:dt,mounts:["Left deck","Right deck"]},underbox:{name:"Under-tray toolboxes, pair",options:Ae(Pt),mounts:["Behind rear wheels","Ahead of rear wheels"]},trundle:{name:"Under-tray roller drawer",options:M("under-tray-drawer"),mounts:["Under tray, rear"]},tank:{name:"Water holder",options:M("water-holder"),mounts:ha},rack:{name:"Rear ladder rack",options:M("rear-ladder-rack"),mounts:["Rear edge"]},pins:{name:"Ladder rack pins",options:M("ladder-rack-pin"),mounts:["Headboard loop","Rear rack","Both racks"]},drawer:{name:"Canopy drawer",options:M("canopy-drawer","canopy-double-drawer"),mounts:["Canopy left","Canopy right"]},riser:{name:"Drawer riser, 80mm",options:M("canopy-drawer-riser"),mounts:["Under canopy drawer"]},pantry:{name:"Canopy pantry",options:M("canopy-pantry"),mounts:["Canopy left","Canopy right"]},shelf:{name:"Shelf unit",options:M("shelf-unit"),mounts:["Canopy left","Canopy right","Inside toolbox"]},unit:{name:"Toolbox drawer unit",options:M("drawer-unit-3","drawer-unit-4"),mounts:["Inside toolbox"]},roofrack:{name:"Canopy roof rack",options:M("canopy-roof-rack"),mounts:["Canopy roof"]},roofbars:{name:"Canopy ladder racks, two bars",options:M("canopy-ladder-rack"),mounts:["Canopy roof"]},ladder:{name:"Canopy ladder",options:M("canopy-ladder"),mounts:["Canopy rear, left"]},spare:{name:"Spare wheel carrier",options:M("spare-wheel-carrier"),mounts:["Canopy rear, right"]},jerry:{name:"Jerry can holder",options:M("jerry-can-holder"),mounts:["Rear left corner","Rear right corner"]},lightbar:{name:"LED light bar",options:M("led-light-bar"),mounts:["Headboard top"]}},E=(e,t)=>D[t].options.find(o=>{var s;return o.sku===((s=e.skus)==null?void 0:s[t])})??D[t].options[0],ut=(e,t)=>{const o=E(e,t);return t==="canopy"?[o.widthMm/1e3,o.lengthMm/1e3]:t==="box"||t==="box2"?[o.widthMm/1e3,o.lengthMm/1e3]:t==="jerry"?[o.lengthMm/1e3,o.widthMm/1e3]:null};function mt(e,t,o,s,a=0){const n=o*.52,r=n-o/2,c=t/2-a/2-.045;return{Headboard:[0,r+s/2+.09],"Rear deck":[0,n+o/2-s/2-.12],"Left deck":[-c,r+s/2+.06],"Right deck":[c,r+s/2+.06],"Rear left corner":[-c,n+o/2-s/2-.06],"Rear right corner":[c,n+o/2-s/2-.06],"Rear edge":[0,n+o/2-.09]}[e]}const pa={"Toyota HiLux":[.565,.39],"Ford Ranger":[.53,.4],"Isuzu D-MAX":[.565,.39],"Isuzu N-Series":[2.57,.35],"Isuzu F-Series":[3.27,.4],"Hino 300 Series":[2.68,.37],"Fuso Canter":[2.66,.36],"Isuzu NPR":[2.58,.37],"Hino 500 Series":[3.4,.4],"Fuso Fighter":[3.41,.42],"Tandem trailer":[1.5,.33]};function ba(e){var n;const[,t]=Ne(e),[o,s]=pa[e.vehicle],a=o+(((n=Ft[e.vehicle])==null?void 0:n[e.cab])??0);return{ahead:a-s-.08-t*.02,behind:t*1.02-.03-(a+s+.06),zRA:a,r:s}}const ht={};function ga(e){if(ht[e.sku])return ht[e.sku];const t=e.widthMm>=1700,o=["half-door-toolbox","foreman-3"].includes(e.product)?300:0;return{estimated:!0,betweenStruts:e.lengthMm-150,depth:t?Math.round(e.widthMm/2-45):e.widthMm-80,height:e.heightMm-(t?190:120)-o}}const ya=["pro-box-2","pro-box-4","tradesman","foreman-3","truck-toolbox-3","truck-toolbox-4"],Me={drawer:1,pantry:1,shelf:1,unit:1},Le=e=>e.startsWith("Canopy")?"canopy":e==="Inside toolbox"?"box":e==="Under canopy drawer"?"drawer":null;function pt(e,t){const o=E(e,t);return t==="pantry"?[o.widthMm,o.lengthMm,o.heightMm]:[o.lengthMm,o.widthMm,o.heightMm+(t==="drawer"&&e.parts.riser?80:0)]}function Bt(e,t,o=e.parts[t]){if(!Me[t]||!o)return"";const s=E(e,Le(o)),a=ga(s),n=a.estimated?" (estimated from G7’s photos; G7 confirms before quoting)":"",c=Object.keys(Me).filter(b=>b===t||e.parts[b]===o).reduce((b,p)=>b+pt(e,p)[0],0),[,h,d]=pt(e,t),m=D[t].name;if(ya.includes(s.product))return`${m} will not fit: the ${s.sku} already has built-in drawers.`;const w=[[c,a.betweenStruts,"between the struts"],[h,a.depth,"deep inside"],[d,a.height,"of door height"]].find(([b,p])=>b>p);return w?`${m} will not clear the ${s.sku}: it needs ${w[0]}mm ${w[2]} and there is about ${w[1]}mm${n}.`:`${m} clears the ${s.sku} with about ${a.betweenStruts-c}mm to spare between the struts${n}.`}const fa=e=>Object.keys(e.parts).map(t=>Bt(e,t)).filter(Boolean);function _(e,t,o){var u;const s=D[t];if(!(s!=null&&s.mounts.includes(o)))return"Choose a listed mounting point.";if((u=e.skus)!=null&&u[t]&&!s.options.some(y=>y.sku===e.skus[t]))return"Choose a listed model.";const a=E(e,t),n=B[e.vehicle][3],r=e.body==="Factory styleside",c=Le(o);if(c&&!e.parts[c])return`Add the ${D[c].name.toLowerCase()} first.`;if(t==="pins"&&o!=="Headboard loop"&&!e.parts.rack)return"Add the rear ladder rack first.";if(t==="roofrack"&&E(e,"canopy").lengthMm<a.lengthMm)return`This rack is ${a.lengthMm}mm long, so it needs the ${a.lengthMm}mm canopy.`;if(!Me[t]&&Object.entries(e.parts).some(([y,x])=>t!==y&&x===o))return"This mounting point is occupied.";if(a.subset==="truck"&&n!=="Truck")return"This box is built for truck trays.";if(r&&t!=="box")return"Choose a flat tray for this component.";if(["underbox","tank","trundle"].includes(t)){const y=ba(e),x=a.lengthMm/1e3;if(t==="trundle")return x>Ne(e)[1]?"This tray is shorter than the drawer.":"";const C=o.startsWith("Ahead")?"ahead":"behind";if(x>y[C])return`No room ${C==="ahead"?"ahead of":"behind"} the rear wheel on this body: ${Math.max(0,Math.round(y[C]*1e3))}mm free, ${a.lengthMm}mm needed.`;const I=t==="tank"?e.parts.underbox:e.parts.tank;return I!=null&&I.startsWith(o.split(" ")[0])?"That spot is taken by the other under-tray item.":""}if(Me[t]){const y=Bt(e,t,o);return/ will not /.test(y)?y:""}const h=ut(e,t);if(!h)return"";const[d,m]=Ne(e),[w,b]=h,[p,f]=mt(o,d,m,b,w);if(Math.abs(p)+w/2>d/2||b>m)return"This model is larger than the deck.";for(const[y,x]of Object.entries(e.parts)){const C=y!==t&&ut(e,y);if(!C)continue;const[I,Kt]=mt(x,d,m,C[1],C[0]);if(Math.abs(p-I)<(w+C[0])/2-.001&&Math.abs(f-Kt)<(b+C[1])/2-.001)return"This position overlaps another component."}return""}function pe(e,t){delete e.parts[t];for(let o=!0;o;){o=!1;for(const[s,a]of Object.entries(e.parts))(Le(a)&&!e.parts[Le(a)]||s==="pins"&&a!=="Headboard loop"&&!e.parts.rack)&&(delete e.parts[s],o=!0)}}const va=[["Ranger Super Duty",/\b(?:ford\s+)?(?:ranger\s+)?super\s?duty\b/],["Toyota HiLux",/\b(?:toyota\s+)?(?:hi-?\s?lux|hylux)\b/],["Ford Ranger",/\b(?:ford\s+)?(?:ranger|wildtrak)\b/],["Isuzu D-MAX",/\b(?:isuzu\s+)?d-?\s?max\b/],["Mazda BT-50",/\b(?:mazda\s+)?bt-?\s?50\b/],["Mitsubishi Triton",/\b(?:mitsubishi\s+)?triton\b/],["Nissan Navara",/\b(?:nissan\s+)?navara\b/],["LandCruiser 79",/\b(?:toyota\s+)?(?:land\s?cruiser(?:\s+7[09])?|lc\s?79|7[09]\s+series)\b/],["Isuzu F-Series",/\b(?:isuzu\s+)?(?:f-?\s?series|frr|fsr|frd)\b/],["Isuzu NPR",/\b(?:isuzu\s+)?npr\b/],["Isuzu N-Series",/\b(?:isuzu\s+)?(?:n-?\s?series|nlr|nmr|isuzu\s+truck)\b/],["Hino 500 Series",/\bhino\s+(?:500|f[cde])(?:\s+series)?\b/],["Hino 300 Series",/\bhino(?:\s+300)?(?:\s+series)?\b/],["Fuso Fighter",/\b(?:fuso\s+)?fighter\b/],["Fuso Canter",/\b(?:fuso\s+canter|fuso|canter)\b/],["Tandem Trailers",/\b(?:tandem\s+)?trailers?\b/]],wa=[["Dual cab",/\b(?:dual|double|crew)[\s-]?cabs?\b/],["Extra cab",/\b(?:extra|space|super|king|freestyle)[\s-]?cabs?\b/],["Single cab",/\bsingle[\s-]?cabs?\b/]],ka=[[["Checkerplate"],/\bchecker(?:ed)?[\s-]?plate\b|\bchecker\b/],[["Flat Plate"],/\bflat[\s-]?plate\b/],[["Black"],/\bblack\b/],[["White"],/\bwhite\b/],[["Raw Alloy","Checkerplate","Flat Plate"],/\b(?:raw|mill|silver|unpainted)\b/]],$a=[["canopies",/\bcanop(?:y|ies)\b/],["toolboxes",/\btool\s?box(?:es)?\b|\bbox(?:es)?\b/],["accessories",/\baccessor(?:y|ies)\b/],["trays",/\b(?:ute\s+)?trays?\b/]],je=/\b(?:weights?|weigh|heavy|kgs?|kilos?|gross|net|cubic|cbm|volume|freight|shipping|delivery|deliver|gvm|m3)\b/g,Sa=new Set("a an and any are as at be best by can do does fit fits fitting for from get give go have hey hi how i if im in is it its like long looking me mm my need of on options option or our please recommend show size sizes some something suit suits that the their them there this to ute utes want what whats which will with work would you your alloy aluminium aluminum matte matt satin gloss ripple textured powder powdercoat powdercoated coat coated finish colour color colours".split(" ")),Ee=e=>`${e.name} ${ye.find(t=>t.id===e.category).subsets.find(t=>t.id===e.subset).label}`.toLowerCase().replace(/-/g," ");function Ht(e){var p,f;let t=` ${String(e||"").toLowerCase()} `;const o=u=>{const y=u.test(t);return y&&(t=t.replace(new RegExp(u.source,"g")," ")),y},s=((p=va.find(([,u])=>o(u)))==null?void 0:p[0])||null,a=((f=wa.find(([,u])=>o(u)))==null?void 0:f[0])||null,n=o(/\bdura-?\s?trays?\b|\b(?:dealer(?:ship)?|stock|factory|oem|existing|current)\s+(?:\w+\s+)?trays?\b/),r=o(/\b(?:internal|inside|interior|floor\s+space|door\s+opening|opening|between\s+the\s+struts|struts?|clearance)\b(?:\s+(?:dimensions?|measurements?|space))?/),c=je.test(t);je.lastIndex=0,t=t.replace(/\b\d+(?:\.\d+)?\s*kgs?\b/g," ").replace(je," "),t=t.replace(/\b(under|part)[\s-]?tray\b/g," $1_tray ");const h=[...new Set(ka.filter(([,u])=>o(u)).flatMap(([u])=>u))];let d=$a.filter(([,u])=>o(u)).map(([u])=>u);d.length>1&&(d=d.filter(u=>u!=="trays")),t=t.replace(/(\d)\s*(?:mm)?\s*[x×*]\s*(?=\d)/g,"$1 ");const m=new Set,w=[],b=[];t=t.replace(/\b(\d(?:\.\d+)?)\s*m(?:etres?|eters?)?\b/g,(u,y)=>(m.add(Math.round(y*1e3))," ")).replace(/\b(\d{2,3})\s*cm\b/g,(u,y)=>(m.add(y*10)," ")).replace(/\b([2-4])[\s-]drawers?\b/g,(u,y)=>(b.push(`${y} drawer`)," "));for(const u of t.split(/[\s,;?!"()+/]+/).map(y=>y.replace(/^[.'-]+|[.'-]+$/g,"")).filter(Boolean)){const y=u.match(/^(\d{3,4})(mm)?$/);y?s&&!y[2]&&y[1]>=1980&&y[1]<=2035||m.add(Number(y[1])):/\d/.test(u)&&u.length>=4&&q.some(x=>x.variants.some(C=>C.sku.includes(u.toUpperCase())))?w.push(u.toUpperCase()):u.length>1&&!Sa.has(u.replace(/'/g,""))&&b.push(u.replace(/[_-]/g," ").replace(/([^s])s$/,"$1"))}return{vehicle:s,cab:a,dealerTray:n,internal:r,freight:c,colours:h,categories:d,numbers:[...m],skus:w,words:b}}const Ot=e=>e.lengthMm?`${Math.round(e.lengthMm/100)*100}mm`:"Other",xa=(e,t)=>Math.abs(e.lengthMm-t)<=30||e.widthMm===t||e.heightMm===t||e.sku.startsWith(String(t));function Ca(e,t,o,s){return e.fits?e.fits.includes(o)&&s==="Dual cab":e.subset==="truck"?[...Rt,"Tandem Trailers"].includes(o):e.category==="accessories"?!0:qt(o,s).every(a=>We(t,a)!=="no")}function Ta({category:e="all",subset:t="all",size:o="all",colour:s="all",query:a="",parsed:n=Ht(a),titlesOnly:r=!1}={}){const{vehicle:c,cab:h,colours:d,numbers:m,skus:w,words:b}=n,p=r?b.filter(u=>u.length>3&&q.some(y=>Ee(y).includes(u))):b,f=[];for(const u of q){if(e!=="all"&&u.category!==e||t!=="all"&&u.subset!==t||n.categories.length&&!n.categories.includes(u.category))continue;const y=r?Ee(u):`${Ee(u)} ${u.material} ${u.summary} ${u.highlights.join(" ")} ${(u.fits||[]).join(" ")}`.toLowerCase().replace(/-/g," ");if(!p.every(C=>y.includes(C)))continue;const x=u.variants.filter(C=>(o==="all"||Ot(C)===o)&&(s==="all"||C.colour===s)&&(!d.length||d.includes(C.colour))&&m.every(I=>xa(C,I))&&w.every(I=>C.sku.includes(I))&&(!c||Ca(u,C,c,h||"Dual cab")));x.length&&f.push({product:u,matchedVariants:x})}return f}function Aa(e,t=[]){const o=q.filter(s=>!t.length||t.includes(s.category)).flatMap(s=>s.variants.map(a=>a.lengthMm));return[...new Set(o)].sort((s,a)=>Math.abs(s-e)-Math.abs(a-e)).slice(0,3).sort((s,a)=>s-a)}function Ma({vehicle:e,cab:t}){if(!e)return"";const o=qt(e,t||"Dual cab");if(!o.length)return`We have no published deck size on file for ${e}, so nothing here is confirmed to fit. Send us the deck length and width, or the tray maker’s spec sheet.`;const s=t?"":" I’ve assumed a dual cab, so tell me if yours is an extra or single cab.",a=o.some(n=>n.vehicle===e)?"":` DuraTray publishes this size by cab type, not specifically for the ${e}.`;return`Checked against published ${(t||"Dual cab").toLowerCase()} tray sizes: ${o.map(n=>`${n.name} (${n.lengthMm} × ${n.widthMm}mm)`).join("; ")}.${a}${s}`}function La(e,t,o,s){e.innerHTML=`<h3>Supplier emails</h3>
    <p>Prepare an email for the factory or translate a reply for Gerard.</p>
    <div class="fields"><label>Translate into<select id="language"><option value="zh">Simplified Chinese</option><option value="en">Australian English</option></select></label>
    <label>Load example<select id="sample"><option value="">Choose an example</option></select></label></div>
    <div class="fields"><label>Original email<textarea id="original" maxlength="6000" rows="10"></textarea></label>
    <label>Translation for review<textarea id="translated" rows="10"></textarea></label></div>
    <p class="notice" id="availability"></p>
    <div class="actions"><button type="button" class="btn" id="translate">Translate email</button><button type="button" class="btn ghost" id="copy">Copy translation</button></div>
    <p role="status" class="notice" id="translation-status"></p>`;const a=y=>e.querySelector("#"+y),n=a("original"),r=a("translated"),c=a("language"),h=a("sample"),d=a("translation-status"),m=a("copy"),w=a("translate");a("availability").textContent=s?"Custom drafts are sent to OpenAI when you select Translate email. Check technical terms and approval conditions before sending.":"Offline examples available. Connect the translation service for custom emails.",o.forEach(([y],x)=>h.add(new Option(y,String(x))));const b=y=>(y.match(/[A-Z0-9]+(?:-[A-Z0-9]+)+|[A-Z]+\d+[A-Z]*|[±+-]?\d+(?:[.,]\d+)*|\b(?:mm|cm|kg|USD|AUD|CNY)\b|[%$¥]/g)||[]).sort();let p="";function f(){m.disabled=!r.value.trim();const y=JSON.stringify(b(n.value))===JSON.stringify(b(r.value));d.textContent=p+(y?" · Check wording and specifications before sending.":" · Check figures, units and codes. Detected differences between drafts."),d.className=y?"notice":"error"}function u(){r.value="",m.disabled=!0,d.textContent="",h.value=""}u(),n.oninput=c.onchange=u,r.oninput=f,h.onchange=()=>{if(!h.value)return;const[,,y]=o[h.value];c.value=h.value==="2"?"en":"zh",n.value=c.value==="en"?y:o[h.value][1],r.value="",d.textContent="",m.disabled=!0},w.onclick=async()=>{if(!n.value.trim()){d.textContent="Enter an email first.";return}const y=[n,c,h,w,r];y.forEach(x=>x.disabled=!0),m.disabled=!0,d.textContent="Translating…";try{const x=await t("ops/translate","POST",{source:n.value,direction:c.value});p=x.mode,r.value=x.text,r.lang=c.value==="zh"?"zh-CN":"en-AU",f()}catch(x){d.textContent=x.message}finally{y.forEach(x=>x.disabled=!1)}},m.onclick=async()=>{try{await navigator.clipboard.writeText(r.value),f(),d.textContent+=" Copied."}catch{r.select(),d.textContent="Translation selected. Use your device’s copy command."}}}const N=e=>"$"+e.toLocaleString("en-AU");function Ra(e){if(!Array.isArray(e)||!e.length||e.length>40)return null;const t=[];for(const s of e){const a=typeof(s==null?void 0:s.sku)=="string"&&de(s.sku);if(!a||!Number.isInteger(s.qty)||s.qty<1||s.qty>20||t.some(h=>h.sku===s.sku))return null;const{product:n,variant:r}=a,c=parseFloat(r.price.replace(/[$,]/g,""));t.push({sku:r.sku,qty:s.qty,name:n.name,size:r.dimensions,colour:r.colour,image:r.image,unit:c,total:c*s.qty,chargeKg:s.qty*Math.max(r.shipKg,Lt(r.cubicM3))})}const o=s=>t.reduce((a,n)=>a+n[s],0);return{lines:t,subtotal:o("total"),chargeKg:o("chargeKg")}}const v=(e,t=18)=>Jt(e,{width:t,height:t,"aria-hidden":"true","stroke-width":1.9}).outerHTML,zt=(e=58,t=32)=>`<img class="brand-mark" src="media/g7-logo.png" width="${e}" height="${t}" alt="" style="object-fit:contain">`,Da=document.querySelector("#app"),le=new Date().getFullYear(),bt=["New quote","Reviewing","Awaiting payment","Order confirmed","Packing","Dispatched","Delivered"],Q=["Factory styleside","Stock trayback","G7 aluminium tray"],g={vehicle:"Toyota HiLux",year:le,cab:"Dual cab",body:Q[2],parts:{canopy:"Headboard"},skus:{canopy:"UCS18-M"},open:!1},i=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),U=(e,t)=>`<option${e===t?" selected":""}>${i(e)}</option>`;let V="all",Re="all",De="all",qe="all",te="";const we=new Map;let T=new Map;try{T=new Map(JSON.parse(localStorage.getItem("g7-cart")||"[]").filter(([e,t])=>de(e)&&Number.isInteger(t)&&t>0&&t<=20))}catch{}let J=null,gt=null,Ve=0,ke=null,$e=0,Ke=sessionStorage.getItem("g7-key")||"",Z=sessionStorage.getItem("g7-chat"),yt=null,Qe="";const Xe={};async function H(e,t="GET",o){const s=await fetch("api/"+e,{method:t,headers:{"Content-Type":"application/json","x-ops-key":Ke},body:o===void 0?void 0:JSON.stringify(o)}),a=await s.json().catch(()=>({error:"This preview is look-only, so nothing was sent."}));if(!s.ok)throw new Error(a.error||"The request could not be completed.");return a}function A(e,t,o=!1){e&&(e.className="status "+(o?"error":"success"),e.textContent=t)}const ft=(e=!1)=>`
  <a class="brand" href="#top">
    ${zt(58,32)}
    <span class="brand-text">
      <strong${e?' style="color:#fff"':""}>G7 AUSTRALIA</strong>
      <small${e?' style="color:#9aa4b4"':""}>Trays · Canopies · Toolboxes</small>
    </span>
  </a>`;function qa(){var r,c,h;const e=new Intl.DateTimeFormat("en-AU",{timeZone:"Australia/Brisbane",weekday:"short",hour:"numeric",minute:"numeric",hour12:!1}).formatToParts(new Date),t=((r=e.find(d=>d.type==="weekday"))==null?void 0:r.value)||"Mon",o=Number(((c=e.find(d=>d.type==="hour"))==null?void 0:c.value)||0),s=Number(((h=e.find(d=>d.type==="minute"))==null?void 0:h.value)||0),a=o*60+s;if(["Mon","Tue","Wed","Thu","Fri"].includes(t)&&a>=450&&a<990)return{open:!0,detail:"Open now · Closes 4:30 PM"};if(t==="Sat"&&a>=510&&a<750)return{open:!0,detail:"Open now · Closes 12:30 PM"};let n="Opens 7:30 AM";return t==="Fri"&&a>=990?n="Opens Sat 8:30 AM":t==="Sat"&&a<510?n="Opens 8:30 AM":(t==="Sat"&&a>=750||t==="Sun")&&(n="Opens Mon 7:30 AM"),{open:!1,detail:`Closed · ${n}`}}const vt=`
  <a class="promo-item" href="#quote" data-promo="G7BUNDLE">TRAY + CANOPY PACKAGE DEAL <span class="promo-code">CODE: G7BUNDLE</span></a>
  <span class="promo-sep" aria-hidden="true">•</span>
  <a class="promo-item" href="#quote" data-promo="TRADE10">TRADE &amp; FLEET PRICING AVAILABLE <span class="promo-code">FREE QUOTE</span></a>
  <span class="promo-sep" aria-hidden="true">•</span>
  <a class="promo-item" href="#category/all">SEARCH BY SIZE (1200MM, 1800MM) OR COLOUR</a>
  <span class="promo-sep" aria-hidden="true">•</span>
  <a class="promo-item" href="#showroom">INSURED AUSTRALIA-WIDE FREIGHT OR GEEBUNG QLD PICKUP</a>
  <span class="promo-sep" aria-hidden="true">•</span>
`;Da.innerHTML=`
  <div class="promo-bar" role="region" aria-label="Current offers and announcements">
    <div class="promo-track">
      <div class="promo-group">${vt}</div>
      <div class="promo-group" aria-hidden="true">${vt}</div>
    </div>
  </div>
  <header class="nav">
    <div class="wrap">
      ${ft(!1)}
      <nav id="navigation" class="links" aria-label="Primary">
        <a href="#category/trays" data-route-link="trays">Ute Trays</a>
        <a href="#category/canopies" data-route-link="canopies">Canopies</a>
        <a href="#category/toolboxes" data-route-link="toolboxes">Toolboxes</a>
        <a href="#category/accessories" data-route-link="accessories">Accessories</a>
        <a href="#trust" data-route-link="trust">Why G7</a>
        <a href="#showroom" data-route-link="showroom">Showroom</a>
        <a href="#builder" data-route-link="builder">3D Planner<span class="beta-pill">Beta</span></a>
      </nav>
      <div class="nav-actions">
        <a class="btn ghost nav-cart-btn" href="#cart" aria-label="Cart">${v(ra,18)}<span class="quote-count" id="nav-quote-count" hidden>0</span></a>
        <a class="btn nav-quote-btn" href="#quote" id="nav-quote-btn">Free quote ${v(L,16)}</a>
        <button class="menu-btn" type="button" aria-controls="navigation" aria-expanded="false" aria-label="Toggle navigation">${v(xt,20)}</button>
      </div>
    </div>
  </header>
  <div class="hours-strip" aria-label="Showroom hours and live availability">
    <div class="wrap">
      <div class="hours-main">
        <span id="hours-presence"></span>
        <a class="hours-loc" href="#showroom">Geebung showroom</a>
        <dl class="hours-times">
          <div><dt>Mon–Fri</dt><dd>7:30am–4:30pm</dd></div>
          <div><dt>Sat</dt><dd>8:30am–12:30pm</dd></div>
        </dl>
      </div>
      <a class="hours-ops-link" href="#operations">Workshop Console</a>
    </div>
  </div>

  <main id="screen"></main>

  <footer class="footer">
    <div class="wrap">
      <div class="footer-grid">
        <div class="stack">
          ${ft(!0)}
          <p>Heavy-duty aluminium ute trays, canopies, tradesman toolboxes and modular drawer systems. Direct-sourced quality backed locally from Brisbane.</p>
        </div>
        <div>
          <h4>Product Range</h4>
          <ul>
            <li><a href="#category/trays">Aluminium Ute Trays</a></li>
            <li><a href="#category/canopies">Gullwing &amp; Lift-Off Canopies</a></li>
            <li><a href="#category/toolboxes">Ute &amp; Truck Toolboxes</a></li>
            <li><a href="#category/accessories">Drawers &amp; Ladder Racks</a></li>
          </ul>
        </div>
        <div>
          <h4>Fit-Out &amp; Support</h4>
          <ul>
            <li><a href="#quote">Request a Free Quote</a></li>
            <li><a href="#builder">3D Fit-Out Planner (Beta)</a></li>
            <li><a href="#trust">Why Trades Choose G7</a></li>
            <li><a href="#showroom">Geebung Showroom &amp; Hours</a></li>
          </ul>
        </div>
        <div>
          <h4>Brisbane Showroom</h4>
          <ul>
            <li>15 Basalt Street, Geebung QLD 4034</li>
            <li>Mon–Fri: 7:30am – 4:30pm</li>
            <li>Sat: 8:30am – 12:30pm</li>
            <li><a href="#operations">Staff Operations Console</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${le} G7 Australia · Private Redesign Concept</span>
        <span>All weights, cubic volumes, fitment &amp; pricing confirmed prior to order dispatch.</span>
      </div>
    </div>
  </footer>

  <div id="modal-root"></div>

  <button class="chat-toggle" type="button" aria-label="Open G7 live chat" aria-expanded="false" aria-controls="chat">
    <span class="chat-hint">Ask a size or vehicle question</span>
    ${zt(42,24)}
  </button>

  <aside id="chat" class="chat panel stack" hidden>
    <div class="chat-head">
      <h3>G7 Fitment Chat</h3>
      <button class="btn ghost small" type="button" data-close-chat aria-label="Close chat">${v(He,16)}</button>
    </div>
    <p class="notice">Ask about a size, colour, your ute or freight. Instant answers come from our product list, and the G7 team replies here too.</p>
    <div class="messages" aria-live="polite"><p class="notice">Start a conversation below or tap a quick question.</p></div>
    <div class="chat-prompts" aria-label="Quick fitment questions">
      <button type="button" class="chat-prompt-chip" data-chat-prompt="1200mm options">1200mm options</button>
      <button type="button" class="chat-prompt-chip" data-chat-prompt="HiLux on a dealer stock tray">HiLux on dealer tray</button>
      <button type="button" class="chat-prompt-chip" data-chat-prompt="How do weight and cubic freight work?">Weight &amp; cubic freight</button>
    </div>
    <form class="stack" id="chat-form">
      <div id="voice-recording" class="voice-bar" hidden>
        <div class="voice-bar-left"><span class="rec-dot"></span><span id="voice-timer">Recording 0:00</span></div>
        <div class="actions" style="gap:6px">
          <button class="btn small" type="button" id="voice-stop">${v(Mt,13)} Stop</button>
          <button class="btn ghost small" type="button" id="voice-cancel" aria-label="Cancel recording">${v(Ie,14)}</button>
        </div>
      </div>
      <div id="voice-preview" class="voice-preview" hidden>
        <div class="voice-preview-head">
          <span id="voice-preview-label">Voice note ready</span>
          <button class="btn ghost small" type="button" id="voice-discard" aria-label="Remove voice note">${v(Ie,14)} Remove</button>
        </div>
        <audio id="voice-audio-el" class="chat-audio" controls preload="metadata"></audio>
      </div>
      <label>Message
        <input name="text" maxlength="600" placeholder="e.g. 1200mm toolbox, HiLux canopy or tap Voice note…">
      </label>
      <div class="chat-actions">
        <button class="voice-btn" type="button" id="voice-record" aria-label="Record a voice note">${v(Ct,17)} Voice note</button>
        <button class="btn" type="submit" id="chat-send">${v(at,16)} Send message</button>
      </div>
      <div class="status" role="status"></div>
    </form>
  </aside>
`;const k=document.querySelector("#screen"),F=document.querySelector("#modal-root"),ne=document.querySelector(".menu-btn"),Fa=document.querySelector(".nav");function jt(){const e=qa(),t=e.open?"is-open":"is-closed",o=document.querySelector("#hours-presence");o&&(o.innerHTML=`<span class="presence-pill ${t}"><span class="presence-dot" aria-hidden="true"></span>${i(e.detail)}</span>`)}jt();setInterval(jt,6e4);function W(){try{localStorage.setItem("g7-cart",JSON.stringify([...T]))}catch{}const e=document.querySelector("#nav-quote-count");e&&(e.textContent=String([...T.values()].reduce((t,o)=>t+o,0)),e.hidden=T.size===0)}function X(e){document.querySelectorAll("[data-route-link]").forEach(t=>{t.classList.toggle("active",t.dataset.routeLink===e)})}function st(e){ne.setAttribute("aria-expanded",String(e)),ne.innerHTML=v(e?He:xt,20),Fa.classList.toggle("expanded",e)}ne.onclick=()=>st(ne.getAttribute("aria-expanded")!=="true");document.addEventListener("click",e=>{const t=e.target.closest("[data-promo]");t&&(Qe=t.dataset.promo),e.target.closest(".nav a")&&st(!1),e.target.closest('a[href^="#category"]')&&(te="");const o=e.target.closest("[data-chat-sku]");o&&Fe(o.dataset.chatSku)});document.addEventListener("keydown",e=>{e.key==="Escape"&&(F.innerHTML&&xe(),ne.getAttribute("aria-expanded")==="true"&&(st(!1),ne.focus()))});const Se=[{file:"tray-0.jpg",eyebrow:"Flagship Aluminium Fit-Outs",title:"Built tough for<br>Australian rigs.",copy:"Heavy-duty aluminium ute trays, weather-sealed canopies and tradesman toolboxes—direct-sourced factory quality without the middleman markup.",alt:"White dual cab ute fitted with a satin black G7 touring tray on an Australian bush track"},{file:"tray-5.jpg",eyebrow:"Integrated Under-Tray Storage",title:"Every tool locked.<br>Every millimetre used.",copy:"Slide-out trundle drawers, tapered flared boxes and modular canopy shelving engineered for commercial trades and touring setups.",alt:"G7 under-tray slide-out drawer extended cleanly beneath the rear deck"},{file:"tray-6.jpg",eyebrow:"Commercial & Touring Range",title:"Precision folded.<br>Ready for work.",copy:"Inspect our trays, gullwing canopies and toolboxes at our Geebung Brisbane showroom or arrange insured Australia-wide delivery.",alt:"Close-up of G7 aluminium tray compartment and heavy-duty latches"}];function Pa(){const e=k.querySelector(".hero");if(!e)return;const t=e.querySelector(".hero-photo"),o=e.querySelector("[data-pause]");let s=0,a=null,n=matchMedia("(prefers-reduced-motion: reduce)").matches;function r(m){s=(m+Se.length)%Se.length;const w=Se[s];t.src="media/"+w.file,t.alt=w.alt,e.querySelector(".eyebrow").textContent=w.eyebrow,e.querySelector("h1").innerHTML=w.title,e.querySelector(".hero-copy p").textContent=w.copy,e.querySelectorAll(".slide-dot").forEach((b,p)=>b.setAttribute("aria-current",String(p===s)))}function c(){clearInterval(a),o.innerHTML=v(n?oa:aa,16),o.setAttribute("aria-label",n?"Play slideshow":"Pause slideshow"),n||(a=setInterval(()=>{document.hidden||r(s+1)},6800))}function h(m){n=!0,r(m),c()}e.querySelector("[data-prev]").onclick=()=>h(s-1),e.querySelector("[data-next]").onclick=()=>h(s+1),e.querySelectorAll(".slide-dot").forEach((m,w)=>{m.onclick=()=>h(w)}),o.onclick=()=>{n=!n,c()};let d=null;e.ontouchstart=m=>{d=m.touches[0]},e.ontouchend=m=>{if(!d)return;const w=m.changedTouches[0],b=w.clientX-d.clientX;Math.abs(b)>50&&Math.abs(b)>Math.abs(w.clientY-d.clientY)&&h(s-Math.sign(b)),d=null},r(0),c(),ke=()=>clearInterval(a)}function xe(){F.innerHTML="",document.body.style.overflow=""}function Fe(e){const t=de(e);if(!t)return;const{product:o,variant:s}=t;we.set(o.id,s.sku);const a=T.has(s.sku),n=s.image.startsWith("tray-"),r=Lt(s.cubicM3),c=Math.max(r,s.shipKg),h=["canopies","toolboxes"].includes(o.category)&&o.subset!=="truck",d={yes:"Fits",tight:"Tight, measure",no:"Too big"},m=[...new Set(o.variants.map(p=>p.sizeLabel))],w=[...new Map(o.variants.map(p=>[p.colour,p.colourHex])).entries()];document.body.style.overflow="hidden",F.innerHTML=`
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div class="modal">
        <button class="modal-close" type="button" data-close-modal aria-label="Close product details">${v(He,18)}</button>
        <div class="modal-grid">
          <div class="modal-gallery">
            <img class="modal-main-img ${n?"cover":""}" id="modal-main" src="media/${s.image}" alt="${i(o.name)} ${i(s.colour)}">
            ${s.gallery.length>1?`<div class="modal-thumbs">${s.gallery.map((p,f)=>`<button type="button" class="${f===0?"active":""}" data-thumb="${p}" aria-label="View photo ${f+1}"><img src="media/${p}" alt=""></button>`).join("")}</div>`:""}
          </div>
          <div class="modal-info">
            <div>
              <span class="eyebrow">${i(o.badge)} · SKU ${i(s.sku)}</span>
              <h2 id="modal-title" style="font-size:1.65rem;margin-top:10px">${i(o.name)}</h2>
              <p class="muted" style="margin-top:8px;font-size:0.92rem">${i(o.summary)}</p>
            </div>

            <div style="display:flex;align-items:baseline;gap:12px;flex-wrap:wrap">
              <strong style="font-family:var(--font-display);font-size:1.9rem">${i(s.price)}</strong>
              <span class="notice">Guide price · Confirmed with vehicle fitment</span>
            </div>

            ${o.variants.length>1?`
              <div class="variant-controls">
                ${m.length>1?`
                  <div class="variant-row">
                    <span class="variant-row-label">Size</span>
                    ${m.map(p=>{const f=o.variants.find(u=>u.sizeLabel===p&&u.colour===s.colour)||o.variants.find(u=>u.sizeLabel===p);return`<button type="button" class="variant-chip ${s.sizeLabel===p?"active":""}" data-modal-sku="${i(f.sku)}">${i(p)}</button>`}).join("")}
                  </div>`:""}
                ${w.length>1?`
                  <div class="variant-row">
                    <span class="variant-row-label">Finish</span>
                    ${w.map(([p,f])=>{const u=o.variants.find(y=>y.colour===p&&y.sizeLabel===s.sizeLabel)||o.variants.find(y=>y.colour===p);return`<button type="button" class="variant-chip ${s.colour===p?"active":""}" data-modal-sku="${i(u.sku)}"><span class="swatch-dot" style="background:${f}"></span>${i(p)}</button>`}).join("")}
                  </div>`:""}
              </div>`:""}

            <div class="spec-list">
              <div class="spec-row"><span>Dimensions</span><strong>${i(s.dimensions)}</strong></div>
              <div class="spec-row"><span>Construction</span><strong>${i(o.material)}</strong></div>
              <div class="spec-row"><span>Finish</span><strong>${i(s.finish)}</strong></div>
              ${o.fits?`<div class="spec-row"><span>Suits dual cab</span><strong>${i(o.fits.join(", "))}</strong></div>`:""}
            </div>

            <div class="weight-box">
              <h3>Weight and freight</h3>
              <dl class="weight-list">
                <div><dt>Shipping weight <small>packed, on the scales</small></dt><dd>${s.shipKg} kg</dd></div>
                <div><dt>Space it takes up <small>packed cubic volume</small></dt><dd>${s.cubicM3} m³</dd></div>
                <div><dt>Cubic weight <small>m³ × 250kg, typical road freight</small></dt><dd>${r} kg</dd></div>
                <div class="charge"><dt>Freight likely charged on</dt><dd>${c} kg</dd></div>
                <div><dt>Net weight <small>what it adds to your ute</small></dt><dd>Ask us</dd></div>
              </dl>
              <p class="weight-note">Carriers charge on the higher of shipping weight and cubic weight${r>s.shipKg?`, so this freights as if it weighed ${r} kg, not ${s.shipKg} kg`:""}. We confirm the freight price before you pay.</p>
            </div>

            ${h?`
              <details class="fit-check">
                <summary>Will it fit my tray? <span>${be.filter(p=>We(s,p)!=="no").length} of ${be.length} published trays</span></summary>
                <ul>${be.map(p=>{const f=We(s,p);return`<li><span>${i(p.name)}<small>${p.lengthMm} × ${p.widthMm}mm · Source: ${i(p.source)}</small></span><b class="fit-${f}">${d[f]}</b></li>`}).join("")}</ul>
                <p>Compares outside dimensions only. Dealer and DuraTray decks vary by model and options, so we confirm your deck’s length, width, headboard and tie-down points before you order.</p>
              </details>`:""}

            <div>
              <strong style="font-family:var(--font-display);font-size:0.9rem;display:block;margin-bottom:8px">Features</strong>
              <ul class="highlights">${o.highlights.map(p=>`<li>${i(p)}</li>`).join("")}</ul>
            </div>

            <div class="actions" style="margin-top:auto">
              <button class="btn ${a?"added":""}" type="button" data-modal-quote="${i(s.sku)}">
                ${a?`${v(St,16)} In your cart`:`${v(Tt,16)} Add ${i(s.sku)} to cart`}
              </button>
              ${a?'<a class="btn dark" href="#cart" data-close-modal>Checkout</a>':""}
              <a class="btn ghost" href="#quote" data-go-quote="${i(s.sku)}">Request Quote Now</a>
              ${o.builderAction?`<button class="btn ghost small" type="button" data-try-3d="${i(s.sku)}">${v(tt,15)} Try in 3D Beta</button>`:""}
            </div>
          </div>
        </div>
      </div>
    </div>
  `,F.querySelector(".modal-backdrop").onclick=p=>{(p.target.classList.contains("modal-backdrop")||p.target.closest("[data-close-modal]"))&&xe()},F.querySelectorAll("[data-thumb]").forEach(p=>{p.onclick=()=>{const f=p.dataset.thumb,u=F.querySelector("#modal-main");u.src="media/"+f,u.classList.toggle("cover",f.startsWith("tray-")),F.querySelectorAll("[data-thumb]").forEach(y=>y.classList.toggle("active",y===p))}}),F.querySelectorAll("[data-modal-sku]").forEach(p=>{p.onclick=()=>{Fe(p.dataset.modalSku),k.querySelector("#product-grid")&&K()}}),F.querySelector("[data-modal-quote]").onclick=()=>{Et(s.sku),Fe(s.sku)},F.querySelector("[data-go-quote]").onclick=()=>{T.has(s.sku)||T.set(s.sku,1),W(),xe()};const b=F.querySelector("[data-try-3d]");b&&(b.onclick=()=>{xe(),Ba(o.builderAction,s.sku),location.hash="#builder"})}function Et(e){T.has(e)?T.delete(e):T.set(e,1),W(),k.querySelector("#product-grid")&&K()}function Ba(e,t){if(!e)return;if(e.vehicle){g.vehicle=e.vehicle;const a=B[g.vehicle][3]==="Trailer";g.cab=a?"Trailer":"Dual cab"}e.body&&(g.body=e.body),e.parts&&(g.parts={...e.parts});const o=Object.keys(D).find(a=>g.parts[a]&&D[a].options.some(n=>n.sku===t));g.skus=o?{[o]:t}:{},o&&/larger than the deck/.test(_(g,o,g.parts[o]))&&B[g.vehicle][3]==="Ute"&&(g.cab="Single cab");for(const[a,n]of Object.entries(g.parts))g.parts[a]&&_(g,a,n)&&pe(g,a);const s=k.querySelector("#builder-mount");s&&oe(s,null,!1)}function K(){const e=k.querySelector("#product-grid");if(!e)return;const t=Ta({category:V,subset:Re,size:De,colour:qe,query:te});k.querySelectorAll("[data-subset]").forEach(a=>a.classList.toggle("active",a.dataset.subset===Re)),k.querySelectorAll("[data-size]").forEach(a=>a.classList.toggle("active",a.dataset.size===De)),k.querySelectorAll("[data-colour]").forEach(a=>a.classList.toggle("active",a.dataset.colour===qe));const o=t.reduce((a,n)=>a+n.matchedVariants.length,0),s=k.querySelector("#catalog-count");if(s){const a=Ht(te),n=a.numbers.length?Aa(a.numbers[0],V==="all"?a.categories:[V]):[];s.textContent=[t.length?`${o} ${o===1?"option":"options"} across ${t.length} ${t.length===1?"product":"products"}.`:n.length?`No exact match. The closest lengths we list are ${n.map(r=>r+"mm").join(", ")}.`:"Nothing matches. Clear a filter, or try a size such as 1200mm.",Ma(a)].filter(Boolean).join(" ")}e.innerHTML=t.map(({product:a,matchedVariants:n})=>{const r=we.get(a.id),c=n.find(b=>b.sku===r)||n[0];we.set(a.id,c.sku);const h=T.has(c.sku),d=c.image.startsWith("tray-"),m=[...new Set(n.map(b=>b.sizeLabel))],w=[...new Map(n.map(b=>[b.colour,b.colourHex])).entries()];return`
      <article class="product-card">
        <div class="product-img-wrap ${d?"cover":""}" data-open-sku="${i(c.sku)}">
          <img src="media/${c.image}" alt="${i(a.name)} ${i(c.colour)}" loading="lazy">
          <span class="product-badge">${i(a.badge)}</span>
          <span class="product-sku">${i(c.sku)}</span>
        </div>
        <div class="product-body">
          <h3 class="product-title" data-open-sku="${i(c.sku)}">${i(a.name)}</h3>
          <div class="product-dim-row">
            <span class="dim-badge">${v(ta,13)} ${i(c.dimensions)}</span>
            <span class="weight-mini">Ships at ${c.shipKg}kg · ${c.cubicM3}m³</span>
          </div>
          <p class="product-summary">${i(a.summary)}</p>

          ${n.length>1?`
            <div class="variant-controls">
              ${m.length>1?`
                <div class="variant-row">
                  <span class="variant-row-label">Size</span>
                  ${m.map(b=>{const p=n.find(f=>f.sizeLabel===b&&f.colour===c.colour)||n.find(f=>f.sizeLabel===b);return`<button type="button" class="variant-chip ${c.sizeLabel===b?"active":""}" data-pick-product="${i(a.id)}" data-pick-sku="${i(p.sku)}">${i(b)}</button>`}).join("")}
                </div>`:""}
              ${w.length>1?`
                <div class="variant-row">
                  <span class="variant-row-label">Finish</span>
                  ${w.map(([b,p])=>{const f=n.find(u=>u.colour===b&&u.sizeLabel===c.sizeLabel)||n.find(u=>u.colour===b);return`<button type="button" class="variant-chip ${c.colour===b?"active":""}" data-pick-product="${i(a.id)}" data-pick-sku="${i(f.sku)}"><span class="swatch-dot" style="background:${p}"></span>${i(b)}</button>`}).join("")}
                </div>`:""}
            </div>`:""}

          <div class="product-foot">
            <div class="product-price">
              <strong>${i(c.price)}</strong>
              <small>Guide price · Excl. fitting</small>
            </div>
            <div class="product-btns">
              <button class="btn ghost small" type="button" data-open-sku="${i(c.sku)}">Specs</button>
              <button class="btn small ${h?"added":""}" type="button" data-add-sku="${i(c.sku)}">
                ${h?`${v(St,14)} In cart`:`${v(Tt,14)} Add to cart`}
              </button>
            </div>
          </div>
        </div>
      </article>
    `}).join(""),e.onclick=a=>{const n=a.target.closest("[data-pick-sku]");if(n){we.set(n.dataset.pickProduct,n.dataset.pickSku),K();return}const r=a.target.closest("[data-add-sku]");if(r){Et(r.dataset.addSku);return}const c=a.target.closest("[data-open-sku]");c&&Fe(c.dataset.openSku)}}function Ha(e="all"){const t=ye.find(r=>r.id===e);V=t?t.id:"all",Re="all",De="all",qe="all",X(t?t.id:"");const o=t?q.filter(r=>r.category===t.id):q,s=[...new Set(o.flatMap(r=>r.variants.map(Ot)))].sort((r,c)=>parseInt(r)-parseInt(c)),a=[...new Map(o.flatMap(r=>r.variants.map(c=>[c.colour,c.colourHex]))).entries()],n=o.reduce((r,c)=>r+c.variants.length,0);k.innerHTML=`
    <nav class="cat-nav-bar" aria-label="Product categories">
      <div class="wrap">
        <a class="cat-back" href="#top">${v(ce,15)} Home</a>
        <div class="cat-tabs">
          <a class="cat-tab ${V==="all"?"active":""}" href="#category/all">All Products (${q.length})</a>
          ${ye.map(r=>{const c=q.filter(h=>h.category===r.id).length;return`<a class="cat-tab ${V===r.id?"active":""}" href="#category/${r.id}">${i(r.short)} (${c})</a>`}).join("")}
        </div>
      </div>
    </nav>

    <section class="cat-hero">
      <div class="wrap">
        <div class="cat-hero-row">
          <div>
            <span class="eyebrow">${t?`Starting from ${i(t.startingFrom)}`:`${q.length} Ranges · ${n} Configurations`}</span>
            <h1>${t?i(t.name):"All G7 Products"}</h1>
            <p>${t?i(t.tagline):"Search by size, colour, SKU or your ute. Try “1200mm”, “black canopy” or “dual cab HiLux toolbox”."}</p>
          </div>
          <a class="btn" href="#quote/${V==="all"?"":V}">Request Free Quote ${v(L,16)}</a>
        </div>
      </div>
    </section>

    <section class="section-tight wrap">
      <div class="facet-panel">
        <div class="facet-top">
          <div class="filter-pills" role="tablist" aria-label="Filter by product type">
            ${t?`
              <button type="button" class="pill active" data-subset="all">All ${i(t.short)} (${n})</button>
              ${t.subsets.map(r=>{const c=o.filter(h=>h.subset===r.id).reduce((h,d)=>h+d.variants.length,0);return`<button type="button" class="pill" data-subset="${i(r.id)}">${i(r.label)} (${c})</button>`}).join("")}
            `:""}
          </div>
          <label class="search-box">
            ${v(At,18)}
            <input id="catalog-search" type="search" value="${i(te)}" placeholder="Search size (1200mm, 1.8m), colour, SKU or ute..." aria-label="Search by dimension, colour, SKU or vehicle">
          </label>
        </div>

        <div class="facet-row">
          <div class="facet-group">
            <span class="facet-label">Length</span>
            <button type="button" class="facet-pill active" data-size="all">All lengths</button>
            ${s.map(r=>`<button type="button" class="facet-pill" data-size="${i(r)}">${i(r)}</button>`).join("")}
          </div>
          ${a.length>1?`
            <div class="facet-group">
              <span class="facet-label">Colour</span>
              <button type="button" class="facet-pill active" data-colour="all">All finishes</button>
              ${a.map(([r,c])=>`<button type="button" class="facet-pill" data-colour="${i(r)}"><span class="swatch-dot" style="background:${c}"></span>${i(r)}</button>`).join("")}
            </div>`:""}
        </div>
      </div>

      <p class="notice" id="catalog-count" role="status" style="margin-bottom:18px"></p>
      <div class="product-grid" id="product-grid"></div>

      <div class="beta-banner" style="margin-top:34px">
        <span><strong>3D Fit-Out Planner (Beta):</strong> Want to rough out how this setup sits on your ute before we verify exact OEM / DuraTray measurements? Open the controlled beta preview on standby.</span>
        <a class="btn ghost small" href="#builder">${v(tt,15)} Launch 3D Beta ${v(L,14)}</a>
      </div>
    </section>
  `,K(),k.querySelectorAll("[data-subset]").forEach(r=>{r.onclick=()=>{Re=r.dataset.subset,K()}}),k.querySelectorAll("[data-size]").forEach(r=>{r.onclick=()=>{De=r.dataset.size,K()}}),k.querySelectorAll("[data-colour]").forEach(r=>{r.onclick=()=>{qe=r.dataset.colour,K()}}),k.querySelector("#catalog-search").oninput=r=>{te=r.target.value,K()}}function oe(e,t=null,o=!0){var h;o&&(e.innerHTML=`
      <div class="workspace">
        <div class="stack">
          <div class="viewport" id="viewport">
            <div class="viewlabel">3D Fit-Out Planner · Beta Demo</div>
            <div class="viewport-tools">
              <button type="button" data-reset>Front 3/4</button>
              <button type="button" data-rear>Rear 3/4</button>
              <button type="button" data-side>Side view</button>
              <button type="button" data-top>Top view</button>
              <button type="button" data-sides aria-pressed="false">Sides down</button>
              <button type="button" data-doors aria-pressed="false">Open doors</button>
            </div>
          </div>
          <div class="panel">
            <h3>Selected 3D Setup</h3>
            <div id="summary" class="notice"></div>
          </div>
        </div>
        <div class="stack">
          <section class="panel stack">
            <div>
              <h3>Vehicle &amp; rear body</h3>
              <div class="fields" id="vehicle-fields"></div>
            </div>
            <div>
              <h3>Fit-out components</h3>
              <div id="parts"></div>
            </div>
            <label class="check"><input type="checkbox" id="tow"> Hook up the tandem trailer</label>
            <a class="btn" href="#builder-quote-form" data-scroll-bquote>Send this 3D build for a free quote ${v(L,16)}</a>
            <p class="status notice" id="builder-status" role="status"></p>
          </section>
          <form class="panel stack" id="builder-quote-form">
            <h3>Quote this 3D build</h3>
            <div class="fields">
              <label class="full">Name<input name="name" autocomplete="name" required maxlength="100"></label>
              <label class="full">Email<input type="email" name="email" autocomplete="email" required maxlength="150"></label>
              <label>Postcode<input name="postcode" autocomplete="postal-code" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required></label>
              <label class="full">Job or fitment notes<textarea name="notes" maxlength="600" placeholder="Vehicle year, dealer/DuraTray deck specs, powdercoat colour or Brisbane fitting"></textarea></label>
            </div>
            <button class="btn">Submit 3D build quote</button>
            <p class="status" role="status"></p>
          </form>
        </div>
      </div>
    `,e.querySelector("[data-scroll-bquote]").onclick=d=>{d.preventDefault(),e.querySelector("#builder-quote-form").scrollIntoView({behavior:"smooth"}),e.querySelector("#builder-quote-form [name=name]").focus({preventScroll:!0})},e.querySelector("#builder-quote-form").onsubmit=async d=>{d.preventDefault();const m=d.target,w=m.querySelector(".status"),b=m.querySelector("button");b.disabled=!0;try{const{id:p}=await H("quotes","POST",{...Object.fromEntries(new FormData(m)),build:g});A(w,"Quote request saved. Reference "+p+"."),m.reset()}catch(p){A(w,p.message,!0)}finally{b.disabled=!1}},e.querySelector("#tow").onchange=d=>{g.tow=d.target.checked,wt(e)});const s=e.querySelector("#vehicle-fields"),a=e.querySelector("#parts"),n=B[g.vehicle][3];s.innerHTML=`
    <label class="full">Vehicle<select name="vehicle">${Object.keys(B).map(d=>U(d,g.vehicle)).join("")}</select></label>
    <label>Model year<select name="year">${Array.from({length:le-1988},(d,m)=>U(le+1-m,g.year)).join("")}</select></label>
    <label>Cab<select name="cab" ${n==="Trailer"?"disabled":""}>${(n==="Trailer"?["Trailer"]:["Dual cab","Extra cab","Single cab"]).map(d=>U(d,g.cab)).join("")}</select></label>
    <label class="full">Rear body<select name="body">${(n==="Ute"?Q:Q.slice(1)).map(d=>U(d,g.body)).join("")}</select></label>
  `,s.onchange=({target:d})=>{var w;const m=d.name;if(g[m]=m==="year"?Number(d.value):d.value,m==="vehicle"){const b=B[g.vehicle][3]==="Trailer";g.cab=b?"Trailer":g.cab==="Trailer"?"Dual cab":g.cab,B[g.vehicle][3]!=="Ute"&&g.body===Q[0]&&(g.body=Q[1])}for(const[b,p]of Object.entries(g.parts))g.parts[b]&&_(g,b,p)&&pe(g,b);oe(e,null,!1),(w=s.querySelector('[name="'+m+'"]'))==null||w.focus()},a.innerHTML=Object.entries(D).map(([d,m])=>{const w=g.parts[d],b=E(g,d),p=[...new Set(m.options.map(f=>f.title))];return`
      <div class="part">
        <div class="part-title">
          <img src="media/${b.image}" alt="">
          <strong>${i(m.name)}<small>${i(b.sku)} · ${i(b.dimensions)}</small></strong>
          ${w?`<button data-remove="${d}" type="button" aria-label="Remove ${i(m.name)}">Remove</button>`:""}
        </div>
        ${m.options.length>1?`<label>Model
          <select data-sku="${d}" aria-label="Model of ${i(m.name)}">
            ${p.map(f=>`<optgroup label="${i(f)}">${m.options.filter(u=>u.title===f).map(u=>`<option value="${i(u.sku)}" ${u.sku===b.sku?"selected":""}>${i(u.sku)} · ${i(u.dimensions)} · ${i(u.colour)} · ${i(u.price)}</option>`).join("")}</optgroup>`).join("")}
          </select>
        </label>`:""}
        <label>Mounting point
          <select data-part="${d}" aria-label="Placement for ${i(m.name)}">
            <option value="">Not selected</option>
            ${m.mounts.map(f=>{const u=_(g,d,f);return`<option value="${f}" ${w===f?"selected":""} ${u?"disabled":""}>${f}${u?" · "+u:""}</option>`}).join("")}
          </select>
        </label>
      </div>
    `}).join(""),a.onchange=({target:d})=>{if(d.dataset.sku){g.skus[d.dataset.sku]=d.value,Xe.focus=d.dataset.sku;const p=Object.entries(g.parts).filter(([f,u])=>g.parts[f]&&_(g,f,u)).map(([f,u])=>{const y=_(g,f,u);return pe(g,f),D[f].name+": "+y});oe(e,d.dataset.sku,!1),p.length&&A(e.querySelector("#builder-status"),"Removed. "+p.join(" "),!0);return}const m=d.dataset.part,w=d.value;if(!m)return;const b=w&&_(g,m,w);if(b)return A(e.querySelector("#builder-status"),b,!0);w?(g.parts[m]=w,Xe.focus=m):pe(g,m),oe(e,m,!1)},a.onclick=({target:d})=>{d.dataset.remove&&(pe(g,d.dataset.remove),oe(e,d.dataset.remove,!1))};const r=e.querySelector("#tow");r.disabled=B[g.vehicle][3]==="Trailer",r.checked=!!g.tow&&!r.disabled,e.querySelector("#summary").innerHTML=`
    <strong>${g.year} ${i(g.vehicle)} · ${i(g.cab)} · ${i(g.body)}</strong>
    <ul style="margin:8px 0 8px 18px;padding:0">
      ${Object.entries(g.parts).map(([d,m])=>`<li>${i(D[d].name)}: ${i(E(g,d).sku)} (${i(E(g,d).price)}) — ${i(m)}</li>`).join("")||"<li>No components mounted yet.</li>"}
    </ul>
    ${fa(g).map(d=>`<p style="margin:0 0 8px"><strong>${i(d)}</strong></p>`).join("")}
    ${Object.keys(g.parts).length?'<p style="margin:0 0 8px"><button class="btn small" type="button" data-build-cart>Add these items to cart</button> <a href="#cart" data-build-cart-link hidden>View cart</a></p>':""}
    <span>Controlled beta demo uses representative silhouettes (no proprietary CAD fabrication drawings exposed). G7 confirms exact OEM / DuraTray specifications before quoting or fitting.</span>
  `;const c=e.querySelector("[data-build-cart]");c&&(c.onclick=()=>{for(const d of Object.keys(g.parts)){const{sku:m}=E(g,d);T.has(m)||T.set(m,1)}W(),c.textContent="Added to cart",e.querySelector("[data-build-cart-link]").hidden=!1}),t&&D[t]&&((h=a.querySelector('[data-part="'+t+'"]'))==null||h.focus({preventScroll:!0})),wt(e)}async function wt(e){const t=++Ve,o=e.querySelector("#viewport");gt||(gt=Yt(()=>import("./viewer-CXi8v8H_.js"),[],import.meta.url));try{const{viewer:s}=await gt;if(t!==Ve||!(o!=null&&o.isConnected))return;J&&(J(),J=null);const a=o.cloneNode(!1);a.innerHTML=`
      <div class="viewlabel">3D Fit-Out Planner · Beta Demo</div>
      <div class="viewport-tools">
        <button type="button" data-reset>Front 3/4</button>
        <button type="button" data-rear>Rear 3/4</button>
        <button type="button" data-side>Side view</button>
        <button type="button" data-top>Top view</button>
              <button type="button" data-sides aria-pressed="false">Sides down</button>
              <button type="button" data-doors aria-pressed="false">Open doors</button>
      </div>`,o.replaceWith(a),J=s(a,g,Xe)}catch{o!=null&&o.isConnected&&o.insertAdjacentText("afterbegin","3D preview unavailable in this browser. Quote requests remain active.")}}function Oa(e){X("builder"),k.innerHTML=`
    <section class="cat-hero">
      <div class="wrap">
        <a class="cat-back" href="#top" style="margin-bottom:14px">${v(ce,15)} Back to storefront</a>
        <div class="cat-hero-row">
          <div>
            <span class="eyebrow">Interactive Demo · Beta</span>
            <h1>3D Fit-Out Planner <span class="beta-pill" style="font-size:0.78rem;padding:4px 10px">Beta</span></h1>
            <p>Rough out how trays, canopies, toolboxes, ladder racks and drawers sit on your vehicle before G7 verifies exact workshop and OEM / DuraTray deck specifications.</p>
          </div>
          <a class="btn ghost" href="#quote">Skip 3D &amp; use quick quote</a>
        </div>
      </div>
    </section>
    <section class="section-tight wrap">
      <div class="beta-banner">
        <span><strong>Design protection note:</strong> This beta viewer displays representative procedural geometry only—no proprietary CAD meshes, fold allowances or fabrication drawings are exposed to visitors.</span>
      </div>
      <div id="builder-mount"></div>
    </section>
  `,oe(k.querySelector("#builder-mount"),e,!0)}function za(){X(""),k.innerHTML=`
    <section class="hero" id="top" aria-label="Featured G7 builds" aria-roledescription="carousel">
      <img class="hero-photo" fetchpriority="high" alt="">
      <div class="wrap">
        <div class="hero-copy">
          <div class="eyebrow"></div>
          <h1></h1>
          <p></p>
          <div class="actions">
            <a class="btn" href="#categories">Explore Product Range ${v(L,17)}</a>
            <a class="btn ghost-light" href="#quote">Request Free Quote</a>
          </div>
        </div>
        <div class="hero-controls">
          <button type="button" data-prev aria-label="Previous slide">${v(ce,17)}</button>
          ${Se.map((o,s)=>`<button type="button" class="slide-dot" aria-label="Slide ${s+1}: ${i(o.eyebrow)}"></button>`).join("")}
          <button type="button" data-next aria-label="Next slide">${v(L,17)}</button>
          <button type="button" data-pause></button>
        </div>
        <div class="hero-stat">
          <span class="hero-chip">${v(lt,15)} 2.5mm Marine-Grade Canopies</span>
          <span class="hero-chip">${v(it,15)} Geebung QLD Showroom</span>
        </div>
      </div>
    </section>

    <section class="trust-strip" aria-label="G7 quality guarantees">
      <div class="wrap">
        <div class="trust-grid">
          <div class="trust-item">
            <div class="trust-icon">${v(ea,20)}</div>
            <div><strong>Direct Factory Quality</strong><span>Vetted direct-import manufacturing with strict bend, weld and finish checks.</span></div>
          </div>
          <div class="trust-item">
            <div class="trust-icon">${v(lt,20)}</div>
            <div><strong>Weather-Sealed Security</strong><span>Stainless whale-tail compression locks &amp; automotive pinch-weld rubber seals.</span></div>
          </div>
          <div class="trust-item">
            <div class="trust-icon">${v(la,20)}</div>
            <div><strong>Strict Dealer Fitment</strong><span>OEM &amp; DuraTray deck specs verified before canopies or toolboxes leave our floor.</span></div>
          </div>
          <div class="trust-item">
            <div class="trust-icon">${v(nt,20)}</div>
            <div><strong>Upfront Freight &amp; Weights</strong><span>Packed weight, cubic volume and likely freight weight shown before you order.</span></div>
          </div>
        </div>
      </div>
    </section>

    <section class="section wrap" id="categories">
      <div class="section-head">
        <div>
          <span class="eyebrow">Shop By Category</span>
          <h2>Engineered for work &amp; touring.</h2>
          <p>Open a dedicated category page to compare subsets, grouped sizes, powdercoat finishes, weights and cubic freight estimates.</p>
        </div>
        <a class="btn ghost" href="#category/all">Browse all ${q.length} ranges ${v(L,16)}</a>
      </div>

      <form class="home-search-bar" id="home-search-form" role="search">
        <label class="search-box">
          ${v(At,18)}
          <input id="home-search-input" type="search" placeholder="Search by size (e.g. 1200mm, 1.8m), colour, HiLux or SKU..." aria-label="Search products by size, colour, vehicle or SKU">
        </label>
        <button class="btn small" type="submit">Find options ${v(L,15)}</button>
        <div class="home-search-hint">
          <span>Try:</span>
          <button type="button" class="home-search-chip" data-quick-search="1200mm">1200mm</button>
          <button type="button" class="home-search-chip" data-quick-search="1800">1800mm</button>
          <button type="button" class="home-search-chip" data-quick-search="Black canopy">Black canopy</button>
          <button type="button" class="home-search-chip" data-quick-search="Dual cab HiLux toolbox">Dual cab HiLux toolbox</button>
        </div>
      </form>

      <div class="cat-grid">
        ${ye.map(o=>`
          <a class="cat-card" href="#category/${o.id}">
            <div class="cat-media">
              <img src="media/${o.image}" alt="${i(o.name)}" loading="lazy">
              <span class="cat-price">From ${i(o.startingFrom)}</span>
            </div>
            <div class="cat-body">
              <h3>${i(o.name)} ${v(L,18)}</h3>
              <p>${i(o.tagline)}</p>
            </div>
          </a>
        `).join("")}
      </div>
    </section>

    <section class="section section-dark" id="trust">
      <div class="wrap">
        <div class="section-head">
          <div>
            <span class="eyebrow" style="color:#ff6073">Why Trades &amp; Fleets Choose G7</span>
            <h2>Flagship build standards without the flagship markup.</h2>
            <p>Every tray, canopy and drawer is specified directly with our manufacturing partner and checked before dispatch from Geebung.</p>
          </div>
        </div>

        <div class="rig-strip" aria-label="Compatible vehicles">
          ${ua.map(o=>`<span class="rig-chip">${i(o)}</span>`).join("")}
        </div>

        <div class="reviews-grid">
          ${ma.map(o=>`
            <article class="review-card">
              <div class="stars" aria-label="5 out of 5 stars">${Array.from({length:5},()=>v(ia,15)).join("")}</div>
              <blockquote>“${i(o.quote)}”</blockquote>
              <div class="review-author">
                <strong>${i(o.author)}</strong>
                <span>${i(de(o.sku).product.name)} (${i(o.sku)}) · ${i(o.date)}</span>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    </section>

    <section class="section wrap" id="showroom">
      <div class="showroom-grid">
        <div class="showroom-card">
          <div>
            <span class="eyebrow">Brisbane Showroom &amp; Dispatch</span>
            <h2 style="font-size:clamp(1.75rem,2.8vw,2.4rem);margin-top:10px">Inspect the build quality in Geebung.</h2>
            <p class="muted" style="margin-top:10px">Bring your ute down to compare tray lengths, check weld quality, test the drawer slides and get a tailored fit-out quote on the spot.</p>
          </div>
          <div class="showroom-meta">
            <div class="showroom-box">
              <strong>${v(it,16)} Address</strong>
              <p>15 Basalt Street<br>Geebung QLD 4034</p>
            </div>
            <div class="showroom-box">
              <strong>${v(Zt,16)} Opening Hours</strong>
              <p>Mon–Fri: 7:30am – 4:30pm<br>Sat: 8:30am – 12:30pm</p>
            </div>
            <div class="showroom-box">
              <strong>${v(nt,16)} Interstate Freight</strong>
              <p>Depot &amp; commercial delivery to Sydney, Melbourne, Adelaide, Perth &amp; regional QLD.</p>
            </div>
            <div class="showroom-box">
              <strong>${v(sa,16)} Trade &amp; Fleet Quotes</strong>
              <p><a href="tel:0422410678">0422 410 678</a><br>Trays, canopies and complete fit-outs.</p>
            </div>
          </div>
          <div class="actions">
            <a class="btn" href="#quote">Request a Free Quote ${v(L,16)}</a>
            <button class="btn ghost" type="button" data-open-chat>Ask Live Chat / Voice Note</button>
          </div>
        </div>
        <div class="showroom-photo">
          <img src="media/tray-1.jpg" alt="G7 aluminium ute tray hardware and build detail" loading="lazy">
          <div class="showroom-caption">
            <strong>Built to inspect up close.</strong> Heavy-duty aluminium extrusions, stainless latches and clean ripple-black powdercoat stocked in Geebung.
          </div>
        </div>
      </div>
    </section>

    <section class="section-tight wrap" id="builder-beta">
      <div class="beta-cta-card">
        <div>
          <span class="eyebrow">Interactive Demo · On Standby</span>
          <h2>3D Fit-Out Planner <span class="beta-pill" style="font-size:0.72rem;padding:3px 9px">Beta</span></h2>
          <p>Want to test-fit rough tray, canopy, toolbox and drawer layouts on your ute? Launch our controlled beta preview—uses representative geometry so proprietary G7 fabrication designs stay protected.</p>
        </div>
        <div class="actions" style="flex:none">
          <a class="btn" href="#builder">${v(tt,16)} Launch 3D Beta ${v(L,16)}</a>
          <a class="btn ghost" href="#quote">Skip to Free Quote</a>
        </div>
      </div>
    </section>
  `,Pa();const e=k.querySelector("#home-search-form"),t=k.querySelector("#home-search-input");e.onsubmit=o=>{o.preventDefault(),te=t.value.trim(),location.hash="#category/all"},k.querySelectorAll("[data-quick-search]").forEach(o=>{o.onclick=()=>{te=o.dataset.quickSearch,location.hash="#category/all"}}),k.querySelector("[data-open-chat]").onclick=()=>Oe(!0)}function Ut(e){X("");const t=[...T.keys()].map(r=>de(r)).filter(Boolean);k.innerHTML=`
    <section class="wrap section quick">
      <div class="stack" style="gap:10px;margin-bottom:24px">
        <a href="#category/all" class="notice" style="display:inline-flex;align-items:center;gap:6px;font-weight:600">${v(ce,15)} Back to product range</a>
        <span class="eyebrow">Free Fit-Out Quote</span>
        <h1 style="font-size:clamp(2rem,4vw,3rem)">Tell us what you drive &amp; what you need.</h1>
        <p class="muted">Our Geebung team confirms exact dimensions, OEM / DuraTray deck compatibility, stock availability, gross/cubic freight and final pricing before any order.</p>
      </div>

      <form class="panel stack" id="quick-quote-form">
        ${t.length?`
          <div>
            <strong style="font-family:var(--font-display);font-size:0.9rem;display:block;margin-bottom:8px">Selected Products (${t.length})</strong>
            <div class="selected-bag">
              ${t.map(({product:r,variant:c})=>`
                <span class="bag-chip">${i(c.sku)} · ${i(r.name)} (${i(c.sizeLabel)}, ${i(c.colour)})
                  <button type="button" data-remove-bag="${i(c.sku)}" aria-label="Remove ${i(c.sku)}">${v(He,14)}</button>
                </span>
              `).join("")}
            </div>
          </div>
        `:""}

        <div class="fields">
          <label>Vehicle<select name="vehicle">${Object.keys(B).map(r=>U(r,g.vehicle)).join("")}</select></label>
          <label>Model year<select name="year">${Array.from({length:le-1988},(r,c)=>U(le+1-c,g.year)).join("")}</select></label>
          <label>Cab<select name="cab"></select></label>
          <label>Current rear body<select name="body"></select></label>
        </div>

        <fieldset>
          <legend>Product categories required</legend>
          ${ye.map(r=>{const c=e===r.id||e===r.builderPart||t.some(({product:h})=>h.category===r.id);return`<label class="check"><input type="checkbox" name="range" value="${i(r.name)}" ${c?"checked":""}> ${i(r.name)}</label>`}).join("")}
        </fieldset>

        <label>Fit-out notes, SKUs or custom requests
          <textarea name="notes" maxlength="520" placeholder="Include tray length preference, dealer/DuraTray stock tray details, powdercoat colour or postcode for cubic freight quote">${[Qe?`Promo code: ${Qe}`:"",t.length?"Interested in: "+t.map(({product:r,variant:c})=>`${c.sku} (${r.name}, ${c.dimensions}, ${c.colour})`).join(", "):""].filter(Boolean).join(" · ")}</textarea>
        </label>

        <div class="fields">
          <label class="full">Your name<input name="name" required autocomplete="name" maxlength="100"></label>
          <label>Email<input name="email" required type="email" autocomplete="email" maxlength="150"></label>
          <label>Postcode<input name="postcode" required pattern="[0-9]{4}" maxlength="4" inputmode="numeric" autocomplete="postal-code"></label>
        </div>

        <div class="actions">
          <button class="btn">Request Free Quote ${v(L,16)}</button>
          <a class="btn ghost" href="#builder">Or plan in 3D Beta</a>
        </div>
        <p class="status" role="status"></p>
      </form>
    </section>
  `;const o=k.querySelector("#quick-quote-form"),s=o.elements,a=o.querySelector("[role=status]");o.querySelectorAll("[data-remove-bag]").forEach(r=>{r.onclick=()=>{T.delete(r.dataset.removeBag),W(),Ut(e)}});function n(){const r=B[s.vehicle.value][3],c=r==="Trailer"?["Trailer"]:["Dual cab","Extra cab","Single cab"];s.cab.innerHTML=c.map(h=>U(h,s.cab.value||g.cab)).join(""),s.body.innerHTML=(r==="Ute"?Q:Q.slice(1)).map(h=>U(h,s.body.value||g.body)).join("")}s.vehicle.onchange=n,n(),o.onsubmit=async r=>{r.preventDefault();const c=new FormData(o),h=c.getAll("range"),{name:d,email:m,postcode:w,vehicle:b,year:p,cab:f,body:u,notes:y}=Object.fromEntries(c);if(!h.length&&!y.trim()){A(a,"Select a product category or describe the products you need.",!0);return}const x=o.querySelector('button[type="submit"], .btn');x.disabled=!0;try{const C=await H("quotes","POST",{name:d,email:m,postcode:w,build:{vehicle:b,year:Number(p),cab:f,body:u,parts:{}},notes:["Storefront quote",h.join(", "),y.trim()].filter(Boolean).join(" · ")});T.clear(),W(),o.innerHTML=`
        <div class="stack">
          <span class="eyebrow">Quote Submitted</span>
          <h3 tabindex="-1">Reference ${i(C.id)}</h3>
          <p>Thanks ${i(d)}—our Geebung team has received your enquiry for a <strong>${i(p)} ${i(b)} (${i(u)})</strong> and will reply to ${i(m)} with confirmed fitment, weight/cubic freight and pricing.</p>
          <div class="actions"><a class="btn" href="#category/all">Back to Product Range</a><a class="btn ghost" href="#operations">View in Operations Console</a></div>
        </div>`,o.querySelector("h3").focus()}catch(C){A(a,C.message,!0),x.disabled=!1}}}function Ye(){X("");const e=Ra([...T].map(([a,n])=>({sku:a,qty:n})));if(!e){k.innerHTML=`
      <section class="wrap section quick"><div class="panel stack">
        <span class="eyebrow">Your cart</span>
        <h1 style="font-size:clamp(1.8rem,3.4vw,2.6rem)">Your cart is empty.</h1>
        <p class="muted">Add a tray, canopy or toolbox from the range, or build a fit-out in the 3D planner and add it in one go.</p>
        <div class="actions"><a class="btn" href="#category/all">Browse the range</a><a class="btn ghost" href="#builder">Open 3D planner</a></div>
      </div></section>`;return}k.innerHTML=`
    <section class="wrap section">
      <div class="stack" style="gap:10px;margin-bottom:24px">
        <a href="#category/all" class="notice" style="display:inline-flex;align-items:center;gap:6px;font-weight:600">${v(ce,15)} Keep shopping</a>
        <span class="eyebrow">Your cart</span>
        <h1 style="font-size:clamp(1.8rem,3.4vw,2.6rem)">Check your order.</h1>
      </div>
      <div class="cart-layout">
        <div class="panel stack">
          ${e.lines.map(a=>`
            <div class="cart-line">
              <img src="media/${i(a.image)}" alt="">
              <div><strong>${i(a.name)}</strong><small>${i(a.sku)} · ${i(a.size)} · ${i(a.colour)} · ${N(a.unit)} each</small></div>
              <label>Qty<input type="number" min="1" max="20" value="${a.qty}" data-qty="${i(a.sku)}"></label>
              <strong>${N(a.total)}</strong>
              <button type="button" class="cart-remove" data-remove-bag="${i(a.sku)}" aria-label="Remove ${i(a.sku)}">${v(Ie,16)}</button>
            </div>`).join("")}
          <dl class="cart-totals">
            <div><dt>Subtotal</dt><dd>${N(e.subtotal)}</dd></div>
            <div><dt>Freight</dt><dd>Free pick-up, or priced at payment</dd></div>
          </dl>
          <p class="notice">Freight is charged on about ${e.chargeKg} kg (the higher of packed and cubic weight). Fitting is quoted separately.</p>
        </div>
        <form class="panel stack" id="checkout-form">
          <h2 style="font-size:1.3rem">Checkout</h2>
          <div class="fields">
            <label class="full">Your name<input name="name" required autocomplete="name" maxlength="100"></label>
            <label>Email<input name="email" required type="email" autocomplete="email" maxlength="150"></label>
            <label>Phone<input name="phone" required type="tel" autocomplete="tel" pattern="[0-9 +\\(\\)]{8,20}" maxlength="20"></label>
          </div>
          <fieldset>
            <legend>How would you like it?</legend>
            <label class="check"><input type="radio" name="delivery" value="Pick up" checked> Pick up from the Geebung showroom</label>
            <label class="check"><input type="radio" name="delivery" value="Deliver"> Deliver to my address</label>
          </fieldset>
          <div class="fields">
            <label class="full" data-address hidden>Delivery address<input name="address" autocomplete="street-address" maxlength="200"></label>
            <label>Postcode<input name="postcode" required pattern="[0-9]{4}" maxlength="4" inputmode="numeric" autocomplete="postal-code"></label>
          </div>
          <label>Notes for the team (optional)<textarea name="notes" maxlength="520" placeholder="Vehicle, fitting, or delivery instructions"></textarea></label>
          <button class="btn">Place order · ${N(e.subtotal)} ${v(L,16)}</button>
          <p class="notice">Your order is saved with the G7 team first. You then pay on G7’s secure checkout by card or PayPal.</p>
          <p class="status" role="status"></p>
        </form>
      </div>
    </section>`,k.querySelectorAll("[data-qty]").forEach(a=>{a.onchange=()=>{T.set(a.dataset.qty,Math.max(1,Math.min(20,Math.round(Number(a.value))||1))),W(),Ye()}}),k.querySelectorAll("[data-remove-bag]").forEach(a=>{a.onclick=()=>{T.delete(a.dataset.removeBag),W(),Ye()}});const t=k.querySelector("#checkout-form"),o=t.querySelector("[role=status]"),s=t.querySelector("[data-address]");t.onchange=()=>{const a=t.elements.delivery.value==="Deliver";s.hidden=!a,t.elements.address.required=a},t.onsubmit=async a=>{a.preventDefault();const n=t.querySelector("button.btn");n.disabled=!0;try{const r=Object.fromEntries(new FormData(t)),c=await H("orders","POST",{...r,items:e.lines.map(({sku:h,qty:d})=>({sku:h,qty:d}))});T.clear(),W(),k.querySelector(".cart-layout").innerHTML=`
        <div class="panel stack" style="grid-column:1/-1">
          <span class="eyebrow">Order saved</span>
          <h2 tabindex="-1">Reference ${i(c.id)}</h2>
          <p>Thanks ${i(r.name)}. Your order for <strong>${N(c.subtotal)}</strong> is with the Geebung team, and a copy of the details goes to ${i(r.email)} once payment is through.</p>
          <div class="actions"><a class="btn" href="${i(c.payUrl)}">Pay securely now ${v(L,16)}</a><a class="btn ghost" href="#category/all">Back to the range</a></div>
          <p class="notice">Your items are waiting in G7’s secure checkout. Rather pay by phone or bank transfer? Call the showroom and quote ${i(c.id)}.</p>
        </div>`,k.querySelector(".cart-layout h2").focus()}catch(r){A(o,r.message,!0),n.disabled=!1}}}const _e=e=>{const t=Math.max(0,Math.round(Number(e)||0));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},ja=e=>typeof e=="string"&&/^data:audio\/(webm|ogg|mp4|mpeg|wav|x-m4a)(;codecs=[a-zA-Z0-9.,_-]+)?;base64,[A-Za-z0-9+/=]+$/.test(e)?e:"",Ea=e=>e.replace(/\b[A-Z0-9]+(?:-[A-Z0-9]+)+\b/g,t=>de(t)?`<button type="button" class="chat-sku" data-chat-sku="${t}">${t}</button>`:t),ve=e=>{var o;const t=e.slice(e.findLastIndex(s=>s.role==="G7 team")+1);return t.some(s=>s.needsTeam)||((o=t.at(-1))==null?void 0:o.role)==="Customer"},Gt=e=>e.length?e.map(t=>{const o=ja(t.audio);return`
          <div class="chat-msg ${t.role!=="Customer"?"team":""}">
            <div class="chat-msg-head">
              <b>${i(t.role)}</b>
              ${o?`<span>Voice note · ${_e(t.duration||1)}</span>`:""}
            </div>
            ${o?`<audio class="chat-audio" controls preload="metadata" src="${o}"></audio>`:""}
            ${t.text?`<p>${Ea(i(t.text))}</p>`:""}
          </div>`}).join(""):'<p class="notice">No messages yet.</p>';async function Ce(){X("");const e=$e;k.innerHTML=`
    <div class="wrap section">
      <div class="stack" style="gap:8px;margin-bottom:24px">
        <a href="#top" class="notice" style="display:inline-flex;align-items:center;gap:6px;font-weight:600">${v(ce,15)} Back to G7 Storefront</a>
        <span class="eyebrow">G7 Back-Office</span>
        <h1 style="font-size:clamp(1.9rem,3.4vw,2.7rem)">Gerard’s Workshop &amp; Supplier Console</h1>
      </div>
      <div id="ops-content" class="stack">Loading operations…</div>
    </div>`;const t=k.querySelector("#ops-content");let o;try{o=await H("ops")}catch(s){if(e!==$e)return;t.innerHTML=`<form class="panel stack"><p>${i(s.message)}</p><label>Operations access key<input name="key" type="password" required></label><button class="btn">Open console</button></form>`,t.querySelector("form").onsubmit=a=>{a.preventDefault(),Ke=new FormData(a.target).get("key"),sessionStorage.setItem("g7-key",Ke),Ce()};return}e===$e&&(t.innerHTML=`
    <div class="ops-grid">
      ${[["New quotes",o.quotes.filter(s=>s.status===bt[0]).length],["Awaiting payment",o.quotes.filter(s=>s.status==="Awaiting payment").length],["Orders to fulfil",o.quotes.filter(s=>["Order confirmed","Packing"].includes(s.status)).length],["Dispatched",o.quotes.filter(s=>s.status==="Dispatched").length]].map(([s,a])=>`<div class="panel metric"><span>${s}</span><strong>${a}</strong></div>`).join("")}
    </div>
    <div class="actions">
      <a class="btn ghost small" href="#ops-orders" data-jump>Orders &amp; shipments</a>
      <a class="btn ghost small" href="#ops-customers" data-jump>Customers</a>
      <a class="btn ghost small" href="#ops-stock" data-jump>Stock movements</a>
      <a class="btn ghost small" href="#ops-chat" data-jump>Live chat inbox</a>
      <a class="btn ghost small" href="#supplier" data-jump>Supplier emails (EN ↔ 中文)</a>
      <button class="btn dark small" type="button" data-refresh>Refresh console</button>
    </div>
    <section id="supplier" class="panel stack"></section>
    <section id="ops-orders" class="panel">
      <h3>Quotes, orders &amp; shipments</h3>
      ${o.quotes.map(s=>`
        <details class="ops-record">
          <summary><strong>${i(s.id)}</strong> · ${i(s.name)} · ${i(s.status)} · ${i(s.items?"Online order "+N(s.subtotal):s.build.vehicle)}</summary>
          ${s.items?`
          <p class="notice" style="margin:8px 0">${i(s.email)} · ${i(s.phone)} · ${i(s.delivery==="Deliver"?"Deliver to "+s.address:"Pick up")} · Postcode ${i(s.postcode)} · Freight on ${i(s.chargeKg)} kg</p>
          <p style="margin:6px 0">${s.items.map(a=>i(`${a.qty} × ${a.sku} ${a.name} (${N(a.total)})`)).join(" · ")}</p>`:`
          <p class="notice" style="margin:8px 0">${i(s.email)} · Postcode ${i(s.postcode)} · ${i(s.build.year)} ${i(s.build.vehicle)} · ${i(s.build.cab||"")} · ${i(s.build.body)}</p>
          <p style="margin:6px 0">${Object.entries(s.build.parts||{}).map(([a,n])=>{var r;return i((((r=D[a])==null?void 0:r.name)||a)+(D[a]?" "+E(s.build,a).sku:"")+" / "+n)}).join(" · ")||"No 3D parts attached"}</p>`}
          <p style="margin:6px 0 12px">${i(s.notes)}</p>
          <form class="stack" data-order="${i(s.id)}">
            <div class="fields">
              <label>Status<select name="status">${bt.map(a=>U(a,s.status)).join("")}</select></label>
              <label>Carrier<input name="carrier" value="${i(s.carrier)}"></label>
              <label class="full">Tracking reference<input name="tracking" value="${i(s.tracking)}"></label>
            </div>
            <div class="actions"><button class="btn small">Save order</button><span class="status" role="status"></span></div>
          </form>
        </details>`).join("")}
    </section>
    <section id="ops-customers" class="panel stack">
      <h3>Customers</h3>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Quotes</th><th>Orders</th><th>Order value</th><th>Last contact</th></tr></thead>
          <tbody>${Object.values(o.quotes.reduce((s,a)=>{var r;const n=s[r=a.email.toLowerCase()]??(s[r]={name:a.name,email:a.email,phone:"",quotes:0,orders:0,value:0,last:""});return a.items?(n.orders++,n.value+=a.subtotal):n.quotes++,n.phone||(n.phone=a.phone||""),a.date>n.last&&(n.last=a.date),s},{})).sort((s,a)=>a.last.localeCompare(s.last)).map(s=>`<tr><td>${i(s.name)}</td><td>${i(s.email)}</td><td>${i(s.phone)}</td><td>${s.quotes}</td><td>${s.orders}</td><td>${N(s.value)}</td><td>${i(s.last.slice(0,10))}</td></tr>`).join("")}</tbody>
        </table>
      </div>
    </section>
    <section id="ops-stock" class="panel stack">
      <h3>Inventory &amp; incoming/outgoing stock</h3>
      <div class="table-scroll">
        <table>
          <thead><tr><th>SKU</th><th>On hand</th></tr></thead>
          <tbody>${Object.entries(o.inventory).map(([s,a])=>`<tr><td>${i(s)}</td><td>${a}</td></tr>`).join("")}</tbody>
        </table>
      </div>
      <form class="stack" data-stock>
        <div class="fields">
          <label>SKU<select name="sku">${Object.keys(o.inventory).map(s=>U(s)).join("")}</select></label>
          <label>Direction<select name="direction"><option value="1">Stock in</option><option value="-1">Stock out</option></select></label>
          <label>Quantity<input name="quantity" type="number" min="1" max="10000" required></label>
          <label>Movement reference<input name="reference" maxlength="120" required></label>
        </div>
        <div class="actions"><button class="btn small">Record movement</button><span class="status" role="status"></span></div>
      </form>
      <details><summary>Movement history (${o.movements.length})</summary>${o.movements.map(s=>`<p class="notice">${i(s.date.slice(0,10))} · ${i(s.sku)} · ${s.delta>0?"+":""}${s.delta} · ${i(s.reference)}</p>`).join("")}</details>
    </section>
    <section id="ops-chat" class="panel">
      <h3>Live chat inbox</h3>
      ${Object.entries(o.chats).filter(([,s])=>s.length).sort((s,a)=>ve(a[1])-ve(s[1])).map(([s,a])=>`
        <details class="ops-record" ${ve(a)?"open":""}>
          <summary>${ve(a)?'<strong style="color:var(--red)">Needs your answer</strong> · ':""}Conversation ${i(s.slice(0,8))} · ${a.length} messages</summary>
          <div class="messages" style="margin:10px 0">${Gt(a)}</div>
          <form class="stack" data-reply="${i(s)}">
            <label>Reply<input name="text" maxlength="600" required></label>
            <div class="actions"><button class="btn small">Send reply</button><span class="status" role="status"></span></div>
          </form>
        </details>`).join("")||'<p class="notice">New customer messages appear here after refreshing the console.</p>'}
    </section>
  `,La(t.querySelector("#supplier"),H,o.templates,o.translationEnabled),t.onclick=s=>{var n;const a=s.target.closest("[data-jump]");a&&(s.preventDefault(),(n=t.querySelector(a.getAttribute("href")))==null||n.scrollIntoView({behavior:"smooth"})),s.target.matches("[data-refresh]")&&Ce()},t.onsubmit=async s=>{s.preventDefault();const a=s.target,n=Object.fromEntries(new FormData(a)),r=a.querySelector("button"),c=a.querySelector(".status");r.disabled=!0;try{a.dataset.order?await H("ops/orders/"+a.dataset.order,"PATCH",n):a.dataset.reply?await H("ops/chat/"+a.dataset.reply,"POST",n):await H("ops/stock","POST",{...n,delta:Number(n.quantity)*Number(n.direction)}),await Ce();const h=k.querySelector(a.dataset.order?"#ops-orders":a.dataset.reply?"#ops-chat":"#ops-stock"),d=h==null?void 0:h.querySelector(a.dataset.order?'[data-order="'+a.dataset.order+'"]':a.dataset.reply?'[data-reply="'+a.dataset.reply+'"]':"[data-stock]");if(d){const m=d.closest("details");m&&(m.open=!0),A(d.querySelector(".status"),"Saved.")}}catch(h){A(c,h.message,!0)}finally{r.disabled=!1}})}const ae=document.querySelector("#chat"),ge=document.querySelector(".chat-toggle"),he=ae.querySelector(".messages"),R=ae.querySelector("#chat-form"),j=R.querySelector('[name="text"]'),G=R.querySelector(".status"),Pe=R.querySelector("#chat-send"),re=R.querySelector("#voice-record"),It=R.querySelector("#voice-recording"),kt=R.querySelector("#voice-timer"),Ua=R.querySelector("#voice-stop"),Ga=R.querySelector("#voice-cancel"),Wt=R.querySelector("#voice-preview"),Ia=R.querySelector("#voice-preview-label"),Je=R.querySelector("#voice-audio-el"),Wa=R.querySelector("#voice-discard");let Te="",$=null,ie=null,P=null,Ue=[],Ge=0,Ze=null,Be=!1,ee=null;function ot(){ee=null,Je.removeAttribute("src"),Je.load(),Wt.hidden=!0,Pe.innerHTML=`${v(at,16)} Send message`}function Nt(){if(clearInterval(Ze),Ze=null,P){try{P.stop()}catch{}P=null}ie&&(ie.getTracks().forEach(e=>e.stop()),ie=null),$=null,It.hidden=!0,re.classList.remove("recording"),re.disabled=!1,re.innerHTML=`${v(Ct,17)} Voice note`}async function Na(){var s;if($&&$.state==="recording"){$.stop();return}if(!((s=navigator.mediaDevices)!=null&&s.getUserMedia)||typeof MediaRecorder>"u"){A(G,"Voice notes need a modern browser with microphone access (HTTPS or localhost).",!0);return}ot(),A(G,"");try{ie=await navigator.mediaDevices.getUserMedia({audio:!0})}catch{A(G,"Microphone access was blocked. Allow microphone permission to record a voice note.",!0);return}const t=["audio/webm;codecs=opus","audio/webm","audio/mp4","audio/ogg;codecs=opus"].find(a=>MediaRecorder.isTypeSupported(a))||"";Ue=[],Be=!1,Ge=Date.now(),$=t?new MediaRecorder(ie,{mimeType:t,audioBitsPerSecond:32e3}):new MediaRecorder(ie),$.ondataavailable=a=>{a.data&&a.data.size>0&&Ue.push(a.data)},$.onstop=()=>{const a=Math.max(1,Math.min(60,Math.round((Date.now()-Ge)/1e3))),n=($==null?void 0:$.mimeType)||t||"audio/webm",r=Ue.slice();if(Nt(),Be||!r.length)return;const c=new Blob(r,{type:n}),h=new FileReader;h.onloadend=()=>{ee={dataUrl:h.result,duration:a},Je.src=ee.dataUrl,Ia.textContent=`Voice note ready (${_e(a)})`,Wt.hidden=!1,Pe.innerHTML=`${v(at,16)} Send voice note`,A(G,"Listen back or tap Send voice note.")},h.readAsDataURL(c)};const o=window.SpeechRecognition||window.webkitSpeechRecognition;if(o)try{const a=j.value.trim();P=new o,P.lang="en-AU",P.continuous=!0,P.interimResults=!0,P.onresult=n=>{let r="";for(let h=0;h<n.results.length;h++)r+=n.results[h][0].transcript;const c=[a,r.trim()].filter(Boolean).join(" ").slice(0,600);c&&(j.value=c)},P.onerror=()=>{},P.start()}catch{P=null}$.start(250),It.hidden=!1,re.classList.add("recording"),re.innerHTML=`${v(Mt,15)} Stop`,kt.textContent="Recording 0:00",Ze=setInterval(()=>{const a=Math.floor((Date.now()-Ge)/1e3);kt.textContent=`Recording ${_e(a)} / 1:00`,a>=60&&($==null?void 0:$.state)==="recording"&&$.stop()},400)}re.onclick=Na;Ua.onclick=()=>{($==null?void 0:$.state)==="recording"&&$.stop()};Ga.onclick=()=>{Be=!0,($==null?void 0:$.state)==="recording"?$.stop():Nt(),A(G,"Recording discarded.")};Wa.onclick=()=>{ot(),A(G,"Voice note removed.")};ae.querySelectorAll("[data-chat-prompt]").forEach(e=>{e.onclick=()=>{j.value=e.dataset.chatPrompt,R.requestSubmit()}});async function et(){var e;if(Z)try{const t=await H("chat/"+Z),o=`${t.length}:${((e=t[t.length-1])==null?void 0:e.date)||""}`;if(o!==Te){Te=o,he.innerHTML=Gt(t);const s=[...he.querySelectorAll(".chat-msg:not(.team)")].pop();he.scrollTop=s?s.offsetTop-he.offsetTop-8:he.scrollHeight}}catch(t){t.message==="Chat expired."&&(Z=null,Te="",sessionStorage.removeItem("g7-chat"))}}function Oe(e){ae.hidden=!e;const t=ge.querySelector(".chat-hint");t&&(t.hidden=!0),ge.setAttribute("aria-expanded",String(e)),clearInterval(yt),e?(j.focus(),et(),yt=setInterval(et,2200)):(($==null?void 0:$.state)==="recording"&&(Be=!0,$.stop()),ge.focus())}ge.onclick=()=>Oe(ae.hidden);setTimeout(()=>{ge.querySelector(".chat-hint").hidden=!0},8e3);ae.querySelector("[data-close-chat]").onclick=()=>Oe(!1);ae.onkeydown=e=>{e.key==="Escape"&&Oe(!1)};R.onsubmit=async e=>{if(e.preventDefault(),($==null?void 0:$.state)==="recording"){A(G,"Tap Stop first to finish your voice note.",!0);return}const t=j.value.trim();if(!t&&!ee){A(G,"Type a message or record a voice note first.",!0),j.focus();return}Pe.disabled=!0,j.value="";try{Z||(Z=(await H("chat","POST")).id,sessionStorage.setItem("g7-chat",Z));const o={text:t};ee&&(o.audio=ee.dataUrl,o.duration=ee.duration),await H("chat/"+Z,"POST",o),ot(),Te="",await et(),A(G,o.audio?"Voice note sent.":"Message sent.")}catch(o){j.value||(j.value=t),A(G,o.message,!0)}finally{Pe.disabled=!1}};let Y="";function se(){ke==null||ke(),$e++,Ve++,J&&(J(),J=null)}function Vt(){const[e,t]=location.hash.slice(1).split("/");if(e==="category"||e==="range"){se();const o=e==="range"?"all":t||"all";Y="category:"+o,Ha(o),window.scrollTo(0,0);return}if(e==="builder"||e==="builder-beta"){se(),t==="tray"&&(g.body=Q[2]),Y="builder",Oa(t),window.scrollTo(0,0);return}if(e==="quote"){se(),Y="quote",Ut(t),window.scrollTo(0,0);return}if(e==="cart"){se(),Y="cart",Ye(),window.scrollTo(0,0);return}if(e==="operations"){se(),Y="operations",Ce(),window.scrollTo(0,0);return}Y!=="home"&&(se(),Y="home",za()),X(e==="trust"||e==="showroom"?e:""),e&&document.getElementById(e)?document.getElementById(e).scrollIntoView({behavior:"smooth"}):window.scrollTo(0,0)}window.addEventListener("hashchange",Vt);W();Vt();export{E as a,Ft as c,Ne as e,pt as n,mt as p,B as v};
