(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Ln=[{id:"kolek-lincang",name:"Kolek Lincang",fullName:"Perahu Kolek Lincang",collection:"Terengganu Warisan",collectionId:"warisan",tag:"Pesisir • Lincah",photo:"./photos/kolek-lincang.jpg",modes:["rc","static"],defaultMode:"rc",modeLabel:"RC + Static",difficulty:"Intermediate",difficultyLevel:2,buildTime:"10–14 hrs",specs:{lengthMm:800,lengthLabel:"80 cm",beamMm:144,heightMm:290,materialMm:4,materialLabel:"4mm Plywood",estKg:"0.93",cgMm:368,ballastG:280,motor:"540 Brushed / 2836 (1100kV)",esc:"45A–60A Waterproof",lipo:"2S–3S 3300mAh LiPo",prop:"34–38mm 3-Blade",a4Pages:26,laserPartsRc:17,laserPartsStatic:15,laserSheets:1,sheetSizeRc:"1047 × 1601 mm",sheetSizeStatic:"1047 × 1503 mm",plywoodFitNote:"Master laser nest is 1047×1601 mm; on standard 1000×500 mm plywood, cut across 3–4 sheets (all single parts ≤ 800 mm).",livery:"Varnished Cengal / Sky-Blue & Crimson Waterline / Bangau & Caping"},files:{a4Html:"./templates/kolek-lincang-a4.html",svg:"./downloads/kolek-lincang-laser.svg",dxf:"./downloads/kolek-lincang.dxf",svgFilename:"Kolek-Lincang-80cm-Laser.svg",dxfFilename:"Kolek-Lincang-80cm-Laser.dxf",note:"Full 1:1 mm laser sheet (1047 × 1601 mm) with red CUT & green SCORE layers."},hullParams:{id:"kolek",beamRatio:.18,depthRatio:.125,bowLift:.26,sternLift:.24,rocker:.052,deadriseMid:24,flareRatio:.22,fullnessPow:.85,hasBangau:!0,hasCaping:!0,cgFromStern:.46},parts:{hull:[{code:"KEEL_SPINE_x1",name:"Center Keel Spine",dim:"800 mm",note:"Egg-crate spine · 4mm ply",qty:1},{code:"V_BOTTOM_PORT",name:"Panel Tapak Bawah (Port)",dim:"Unfolded strip",note:"Vertical flute / grain",qty:1},{code:"V_BOTTOM_STBD",name:"Panel Tapak Bawah (Stbd)",dim:"Mirrored strip",note:"Vertical flute / grain",qty:1},{code:"SIDE_WALL_PORT",name:"Dinding Sisi / Topside (Port)",dim:"Unfolded strip",note:"Score inner bow curve",qty:1},{code:"SIDE_WALL_STBD",name:"Dinding Sisi / Topside (Stbd)",dim:"Mirrored strip",note:"Score inner bow curve",qty:1},{code:"FRAME_F1",name:"Bulkhead F1 (Bow Seal)",dim:"X = 112 mm",note:"Dinding kedap / apungan",qty:1},{code:"FRAME_F2",name:"Bulkhead F2 (Bow Seal)",dim:"X = 208 mm",note:"Dinding kedap / apungan",qty:1},{code:"FRAME_F3",name:"Bulkhead F3 (RC Bay)",dim:"X = 304 mm",note:"Rangka ruang RC",qty:1},{code:"FRAME_F4",name:"Bulkhead F4 (RC Bay)",dim:"X = 400 mm",note:"Rangka ruang RC",qty:1},{code:"FRAME_F5",name:"Bulkhead F5 (RC Bay)",dim:"X = 496 mm",note:"Rangka ruang RC",qty:1},{code:"FRAME_F6",name:"Bulkhead F6 (Stern Seal)",dim:"X = 600 mm",note:"Dinding kedap / apungan",qty:1},{code:"FRAME_F7",name:"Bulkhead F7 (Stern Seal)",dim:"X = 696 mm",note:"Dinding kedap / apungan",qty:1}],rc:[{code:"RC_HATCH_LID",name:"Penutup Hatch Kalis Air RC",dim:"254 × 75 mm",note:"Seal with marine hatch tape",qty:1},{code:"RC_BATTERY_TRAY",name:"Dulang Bateri RC",dim:"2S–3S 3300mAh",note:"Center midships tray",qty:1},{code:"RC_MOTOR_SERVO_PLATE",name:"Plat Motor & Servo RC",dim:"96 × 34 mm",note:"540 / 2836 motor + rudder servo",qty:1},{code:"RC_BALLAST_FIN_1_2",name:"Sirip Pemberat / Ballast Fin",dim:"2-ply laminated",note:"Add ~280g lead ballast bulb",qty:2}],static:[{code:"DISPLAY_STAND_1_2",name:"Tapak Stand Paparan",dim:"2-cradle base",note:"Display cradle supports",qty:2},{code:"BANGAU_x2",name:"Hiasan Bangau & Caping",dim:"Bow & Stern pair",note:"Carved bird + daun sireh caping",qty:1}]},buildSteps:[{id:"step-1",title:"Print 1:1 A4 Templates or Laser Cut 4mm Ply",summary:"Print all 26 A4 landscape sheets at 100% scale (verify the 100mm calibration bar) or laser cut 4mm plywood (17 RC / 15 Static parts).",badge:"26 A4 Pages · 4.0mm Ply"},{id:"step-2",title:"Assemble Egg-Crate Frame (Keel + F1–F7)",summary:"Slot Center Keel Spine (800mm) and Bulkheads F1–F7 at strictly 90° square before gluing. Laminate 2 layers for the Ballast Fin.",badge:"F1–F7 @ 90° Square"},{id:"step-3",title:"Wrap Hull Skins (V-Bottom & Side Walls)",summary:"Ensure vertical grain/flute orientation. Score along green interior bend lines to wrap the swept bow and stern curves smoothly.",badge:"Port & Stbd Skins"},{id:"step-4",title:"Pack EPE Buoyancy & Seal RC Electronics Bay",summary:"Fill bow (F1–F2) and stern (F6–F7) chambers with EPE buoyancy foam. Seal all internal RC bay corners with epoxy or marine silicone.",badge:"Watertight F1–F2 / F6–F7"},{id:"step-5",title:"50/50 PVA Primer + 160gsm Fiberglass & Epoxy",summary:"Brush a 50% PVA / 50% water seal coat until dry, then laminate 1–2 layers of 160gsm fiberglass cloth + epoxy resin for wave strength.",badge:"160gsm Fiberglass"},{id:"step-6",title:"Rig Powertrain, 280g Ballast & Balance CG (or Static Sail)",summary:"RC: Fit 540/2836 (1100kV) motor, 45–60A ESC, 2S–3S 3300mAh LiPo, 34–38mm 3-blade prop, ~280g fin ballast & balance CG 368mm from stern. Static: Fit Bangau, Caping & lug sail.",badge:"CG 368mm · 280g Ballast"}]},{id:"payang",name:"Payang",fullName:"Perahu Payang",collection:"Terengganu Warisan",collectionId:"warisan",tag:"Laut Dalam • Warisan",photo:"./photos/payang.jpg",modes:["rc","static"],defaultMode:"rc",modeLabel:"RC + Static",difficulty:"Intermediate",difficultyLevel:2,buildTime:"10–14 hrs",specs:{lengthMm:800,lengthLabel:"80 cm",beamMm:172,heightMm:281,materialMm:4,materialLabel:"4mm Plywood",estKg:"1.11",cgMm:360,ballastG:280,motor:"540 Brushed / 2836 (1100kV)",esc:"45A–60A Waterproof",lipo:"2S–3S 3300mAh LiPo",prop:"34–38mm 3-Blade",a4Pages:25,laserPartsRc:17,laserPartsStatic:15,laserSheets:1,sheetSizeRc:"965 × 1477 mm",sheetSizeStatic:"996 × 1462 mm",plywoodFitNote:"Master laser nest is 965×1477 mm; on standard 1000×500 mm plywood, cut across 3–4 sheets (all single parts ≤ 800 mm).",livery:"Varnished Timber / Sky-Blue Gunwale / Awan Larat Scrollwork & Bangau"},files:{a4Html:"./templates/payang-a4.html",svg:"./downloads/payang-laser.svg",dxf:"./downloads/payang.dxf",svgFilename:"Payang-80cm-Laser.svg",dxfFilename:"Payang-80cm-Laser.dxf",note:"Full 1:1 mm laser sheet (965 × 1477 mm) with red CUT & green SCORE layers."},hullParams:{id:"payang",beamRatio:.215,depthRatio:.135,bowLift:.24,sternLift:.21,rocker:.048,deadriseMid:20,flareRatio:.24,fullnessPow:.72,hasBangau:!0,hasCaping:!1,cgFromStern:.45},parts:{hull:[{code:"KEEL_SPINE_x1",name:"Center Keel Spine",dim:"800 mm",note:"Egg-crate spine · 4mm ply",qty:1},{code:"V_BOTTOM_PORT",name:"Panel Tapak Bawah (Port)",dim:"Unfolded strip",note:"Vertical flute / grain",qty:1},{code:"V_BOTTOM_STBD",name:"Panel Tapak Bawah (Stbd)",dim:"Mirrored strip",note:"Vertical flute / grain",qty:1},{code:"SIDE_WALL_PORT",name:"Dinding Sisi / Topside (Port)",dim:"Unfolded strip",note:"Score inner bow curve",qty:1},{code:"SIDE_WALL_STBD",name:"Dinding Sisi / Topside (Stbd)",dim:"Mirrored strip",note:"Score inner bow curve",qty:1},{code:"FRAME_F1",name:"Bulkhead F1 (Bow Seal)",dim:"X = 112 mm",note:"Dinding kedap / apungan",qty:1},{code:"FRAME_F2",name:"Bulkhead F2 (Bow Seal)",dim:"X = 208 mm",note:"Dinding kedap / apungan",qty:1},{code:"FRAME_F3",name:"Bulkhead F3 (RC Bay)",dim:"X = 304 mm",note:"Rangka ruang RC",qty:1},{code:"FRAME_F4",name:"Bulkhead F4 (RC Bay)",dim:"X = 400 mm",note:"Rangka ruang RC",qty:1},{code:"FRAME_F5",name:"Bulkhead F5 (RC Bay)",dim:"X = 496 mm",note:"Rangka ruang RC",qty:1},{code:"FRAME_F6",name:"Bulkhead F6 (Stern Seal)",dim:"X = 600 mm",note:"Dinding kedap / apungan",qty:1},{code:"FRAME_F7",name:"Bulkhead F7 (Stern Seal)",dim:"X = 696 mm",note:"Dinding kedap / apungan",qty:1}],rc:[{code:"RC_HATCH_LID",name:"Penutup Hatch Kalis Air RC",dim:"254 × 82 mm",note:"Seal with marine hatch tape",qty:1},{code:"RC_BATTERY_TRAY",name:"Dulang Bateri RC",dim:"2S–3S 3300mAh",note:"Center midships tray",qty:1},{code:"RC_MOTOR_SERVO_PLATE",name:"Plat Motor & Servo RC",dim:"96 × 34 mm",note:"540 / 2836 motor + rudder servo",qty:1},{code:"RC_BALLAST_FIN_1_2",name:"Sirip Pemberat / Ballast Fin",dim:"2-ply laminated",note:"Add ~280g lead ballast bulb",qty:2}],static:[{code:"DISPLAY_STAND_1_2",name:"Tapak Stand Paparan",dim:"2-cradle base",note:"Display cradle supports",qty:2},{code:"BANGAU_x2",name:"Hiasan Bangau & Okoh",dim:"Bow & Stern pair",note:"Carved bow Bangau + aft Okoh rest",qty:1}]},buildSteps:[{id:"step-1",title:"Print 1:1 A4 Templates or Laser Cut 4mm Ply",summary:"Print all 25 A4 landscape sheets at 100% scale (verify the 100mm calibration bar) or laser cut 4mm plywood (17 RC / 15 Static parts).",badge:"25 A4 Pages · 4.0mm Ply"},{id:"step-2",title:"Assemble Egg-Crate Frame (Keel + F1–F7)",summary:"Align Center Keel Spine (800mm) and Bulkheads F1–F7 strictly 90° square. Glue 2 layers together for the Ballast Fin.",badge:"F1–F7 @ 90° Square"},{id:"step-3",title:"Wrap Hull Skins (Deep-Sea Payang Sheer)",summary:"Keep vertical grain orientation on V-Bottom & Side Wall panels. Score inner green bend lines for smooth high-sheer bow/stern curves.",badge:"Port & Stbd Skins"},{id:"step-4",title:"Pack EPE Buoyancy & Seal RC Electronics Bay",summary:"Pack bow (F1–F2) and stern (F6–F7) compartments with EPE foam. Seal all internal RC bay joints with epoxy or marine silicone.",badge:"Watertight F1–F2 / F6–F7"},{id:"step-5",title:"50/50 PVA Primer + 160gsm Fiberglass & Awan Larat Finish",summary:"Prime with 50/50 PVA + water, laminate 1–2 layers 160gsm fiberglass + epoxy, then finish sky-blue gunwale & awan larat motif.",badge:"160gsm Fiberglass"},{id:"step-6",title:"Rig Powertrain, 280g Ballast & Balance CG (or Static Sail)",summary:"RC: Fit 540/2836 (1100kV), 45–60A ESC, 2S–3S 3300mAh LiPo, 34–38mm 3-blade prop, ~280g ballast & balance CG 360mm from stern. Static: Fit Bangau, Okoh & lug sail.",badge:"CG 360mm · 280g Ballast"}]},{id:"liberty",name:"Liberty",fullName:"Liberty F1 Tunnel #1",collection:"F1 Amerika",collectionId:"f1",tag:"F1 Racing • Tunnel #1",photo:"./photos/liberty.jpg",modes:["rc"],defaultMode:"rc",modeLabel:"RC Mode",difficulty:"Advanced",difficultyLevel:3,buildTime:"14–18 hrs",specs:{lengthMm:800,lengthLabel:"80 cm",beamMm:300,heightMm:148,materialMm:4,materialLabel:"4mm Plywood",estKg:"1.01",cgMm:480,ballastG:0,motor:"3674 1900kV",esc:"90A Waterproof",lipo:"4S 5000mAh LiPo",prop:"42mm 2-Blade",a4Pages:37,laserPartsRc:21,laserPartsStatic:21,laserSheets:3,sheetSizeRc:"1200 × 800 mm (3 Sheets)",plywoodFitNote:"Master laser layout uses 1200×800 mm (3 sheets); on standard 1000×500 mm plywood, re-nest across 4–5 sheets (all single parts ≤ 800 mm).",livery:"Navy / White / Red Star Stripe (#1)"},files:{a4Html:"./templates/liberty-a4.html",svg:"./downloads/liberty-laser-1.svg",dxf:"./downloads/liberty-sheet1.dxf",svgFilename:"Liberty-F1-80cm-Laser-Sheet1.svg",dxfFilename:"Liberty-F1-80cm-Laser-Sheet1.dxf",note:"Prototype includes Laser Sheet 1/3 (Sponson & Side plates); full 37-page A4 1:1 print pack contains all 21 parts."},hullParams:{id:"liberty",type:"tunnel",number:"1",cgFromStern:.6},parts:{hull:[{code:"SPONSON_KIRI_LUNAS",name:"Sponson Kiri — Lunas",dim:"800 mm",note:"Port sponson keel spine",qty:1},{code:"DINDING_SISI_KIRI",name:"Dinding Sisi Kiri",dim:"800 mm",note:"Port outer sponson wall",qty:1},{code:"TAPAK_BAWAH_KIRI",name:"Tapak Bawah Kiri",dim:"800 mm",note:"Port sponson running pad",qty:1},{code:"SPONSON_KANAN_LUNAS",name:"Sponson Kanan — Lunas",dim:"800 mm",note:"Starboard sponson keel spine",qty:1},{code:"DINDING_SISI_KANAN",name:"Dinding Sisi Kanan",dim:"800 mm",note:"Starboard outer sponson wall",qty:1},{code:"TAPAK_BAWAH_KANAN",name:"Tapak Bawah Kanan",dim:"800 mm",note:"Starboard sponson running pad",qty:1},{code:"BUMBUNG_TEROWONG",name:"Bumbung Terowong",dim:"Tunnel roof",note:"Center aerodynamic tunnel ceiling",qty:1},{code:"DEK_UTAMA",name:"Dek",dim:"800 × 300 mm",note:"Top F1 tunnel deck skin",qty:1},{code:"GADING_F1",name:"Gading F1",dim:"218 × 112 mm",note:"Forward bow bulkhead",qty:1},{code:"GADING_F2",name:"Gading F2",dim:"263 × 82 mm",note:"Forward sponson bulkhead",qty:1},{code:"GADING_F3",name:"Gading F3",dim:"291 × 77 mm",note:"Forward cockpit bulkhead",qty:1},{code:"GADING_F4",name:"Gading F4",dim:"300 × 77 mm",note:"Midships main bulkhead",qty:1},{code:"GADING_F5",name:"Gading F5",dim:"291 × 77 mm",note:"Aft cockpit bulkhead",qty:1},{code:"GADING_F6",name:"Gading F6",dim:"260 × 77 mm",note:"Aft bay bulkhead",qty:1},{code:"GADING_F7",name:"Gading F7",dim:"213 × 87 mm",note:"Stern frame bulkhead",qty:1},{code:"TRANSOM",name:"Transom",dim:"142 × 111 mm",note:"Reinforced drive & rudder transom",qty:1}],rc:[{code:"KANOPI_KOKPIT",name:"Kanopi Kokpit",dim:"176 × 48 mm",note:"F1 streamlined cockpit cowling",qty:1},{code:"PENUTUP_HATCH",name:"Penutup Hatch",dim:"120 × 80 mm",note:"Sealed center radio hatch",qty:1},{code:"DULANG_BATERI",name:"Dulang Bateri",dim:"150 × 70 mm",note:"4S 5000mAh LiPo tray",qty:1},{code:"TAPAK_MOTOR",name:"Tapak Motor",dim:"90 × 60 mm",note:"3674 brushless motor mount",qty:1},{code:"SIRIP_KEMUDI",name:"Sirip Kemudi",dim:"70 × 55 mm",note:"High-speed racing rudder fin",qty:1}],static:[]},buildSteps:[{id:"step-1",title:"Print 37 A4 Templates or Laser Cut 3 Plywood Sheets",summary:"Print all 37 A4 1:1 sheets (confirm the 100mm calibration bar) or laser cut the 21 parts from 4.0mm plywood across 3 sheets.",badge:"37 A4 Pages · 21 Parts"},{id:"step-2",title:"Jig & Glue Twin Sponson Keels + Bulkheads F1–F7",summary:"Lock Left & Right Sponson Lunas with Gading F1–F7 and Transom on a dead-flat building board so both sponsons track straight.",badge:"F1–F7 + Transom"},{id:"step-3",title:"Sheet Tunnel Roof, Running Pads & Sponson Sides",summary:"Bond Bumbung Terowong, Tapak Bawah Kiri/Kanan, and Dinding Sisi Kiri/Kanan symmetrically with zero twist.",badge:"Zero-Twist Tunnel"},{id:"step-4",title:"Install Battery Tray, Motor Plate, Deck & Cockpit Canopy",summary:"Mount Dulang Bateri (150×70mm) & Tapak Motor (90×60mm), seal Dek, and align Penutup Hatch (120×80mm) & Kanopi Kokpit (176×48mm).",badge:"Hatch & Canopy Fit"},{id:"step-5",title:"Epoxy Seal & Paint #1 Navy / Red Star Livery",summary:"Waterproof internal seams and skin with epoxy resin, then finish in gloss Navy sponsons, White deck, Red star stripe & #1 decals.",badge:"Navy / Red Star #1"},{id:"step-6",title:"Rig 3674 Brushless Drive & Verify CG (480mm)",summary:"Install 3674 1900kV motor, 90A Waterproof ESC, 4S 5000mAh LiPo, 42mm 2-blade prop & Sirip Kemudi. Balance CG at 480mm from stern.",badge:"CG 480mm · 4S 1900kV"}]}],Td={"perahu-payang":"payang","perahu-kolek-lincang":"kolek-lincang",kolek:"kolek-lincang","liberty-f1":"liberty","liberty-f1-tunnel":"liberty"};function Cr(i){const t=String(i||"").trim().toLowerCase(),e=Td[t]||t;return Ln.find(n=>n.id===e)||null}function Ur(i,t){const e=i.modes.includes(t)?t:i.defaultMode,n=e==="static"?i.parts.static:i.parts.rc,s=[{title:"Hull & Bulkhead Structure (4mm Plywood)",items:i.parts.hull}];n.length>0&&s.push({title:e==="static"?"Static Display & Rigging Parts":"RC Hardware & Propulsion Mounts",items:n});const r=s.reduce((o,a)=>o+a.items.reduce((l,c)=>l+c.qty,0),0);return{groups:s,totalQty:r,mode:e}}const Qa="syrzy_sound_muted_v1";class Ad{constructor(){this.ctx=null,this.masterGain=null,this.muted=this._loadMute(),this.raceNodes=null,this.noiseBuffer=null}_loadMute(){try{return window.localStorage.getItem(Qa)==="1"}catch{return!1}}isMuted(){return this.muted}setMuted(t){this.muted=!!t;try{window.localStorage.setItem(Qa,this.muted?"1":"0")}catch{}this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.muted?0:.72,this.ctx.currentTime,.03)}toggleMuted(){return this.setMuted(!this.muted),this.muted||this.playClick(),this.muted}_ensureCtx(){if(typeof window>"u")return null;const t=window.AudioContext||window.webkitAudioContext;return t?(this.ctx||(this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.72,this.masterGain.connect(this.ctx.destination)),this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx):null}unlock(){this._ensureCtx()}_getNoiseBuffer(t){if(this.noiseBuffer&&this.noiseBuffer.sampleRate===t.sampleRate)return this.noiseBuffer;const e=t.sampleRate*2,n=t.createBuffer(1,e,t.sampleRate),s=n.getChannelData(0);for(let r=0;r<e;r++)s[r]=Math.random()*2-1;return this.noiseBuffer=n,n}_playTone({freq:t=440,endFreq:e=null,type:n="sine",duration:s=.12,gain:r=.16,delay:o=0}){const a=this._ensureCtx();if(!a||this.muted)return;const l=a.currentTime+o,c=a.createOscillator(),d=a.createGain();c.type=n,c.frequency.setValueAtTime(t,l),e!==null&&c.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+s),d.gain.setValueAtTime(.001,l),d.gain.linearRampToValueAtTime(r,l+.012),d.gain.exponentialRampToValueAtTime(.001,l+s),c.connect(d),d.connect(this.masterGain),c.start(l),c.stop(l+s+.02)}playClick(){this._playTone({freq:780,endFreq:420,type:"triangle",duration:.055,gain:.09})}playSuccess(){this._playTone({freq:523.25,type:"triangle",duration:.11,gain:.14,delay:0}),this._playTone({freq:783.99,type:"triangle",duration:.18,gain:.15,delay:.075})}playMotorDyno(t){const e=this._ensureCtx();if(!e||this.muted)return;const n=t==="motor-c",s=t==="motor-b",r=n?110:s?85:58,o=n?520:s?360:195,a=e.currentTime,l=1.35,c=e.createOscillator(),d=e.createOscillator(),h=e.createBiquadFilter(),f=e.createGain();c.type=n?"sawtooth":"triangle",d.type="sawtooth",c.frequency.setValueAtTime(r,a),c.frequency.exponentialRampToValueAtTime(o,a+.68),c.frequency.exponentialRampToValueAtTime(r*1.15,a+l),d.frequency.setValueAtTime(r*2.02,a),d.frequency.exponentialRampToValueAtTime(o*2.04,a+.68),d.frequency.exponentialRampToValueAtTime(r*2.2,a+l),h.type="lowpass",h.frequency.setValueAtTime(n?1900:950,a),f.gain.setValueAtTime(.001,a),f.gain.linearRampToValueAtTime(.18,a+.12),f.gain.setValueAtTime(.18,a+.72),f.gain.exponentialRampToValueAtTime(.001,a+l),c.connect(h),d.connect(h),h.connect(f),f.connect(this.masterGain),c.start(a),d.start(a),c.stop(a+l+.04),d.stop(a+l+.04)}playCountdownBeep(t=!1){t?(this._playTone({freq:440,type:"sawtooth",duration:.42,gain:.18,delay:0}),this._playTone({freq:554.37,type:"sawtooth",duration:.42,gain:.15,delay:0})):this._playTone({freq:660,type:"sine",duration:.14,gain:.16,delay:0})}playCheckpoint(){this._playTone({freq:659.25,type:"triangle",duration:.1,gain:.15,delay:0}),this._playTone({freq:987.77,type:"triangle",duration:.18,gain:.16,delay:.06})}playBoost(){const t=this._ensureCtx();if(!t||this.muted)return;this._playTone({freq:240,endFreq:760,type:"sawtooth",duration:.34,gain:.14});const e=t.currentTime,n=t.createBufferSource();n.buffer=this._getNoiseBuffer(t);const s=t.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(450,e),s.frequency.exponentialRampToValueAtTime(2200,e+.36);const r=t.createGain();r.gain.setValueAtTime(.001,e),r.gain.linearRampToValueAtTime(.22,e+.05),r.gain.exponentialRampToValueAtTime(.001,e+.4),n.connect(s),s.connect(r),r.connect(this.masterGain),n.start(e),n.stop(e+.42)}playSplashHit(){const t=this._ensureCtx();if(!t||this.muted)return;this._playTone({freq:145,endFreq:48,type:"sine",duration:.22,gain:.28});const e=t.currentTime,n=t.createBufferSource();n.buffer=this._getNoiseBuffer(t);const s=t.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(1100,e),s.frequency.exponentialRampToValueAtTime(240,e+.28);const r=t.createGain();r.gain.setValueAtTime(.28,e),r.gain.exponentialRampToValueAtTime(.001,e+.3),n.connect(s),s.connect(r),r.connect(this.masterGain),n.start(e),n.stop(e+.32)}playLapComplete(){this._playTone({freq:523.25,type:"triangle",duration:.12,gain:.16,delay:0}),this._playTone({freq:659.25,type:"triangle",duration:.12,gain:.16,delay:.09}),this._playTone({freq:783.99,type:"triangle",duration:.24,gain:.18,delay:.18})}playVictory(t=1){const e=t===1?[523.25,659.25,783.99,1046.5]:[440,554.37,659.25,880];e.forEach((n,s)=>{this._playTone({freq:n,type:"triangle",duration:s===e.length-1?.44:.14,gain:.18,delay:s*.11})})}startRaceAudio(t){this.stopRaceAudio();const e=this._ensureCtx();if(!e)return;const n=t==="liberty",s=e.createOscillator(),r=e.createOscillator(),o=e.createBiquadFilter(),a=e.createGain();s.type=n?"sawtooth":"triangle",r.type="sawtooth",s.frequency.value=n?78:54,r.frequency.value=n?156:108,o.type="lowpass",o.frequency.value=n?650:420,a.gain.value=.03,s.connect(o),r.connect(o),o.connect(a),a.connect(this.masterGain);const l=e.createBufferSource();l.buffer=this._getNoiseBuffer(e),l.loop=!0;const c=e.createBiquadFilter();c.type="bandpass",c.frequency.value=500,c.Q.value=1.1;const d=e.createGain();d.gain.value=.002,l.connect(c),c.connect(d),d.connect(this.masterGain),s.start(),r.start(),l.start(),this.raceNodes={isLiberty:n,osc1:s,osc2:r,engFilter:o,engGain:a,wakeSrc:l,wakeFilter:c,wakeGain:d}}updateRaceAudio({speedRatio:t=0,throttle:e=0,steerAbs:n=0,boosting:s=!1}){if(!this.raceNodes||!this.ctx)return;const r=this.ctx.currentTime,o=this.raceNodes,a=Math.max(0,Math.min(1.4,t)),l=o.isLiberty?74:52,c=o.isLiberty?260:128,d=s?55:0,h=l+a*c+Math.max(0,e)*28+d;o.osc1.frequency.setTargetAtTime(h,r,.05),o.osc2.frequency.setTargetAtTime(h*(o.isLiberty?2.02:1.5),r,.05),o.engFilter.frequency.setTargetAtTime((o.isLiberty?550:340)+a*1100+(s?500:0),r,.06),o.engGain.gain.setTargetAtTime(.03+a*.07+Math.max(0,e)*.035,r,.05);const f=a*.065+n*a*.045+(s?.04:0);o.wakeGain.gain.setTargetAtTime(f,r,.07),o.wakeFilter.frequency.setTargetAtTime(420+a*1350+n*320,r,.07)}stopRaceAudio(){if(!this.raceNodes)return;const t=this.raceNodes;this.raceNodes=null;try{t.osc1.stop(),t.osc1.disconnect()}catch{}try{t.osc2.stop(),t.osc2.disconnect()}catch{}try{t.wakeSrc.stop(),t.wakeSrc.disconnect()}catch{}try{t.engGain.disconnect(),t.wakeGain.disconnect()}catch{}}}const Ot=new Ad,tl=[{id:"warisan",label:"Warisan",hullColor:"#6e3814",stripeColor:"#1888cc",deckColor:"#9b5b26",finish:"wood"},{id:"cengal",label:"Cengal",hullColor:"#4a230b",stripeColor:"#d4a259",deckColor:"#8c4f1d",finish:"wood"},{id:"biru-laut",label:"Biru Laut",hullColor:"#0d3b66",stripeColor:"#38bdf8",deckColor:"#e2e8f0",finish:"gloss"},{id:"penambang",label:"Penambang",hullColor:"#166534",stripeColor:"#facc15",deckColor:"#fef3c7",finish:"gloss"},{id:"bmw-m",label:"BMW M Sport",hullColor:"#111827",stripeColor:"#e11d2e",deckColor:"#f8fafc",finish:"bmw-m"}],Fr=["#6e3814","#4a230b","#0a1c3a","#0d3b66","#166534","#111827","#c81e2b","#d4a259","#1888cc","#f8fafc"],Cd=[{id:"none",label:"No Flag"},{id:"terengganu",label:"Terengganu"},{id:"malaysia",label:"Malaysia"},{id:"usa",label:"USA"},{id:"checkered",label:"Checkered"}];function Eo(i){return i.id==="liberty"?{preset:"biru-laut",hullColor:"#0a1c3a",stripeColor:"#c81e2b",deckColor:"#f1f5f9",boatName:"LIBERTY",boatNumber:"1",flag:"usa"}:i.id==="payang"?{preset:"warisan",hullColor:"#7a3f15",stripeColor:"#1888cc",deckColor:"#9b5b26",boatName:"PAYANG",boatNumber:"08",flag:"terengganu"}:{preset:"warisan",hullColor:"#4d2812",stripeColor:"#0ea5e9",deckColor:"#783f18",boatName:"KOLEK",boatNumber:"01",flag:"terengganu"}}const To=[{id:"motor-a",shortLabel:"Motor A",name:"Motor A · 540 Brushed / 2836 (1100kV)",tag:"Scale Cruise",watts:185,ampDraw:16,baseKmh:16,priceUsd:24},{id:"motor-b",shortLabel:"Motor B",name:"Motor B · 3660 Brushless (2000kV)",tag:"Sport Planing",watts:480,ampDraw:36,baseKmh:34,priceUsd:42},{id:"motor-c",shortLabel:"Motor C",name:"Motor C · 3674 Race Brushless (1900kV)",tag:"F1 High-Speed",watts:740,ampDraw:54,baseKmh:50,priceUsd:58}],Ao=[{id:"3s-2200",label:"3S 2200mAh LiPo (11.1V)",mah:2200,priceUsd:26},{id:"3s-3300",label:"3S 3300mAh LiPo (11.1V)",mah:3300,priceUsd:36},{id:"3s-5000",label:"3S 5000mAh LiPo (11.1V)",mah:5e3,priceUsd:48}],Co=[{id:"esc-45",label:"45A Waterproof ESC",amps:45,priceUsd:28},{id:"esc-60",label:"60A Waterproof ESC",amps:60,priceUsd:36},{id:"esc-90",label:"90A Watercooled ESC",amps:90,priceUsd:52}],Ro=[{id:"prop-34",label:"34mm 3-Blade",speedMul:.93,loadMul:.88,priceUsd:9},{id:"prop-38",label:"38mm 3-Blade",speedMul:1,loadMul:1,priceUsd:11},{id:"prop-42",label:"42mm 2-Blade",speedMul:1.12,loadMul:1.18,priceUsd:14}];function el(i){return i.id==="liberty"?{motorId:"motor-c",batteryId:"3s-5000",escId:"esc-90",propId:"prop-42"}:{motorId:"motor-a",batteryId:"3s-3300",escId:"esc-45",propId:"prop-34"}}function Rd(i,t){const e=To.find(x=>x.id===t.motorId)||To[0],n=Ao.find(x=>x.id===t.batteryId)||Ao[1],s=Co.find(x=>x.id===t.escId)||Co[0],r=Ro.find(x=>x.id===t.propId)||Ro[0],o=i.id==="liberty",a=o?1.05:.72,l=e.baseKmh*r.speedMul*a,c=Math.round(o?l:Math.min(31,l)),d=e.ampDraw*r.loadMul*.58,h=n.mah*.8,f=Math.max(5,Math.round(h/1e3/d*60)),u=Math.round(e.ampDraw*r.loadMul),g=s.amps>=u,_=g?`ESC headroom OK (${u}A est. peak vs ${s.amps}A ESC)`:`High load: ~${u}A est. peak exceeds ${s.amps}A ESC — step up ESC`,m=18,p=i.specs.ballastG>0?8:0,M=[{item:e.name,spec:e.tag,qty:1,unitUsd:e.priceUsd},{item:n.label,spec:"3S 11.1V Pack",qty:1,unitUsd:n.priceUsd},{item:s.label,spec:"Marine BEC",qty:1,unitUsd:s.priceUsd},{item:`${r.label} Propeller`,spec:"4mm Shaft Hub",qty:1,unitUsd:r.priceUsd},{item:"Waterproof Servo, Shaft & Rudder Hardware",spec:"Standard RC Kit",qty:1,unitUsd:m}];p>0&&M.push({item:"280g Fin Ballast Lead Weight",spec:"Keel stability",qty:1,unitUsd:p});const v=M.reduce((x,R)=>x+R.unitUsd*R.qty,0);return{estSpeedKmh:c,estRuntimeMin:f,peakDrawA:u,escHeadroomOk:g,escNote:_,totalUsd:v,partsList:M}}const Pd=[{id:"all",label:"All Boats",count:3},{id:"warisan",label:"Terengganu Warisan",count:2},{id:"f1",label:"F1 Amerika",count:1},{id:"workshop23",label:"Workshop 23",count:0}],Oi=[{id:"kolek-single",name:"Kolek Lincang Single",price:12,tag:"Starter Plan Pack",boatCount:"1 Boat",previewPhoto:"./photos/kolek-lincang.jpg",description:"80cm Terengganu Kolek Lincang · 26 A4 1:1 sheets · Laser SVG & DXF · RC + Static modes.",unlocksBoatIds:["kolek-lincang"],featured:!1},{id:"warisan-8",name:"Warisan 8 Boats",price:49,tag:"Terengganu Collection",boatCount:"8 Boats",previewPhoto:"./photos/payang.jpg",description:"Full Terengganu maritime fleet including Kolek Lincang & Payang (2 prototype boats active now).",unlocksBoatIds:["kolek-lincang","payang"],featured:!1},{id:"f1-8",name:"F1 Amerika 8 Boats",price:49,tag:"High-Speed Racing",boatCount:"8 Boats",previewPhoto:"./photos/liberty.jpg",description:"American F1 tunnel, vee & hydro fleet including Liberty F1 #1 (prototype boat active now).",unlocksBoatIds:["liberty"],featured:!1},{id:"workshop-23",name:"Workshop 23 Boats",price:59,tag:"Scale Utility & Patrol",boatCount:"23 Boats",previewPhoto:"./photos/payang.jpg",description:"23 workshop patrol, tug, trawler & workboat plans (full fleet rolling out after 3-boat prototype).",unlocksBoatIds:[],featured:!1},{id:"mega-39",name:"MEGA Bundle 39 Boats",price:79,tag:"All 3 Collections · Save 54%",boatCount:"39 Boats",previewPhoto:"./photos/liberty.jpg",description:"Unlocks every boat across Terengganu Warisan, F1 Amerika & Workshop 23 — all 3 prototype boats open immediately.",unlocksBoatIds:["kolek-lincang","payang","liberty"],featured:!0,badge:"Best Value"}],Mc="syrzy_workshop_state_v1",Zn={ownedPacks:["kolek-single"],completedSteps:{"kolek-lincang":[],payang:[],liberty:[]},checkedParts:{"kolek-lincang":[],payang:[],liberty:[]},customDesigns:{},motorSetups:{},raceBestTimes:{},campaignTrophies:{},selectedRaceBoatId:"kolek-lincang",selectedChapterId:"ch1-dawn"};function Ld(){try{const i=window.localStorage.getItem(Mc);if(!i)return structuredClone(Zn);const t=JSON.parse(i);return{ownedPacks:Array.isArray(t.ownedPacks)?t.ownedPacks:[...Zn.ownedPacks],completedSteps:{...Zn.completedSteps,...t.completedSteps||{}},checkedParts:{...Zn.checkedParts,...t.checkedParts||{}},customDesigns:t.customDesigns&&typeof t.customDesigns=="object"?t.customDesigns:{},motorSetups:t.motorSetups&&typeof t.motorSetups=="object"?t.motorSetups:{},raceBestTimes:t.raceBestTimes&&typeof t.raceBestTimes=="object"?t.raceBestTimes:{},campaignTrophies:t.campaignTrophies&&typeof t.campaignTrophies=="object"?t.campaignTrophies:{},selectedRaceBoatId:t.selectedRaceBoatId||Zn.selectedRaceBoatId,selectedChapterId:t.selectedChapterId||Zn.selectedChapterId}}catch{return structuredClone(Zn)}}let Vt=Ld();const Dd=new Set;function Qe(){try{window.localStorage.setItem(Mc,JSON.stringify(Vt))}catch{}Dd.forEach(i=>i(Vt))}function Id(i){return Vt.ownedPacks.includes(i)}function ms(i){return Oi.some(t=>Vt.ownedPacks.includes(t.id)&&t.unlocksBoatIds.includes(i))}function Nd(i){return Oi.find(t=>t.id!=="mega-39"&&t.unlocksBoatIds.includes(i))||Oi.find(t=>t.unlocksBoatIds.includes(i))||Oi[0]}function bc(i){return Vt.ownedPacks.includes(i)?!1:(Vt={...Vt,ownedPacks:[...Vt.ownedPacks,i]},Qe(),!0)}function Ud(){Vt={...Vt,ownedPacks:["kolek-single"]},Qe()}function Fd(){Vt={...Vt,ownedPacks:[]},Qe()}function kd(i,t){return(Vt.completedSteps[i]||[]).includes(t)}function Od(i,t){const e=Vt.completedSteps[i]||[],n=e.includes(t)?e.filter(s=>s!==t):[...e,t];Vt={...Vt,completedSteps:{...Vt.completedSteps,[i]:n}},Qe()}function Bd(i){Vt={...Vt,completedSteps:{...Vt.completedSteps,[i]:[]}},Qe()}function zd(i,t){return(Vt.checkedParts[i]||[]).includes(t)}function Hd(i,t){const e=Vt.checkedParts[i]||[],n=e.includes(t)?e.filter(s=>s!==t):[...e,t];Vt={...Vt,checkedParts:{...Vt.checkedParts,[i]:n}},Qe()}function gs(i){const t=Cr(i);if(!t)return{done:0,total:6,pct:0};const e=t.buildSteps.length,n=new Set(Vt.completedSteps[i]||[]),s=t.buildSteps.filter(r=>n.has(r.id)).length;return{done:s,total:e,pct:e>0?Math.round(s/e*100):0}}function wc(){let i=0,t=0,e=0;for(const n of Ln){const s=gs(n.id);i+=s.done,t+=s.total,ms(n.id)&&(e+=1)}return{done:i,total:t,pct:t>0?Math.round(i/t*100):0,unlockedCount:e,totalBoats:Ln.length}}function Ta(i){const t=Vt.customDesigns[i.id];return t?{...Eo(i),...t}:Eo(i)}function nl(i,t){Vt={...Vt,customDesigns:{...Vt.customDesigns,[i]:{...t}}},Qe()}function Vd(i){const t={...Vt.customDesigns};return delete t[i.id],Vt={...Vt,customDesigns:t},Qe(),Eo(i)}function Gd(i){const t=Vt.motorSetups[i.id];return t?{...el(i),...t}:el(i)}function kr(i,t){Vt={...Vt,motorSetups:{...Vt.motorSetups,[i]:{...t}}},Qe()}function Po(i){const t=Vt.raceBestTimes[i];return typeof t=="number"&&t>0?t:null}function Wd(i,t){const e=Po(i),n=e===null||t<e;return n&&(Vt={...Vt,raceBestTimes:{...Vt.raceBestTimes,[i]:Math.round(t)}},Qe()),{bestMs:n?Math.round(t):e,isNewRecord:n}}function Ec(i){return!!(Vt.customDesigns&&Vt.customDesigns[i])}function $d(){return Vt.selectedRaceBoatId||"kolek-lincang"}function Aa(i){Vt={...Vt,selectedRaceBoatId:i},Qe()}function qd(){return Vt.selectedChapterId||"ch1-dawn"}function Lo(i){Vt={...Vt,selectedChapterId:i},Qe()}function Ca(i){var t;return((t=Vt.campaignTrophies)==null?void 0:t[i])||null}function Xd(i,t,e){const n=Ca(i),s=Math.round(e),r=!n||t<n.rank,o=!n||s<n.bestMs,a={rank:r?t:n.rank,bestMs:o?s:n.bestMs};return Vt={...Vt,campaignTrophies:{...Vt.campaignTrophies,[i]:a}},Qe(),a}function Yd(){return Object.values(Vt.campaignTrophies||{}).filter(i=>i&&i.rank<=3).length}function il(i){return i?`
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M11 5L6 9H3V15H6L11 19V5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M21 9L15 15M15 9L21 15" stroke="#fb7185" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
    `:`
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M11 5L6 9H3V15H6L11 19V5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M15.5 8.5C16.8 9.8 16.8 14.2 15.5 15.5M18.5 6C21 8.8 21 15.2 18.5 18" stroke="#38a3d1" stroke-width="1.8" stroke-linecap="round"/>
    </svg>
  `}function Tc(i){var s;const t=wc(),e=Ot.isMuted(),n=document.createElement("header");return n.className="navbar",n.innerHTML=`
    <div class="container navbar-inner">
      <a href="#/" class="brand-link" id="navBrandLink">
        <span class="brand-mark" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M3 16.5C7 19.2 15.5 19.2 21 15.5L19 9.5L12 4L5 10.5L3 16.5Z" stroke="#d4a259" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M12 4V17.5" stroke="#38a3d1" stroke-width="1.6" stroke-linecap="round"/>
          </svg>
        </span>
        <span class="brand-text">
          <span class="brand-title">SYRZY</span>
          <span class="brand-sub">RC Boat Workshop</span>
        </span>
      </a>

      <nav class="nav-links" aria-label="Main navigation">
        <button type="button" class="nav-btn ${i==="home"?"active":""}" data-nav="home" id="navWorkshopBtn">Workshop</button>
        <button type="button" class="nav-btn ${i==="play"?"active":""}" data-nav="play" id="navPlayBtn">Play</button>
        <button type="button" class="nav-btn ${i==="tracker"?"active":""}" data-nav="tracker" id="navTrackerBtn">Tracker</button>
        <button type="button" class="nav-btn ${i==="shop"?"active":""}" data-nav="shop" id="navShopBtn">Shop</button>
      </nav>

      <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
        <button type="button" class="nav-sound-btn ${e?"muted":""}" id="navSoundBtn" title="${e?"Unmute Sound":"Mute Sound"}" aria-label="Toggle workshop sound">
          ${il(e)}
        </button>
        <a href="#/tracker" class="nav-progress-pill" id="navProgressPill" title="Overall build progress">
          <span class="pill-label">Progress</span>
          <strong>${t.done}/${t.total}</strong>
        </a>
      </div>
    </div>
  `,n.querySelectorAll("[data-nav]").forEach(r=>{r.addEventListener("click",()=>{Ot.playClick();const o=r.getAttribute("data-nav");o==="home"?window.location.hash="#/":o==="play"?window.location.hash="#/play":o==="tracker"?window.location.hash="#/tracker":o==="shop"&&(window.location.hash="#/shop")})}),(s=n.querySelector("#navSoundBtn"))==null||s.addEventListener("click",r=>{const o=Ot.toggleMuted();r.currentTarget.classList.toggle("muted",o),r.currentTarget.title=o?"Unmute Sound":"Mute Sound",r.currentTarget.innerHTML=il(o)}),n}const vs=[{id:"ch1-dawn",chapterNum:1,title:"Pulau Duyong Dawn Trial",subtitle:"Golden Sunrise · Qualifying Heat",timeOfDay:"Sunrise",recommendedBoatId:"kolek-lincang",storyIntro:"Fresh off Tukang Ayah Wan’s Pulau Duyong slipway! Outrun apprentice Zul in his Kolek Kilat across 3 laps to qualify for the Muara Cup.",epilogueWin:'Tukang Wan grins from the jetty: "Sharp hull lines and steady throttle! You carved the dawn current like a master — Jambatan Angkat awaits!"',epiloguePlace:'Tukang Wan nods: "Good water sense, but Zul held the inside apex. Tune your turn timing or boost out of the bends!"',radioLines:{start:'Tukang Wan: "Sunrise at Pulau Duyong! Hold a clean line away from the timber logs."',drawbridge:'Tukang Wan: "Passing the jetty straights — hit the turbo wakes!"',lead:'Tukang Wan: "1st place! Stay smooth through the bend."',finalLap:'Tukang Wan: "Final lap! Bring her past the Drawbridge!"'},sky:{topColor:1461880,midColor:3902904,horizonColor:16233063,sunColor:16770739,sunDir:[.58,.24,-.78],cloudTint:16771015,fogColor:6064806,fogDensity:.0028,hemiSky:12051711,hemiGround:2903859,sunIntensity:1.95},water:{deepColor:609628,shallowColor:1413016,skyColor:7259102,sunColor:16770218},obstacleCount:10,boostPadCount:3,rivals:[{id:"rival-zul",name:"Zul · Kolek Kilat",boatId:"kolek-lincang",pace:.78,lateralOffset:4.5,design:{preset:"cengal",hullColor:"#4a230b",stripeColor:"#facc15",deckColor:"#8c4f1d",boatName:"KILAT",boatNumber:"12",flag:"terengganu"}}]},{id:"ch2-monsoon",chapterNum:2,title:"Jambatan Angkat Monsoon Sprint",subtitle:"Amber Sunset · River Currents",timeOfDay:"Sunset",recommendedBoatId:"payang",storyIntro:"The monsoon current surges under Kuala Terengganu Drawbridge! Beat veteran Pak Mat (Payang Emas) and Zul through drifting logs and turbo currents.",epilogueWin:'Pak Mat tips his songkok at the pier: "That 80cm hull cut the sunset chop better than my Payang Emas! Ready for the F1 Finale!"',epiloguePlace:'Pak Mat calls over the radio: "Solid run, but the Drawbridge straights demand Boost! Chain every turbo pad on the river."',radioLines:{start:'Tukang Wan: "Sunset swells are rising! Watch Pak Mat on the outside bend."',drawbridge:'Tukang Wan: "Under Jambatan Angkat! Open up full throttle!"',lead:'Tukang Wan: "You passed Pak Mat! Hold your lead cleanly."',finalLap:'Tukang Wan: "Last lap under the sunset towers — give it everything!"'},sky:{topColor:1846105,midColor:6047608,horizonColor:16093770,sunColor:16764026,sunDir:[-.62,.19,-.76],cloudTint:16764067,fogColor:5852526,fogDensity:.0024,hemiSky:16765619,hemiGround:3493176,sunIntensity:2.2},water:{deepColor:738140,shallowColor:1407628,skyColor:10386836,sunColor:16762493},obstacleCount:14,boostPadCount:4,rivals:[{id:"rival-pakmat",name:"Pak Mat · Payang Emas",boatId:"payang",pace:.87,lateralOffset:-4.2,design:{preset:"penambang",hullColor:"#166534",stripeColor:"#facc15",deckColor:"#fef3c7",boatName:"EMAS",boatNumber:"88",flag:"malaysia"}},{id:"rival-zul",name:"Zul · Kolek Kilat",boatId:"kolek-lincang",pace:.81,lateralOffset:4.8,design:{preset:"cengal",hullColor:"#4a230b",stripeColor:"#facc15",deckColor:"#8c4f1d",boatName:"KILAT",boatNumber:"12",flag:"terengganu"}}]},{id:"ch3-finale",chapterNum:3,title:"F1 Amerika Grand Finale",subtitle:"Twilight Harbor · SYRZY Cup",timeOfDay:"Twilight",recommendedBoatId:"liberty",storyIntro:"F1 Tunnel challenger Capt. Vance (#7) arrives at Muara Terengganu! Defend home waters under the lit Drawbridge towers to win the SYRZY Cup.",epilogueWin:'Capt. Vance salutes across the wake: "Unbelievable speed from a 4mm plywood build! The SYRZY Sungai Terengganu Cup is yours!"',epiloguePlace:'Tukang Wan radios in: "Capt. Vance’s #7 F1 Tunnel is blisteringly fast — hit every Boost pad and cut clean apexes to take 1st!"',radioLines:{start:'Tukang Wan: "Twilight finals! Capt. Vance (#7) will push hard off the start!"',drawbridge:'Tukang Wan: "Drawbridge lights blazing — use your Nitro Boost out of the turn!"',lead:'Tukang Wan: "Leading the Grand Finale! Keep it off the logs!"',finalLap:'Tukang Wan: "Final lap for the SYRZY Cup! Full speed to the Drawbridge!"'},sky:{topColor:727352,midColor:1916787,horizonColor:15107154,sunColor:16766353,sunDir:[.45,.14,-.88],cloudTint:10335715,fogColor:2111326,fogDensity:.0024,hemiSky:9224959,hemiGround:2374466,sunIntensity:1.95},water:{deepColor:537679,shallowColor:1207173,skyColor:6130628,sunColor:16765580},obstacleCount:16,boostPadCount:5,rivals:[{id:"rival-vance",name:"Capt. Vance · Liberty #7",boatId:"liberty",pace:.96,lateralOffset:-4.5,design:{preset:"bmw-m",hullColor:"#111827",stripeColor:"#e11d2e",deckColor:"#f8fafc",boatName:"VANCE",boatNumber:"7",flag:"usa"}},{id:"rival-pakmat",name:"Pak Mat · Payang Emas",boatId:"payang",pace:.88,lateralOffset:4.5,design:{preset:"penambang",hullColor:"#166534",stripeColor:"#facc15",deckColor:"#fef3c7",boatName:"EMAS",boatNumber:"88",flag:"malaysia"}},{id:"rival-zul",name:"Zul · Kolek Kilat",boatId:"kolek-lincang",pace:.82,lateralOffset:.2,design:{preset:"biru-laut",hullColor:"#0d3b66",stripeColor:"#38bdf8",deckColor:"#e2e8f0",boatName:"KILAT",boatNumber:"12",flag:"terengganu"}}]}];function Do(i){return vs.find(t=>t.id===i)||vs[0]}function cn(i){const t=document.getElementById("toast-root");if(!t)return;const e=document.createElement("div");e.className="toast-item",e.textContent=i,t.appendChild(e),window.setTimeout(()=>{e.remove()},2800)}function Kd(i){var e,n;const t=document.createElement("section");return t.className="shop-section",t.id="shop",t.innerHTML=`
    <div class="shop-head-row">
      <div>
        <div class="section-header" style="margin-bottom:4px;">
          <h2>Workshop Plan Packs</h2>
        </div>
        <div class="section-sub">Unlock 1:1 A4 printables, laser SVG/DXF files, and full build guides.</div>
      </div>
      <div class="shop-demo-note">
        <span class="badge badge-locked">Demo Mode · No Real Payment</span>
        <button type="button" class="btn btn-sm btn-ghost" id="btnDemoLockAll">Lock All</button>
        <button type="button" class="btn btn-sm btn-ghost" id="btnDemoReset">Reset Default</button>
      </div>
    </div>

    <div class="shop-grid">
      ${Oi.map(s=>{const r=Id(s.id);return`
          <article class="pack-card ${s.featured?"featured":""}" data-pack-id="${s.id}">
            <div class="pack-thumb-wrap">
              <img src="${s.previewPhoto}" alt="${s.name}" />
              <div class="pack-thumb-scrim"></div>
              <span class="pack-count-tag">${s.boatCount}</span>
              ${s.badge?`<span class="pack-best-badge">${s.badge}</span>`:""}
            </div>
            <div class="pack-body">
              <div class="pack-kicker">${s.tag}</div>
              <h3 class="pack-name">${s.name}</h3>
              <div class="pack-price">$${s.price} <small>USD</small></div>
              <p class="pack-desc">${s.description}</p>
              <button
                type="button"
                class="btn ${r?"pack-btn-unlocked":s.featured?"btn-primary":"btn-marine"}"
                data-unlock-pack="${s.id}"
                id="btn-pack-${s.id}"
                ${r?"disabled":""}
              >
                ${r?"Unlocked ✓":"Unlock (Demo)"}
              </button>
            </div>
          </article>
        `}).join("")}
    </div>
  `,t.querySelectorAll("[data-unlock-pack]").forEach(s=>{s.addEventListener("click",()=>{const r=s.getAttribute("data-unlock-pack"),o=Oi.find(a=>a.id===r);o&&bc(r)&&(cn(`${o.name} unlocked (Demo)`),i&&i())})}),(e=t.querySelector("#btnDemoLockAll"))==null||e.addEventListener("click",()=>{Fd(),cn("All packs locked for demo testing"),i&&i()}),(n=t.querySelector("#btnDemoReset"))==null||n.addEventListener("click",()=>{Ud(),cn("Reset to default (Kolek Lincang Single unlocked)"),i&&i()}),t}function jd(i){return[1,2,3].map(t=>`<span class="diff-bar ${t<=i?"filled":""}"></span>`).join("")}function Zd(i,t){var _,m,p,M,v,x,R;const e=document.createDocumentFragment(),n=wc(),s=30,r=2*Math.PI*s,o=r-n.pct/100*r,a=document.createElement("section");a.className="hero-section",a.innerHTML=`
    <div class="container">
      <div class="hero-grid">
        <div class="hero-showcase">
          <div class="hero-bg-mosaic" aria-hidden="true">
            <img class="mosaic-lead" src="./photos/payang.jpg" alt="" />
            <img src="./photos/liberty.jpg" alt="" />
            <img src="./photos/kolek-lincang.jpg" alt="" />
          </div>
          <div class="hero-scrim"></div>
          <div class="hero-content">
            <span class="hero-kicker">3-Boat Interactive Prototype · 4mm Plywood · 80cm</span>
            <h1>SYRZY RC Boat Workshop</h1>
            <p class="hero-sub">
              Inspect 3D hulls, track every build step, print 1:1 A4 templates, and cut laser SVG &amp; DXF plans.
            </p>
            <div class="hero-actions">
              <button type="button" class="btn btn-primary" id="heroExploreBtn">Explore 3 Prototype Boats</button>
              <button type="button" class="btn btn-marine" id="heroPlayBtn">Sungai Terengganu Race</button>
              <button type="button" class="btn btn-ghost" id="heroShopBtn">Shop 5 Packs</button>
            </div>
          </div>
        </div>

        <aside class="tracker-card" id="tracker">
          <div class="tracker-head">
            <div>
              <div class="tracker-kicker">Workshop Bench</div>
              <h2 class="tracker-title">Build Tracker</h2>
            </div>
            <span class="badge badge-dark mono">${n.unlockedCount}/${n.totalBoats} Unlocked</span>
          </div>

          <div class="tracker-ring-row">
            <div class="ring-wrap">
              <svg viewBox="0 0 74 74">
                <circle cx="37" cy="37" r="${s}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="6" />
                <circle
                  cx="37" cy="37" r="${s}" fill="none"
                  stroke="${n.pct===100?"#34c789":"#d4a259"}"
                  stroke-width="6"
                  stroke-linecap="round"
                  stroke-dasharray="${r.toFixed(1)}"
                  stroke-dashoffset="${o.toFixed(1)}"
                />
              </svg>
              <div class="ring-center">${n.pct}%</div>
            </div>
            <div class="tracker-stats">
              <div>
                <div class="stat-mini-label">Steps Done</div>
                <div class="stat-mini-val">${n.done} / ${n.total}</div>
              </div>
              <div>
                <div class="stat-mini-label">Active Fleet</div>
                <div class="stat-mini-val">3 / 39</div>
              </div>
              <div>
                <div class="stat-mini-label">Collections</div>
                <div class="stat-mini-val">3 Series</div>
              </div>
              <div>
                <div class="stat-mini-label">Hull Spec</div>
                <div class="stat-mini-val">80cm · 4mm</div>
              </div>
            </div>
          </div>

          <div class="tracker-bars">
            ${Ln.map(b=>{const A=gs(b.id),L=ms(b.id);return`
                <div class="tracker-boat-row" data-open-boat="${b.id}" role="button" tabindex="0">
                  <img class="tracker-thumb" src="${b.photo}" alt="${b.name}" />
                  <div class="tracker-boat-meta">
                    <div class="tracker-boat-name">
                      <span>${b.name}</span>
                      ${L?"":'<span style="color:var(--brass);font-size:11px;">Locked</span>'}
                    </div>
                    <div class="progress-track">
                      <div class="progress-fill ${A.pct===100?"complete":""}" style="width:${A.pct}%"></div>
                    </div>
                  </div>
                  <div class="tracker-step-count">${A.done}/${A.total}</div>
                </div>
              `}).join("")}
          </div>
        </aside>
      </div>
    </div>
  `,(_=a.querySelector("#heroExploreBtn"))==null||_.addEventListener("click",()=>{var b;(b=document.getElementById("fleet-section"))==null||b.scrollIntoView({behavior:"smooth"})}),(m=a.querySelector("#heroPlayBtn"))==null||m.addEventListener("click",()=>{window.location.hash="#/play"}),(p=a.querySelector("#heroShopBtn"))==null||p.addEventListener("click",()=>{var b;(b=document.getElementById("shop"))==null||b.scrollIntoView({behavior:"smooth"})}),a.querySelectorAll("[data-open-boat]").forEach(b=>{const A=()=>{window.location.hash=`#/boat/${b.getAttribute("data-open-boat")}`};b.addEventListener("click",A),b.addEventListener("keydown",L=>{(L.key==="Enter"||L.key===" ")&&(L.preventDefault(),A())})}),e.appendChild(a);const l=document.createElement("div");l.className="container";const c=document.createElement("section");c.id="fleet-section";const d=(i.search||"").trim().toLowerCase(),h=Ln.filter(b=>{const A=i.collection==="all"||b.collectionId===i.collection,L=!d||b.name.toLowerCase().includes(d)||b.fullName.toLowerCase().includes(d)||b.collection.toLowerCase().includes(d);return A&&L});c.innerHTML=`
    <div class="section-header">
      <h2>Prototype Workshop Fleet</h2>
      <span class="section-sub">Showing ${h.length} of ${Ln.length} prototype boats</span>
    </div>

    <div class="fleet-controls">
      <div class="filter-chips" role="tablist" aria-label="Filter by collection">
        ${Pd.map(b=>`
          <button
            type="button"
            class="chip-btn ${i.collection===b.id?"active":""}"
            data-filter-col="${b.id}"
            id="filter-${b.id}"
          >
            <span>${b.label}</span>
            <span class="chip-count">${b.id==="workshop23"?"23 Soon":b.count}</span>
          </button>
        `).join("")}
      </div>

      <div class="search-box">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2" />
          <path d="M16.5 16.5L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
        <input
          type="search"
          class="search-input"
          id="boatSearchInput"
          placeholder="Search boat name..."
          value="${(i.search||"").replace(/"/g,"&quot;")}"
          aria-label="Search by boat name"
        />
        ${i.search?'<button type="button" class="search-clear" id="clearSearchBtn" aria-label="Clear search">&times;</button>':""}
      </div>
    </div>

    <div class="fleet-grid" id="fleetGrid">
      ${h.length>0?h.map(b=>{const A=ms(b.id),L=gs(b.id),w=Ec(b.id);return`
                  <article class="boat-card" data-boat-card="${b.id}" id="card-${b.id}">
                    <div class="boat-card-media">
                      <img src="${b.photo}" alt="${b.fullName}" />
                      <div class="boat-media-scrim"></div>
                      <div class="boat-media-top">
                        <span class="badge badge-dark">${b.collection}</span>
                        <span class="badge ${A?"badge-unlocked":"badge-locked"}">
                          ${A?"Unlocked":"Locked · Demo"}
                        </span>
                      </div>
                      <div class="boat-media-bottom">
                        <span class="badge badge-mode">${b.modeLabel}</span>
                        <span class="badge badge-dark mono">${w?"Custom Livery":`${b.specs.a4Pages} A4 Pages`}</span>
                      </div>
                    </div>

                    <div class="boat-card-body">
                      <div class="boat-title-row">
                        <div>
                          <h3>${b.name}</h3>
                          <div class="boat-tag">${b.tag}</div>
                        </div>
                        <div class="diff-meter" title="Difficulty: ${b.difficulty}">
                          <span class="diff-bars">${jd(b.difficultyLevel)}</span>
                          <span>${b.difficulty}</span>
                        </div>
                      </div>

                      <div class="spec-strip">
                        <div>
                          <div class="spec-cell-label">Length</div>
                          <div class="spec-cell-val">${b.specs.lengthLabel}</div>
                        </div>
                        <div>
                          <div class="spec-cell-label">Beam</div>
                          <div class="spec-cell-val">${b.specs.beamMm}mm</div>
                        </div>
                        <div>
                          <div class="spec-cell-label">Material</div>
                          <div class="spec-cell-val">4mm Ply</div>
                        </div>
                        <div>
                          <div class="spec-cell-label">Build Time</div>
                          <div class="spec-cell-val">${b.buildTime}</div>
                        </div>
                      </div>

                      <div class="boat-card-footer">
                        <div class="card-progress-inline">
                          <span>Build ${L.done}/${L.total} steps · ${L.pct}%</span>
                          <div class="progress-track">
                            <div class="progress-fill ${L.pct===100?"complete":""}" style="width:${L.pct}%"></div>
                          </div>
                        </div>
                        <div style="display:flex;gap:6px;">
                          <button type="button" class="btn btn-sm btn-ghost" data-customise-boat="${b.id}">
                            Customise
                          </button>
                          <button type="button" class="btn btn-sm ${A?"btn-primary":"btn-ghost"}">
                            3D &rarr;
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                `}).join(""):i.collection==="workshop23"?`
            <div class="empty-state-card">
              <h3>Workshop 23 Collection — Rolling Out Next</h3>
              <p>This prototype starts with Kolek Lincang, Payang, and Liberty F1. All 23 Workshop patrol, tug &amp; workboat hulls are included in the Workshop 23 ($59 USD) and MEGA Bundle ($79 USD) packs.</p>
              <button type="button" class="btn btn-primary" id="emptyGoShopBtn">View Workshop 23 Pack ($59 USD)</button>
            </div>
          `:`
            <div class="empty-state-card">
              <h3>No boats match "${i.search}"</h3>
              <p>Try searching for Kolek Lincang, Payang, or Liberty.</p>
              <button type="button" class="btn btn-ghost" id="emptyResetFilterBtn">Reset Filters</button>
            </div>
          `}
    </div>
  `,c.querySelectorAll("[data-filter-col]").forEach(b=>{b.addEventListener("click",()=>{Ot.playClick(),i.collection=b.getAttribute("data-filter-col"),t()})});const f=c.querySelector("#boatSearchInput");f==null||f.addEventListener("input",b=>{i.search=b.target.value;const A=b.target.selectionStart;t();const L=document.getElementById("boatSearchInput");L&&(L.focus(),typeof A=="number"&&L.setSelectionRange(A,A))}),(M=c.querySelector("#clearSearchBtn"))==null||M.addEventListener("click",()=>{i.search="",t()}),(v=c.querySelector("#emptyResetFilterBtn"))==null||v.addEventListener("click",()=>{i.collection="all",i.search="",t()}),(x=c.querySelector("#emptyGoShopBtn"))==null||x.addEventListener("click",()=>{var b;(b=document.getElementById("shop"))==null||b.scrollIntoView({behavior:"smooth"})}),c.querySelectorAll("[data-boat-card]").forEach(b=>{b.addEventListener("click",A=>{Ot.playClick();const L=A.target.closest("[data-customise-boat]");L?window.location.hash=`#/boat/${L.getAttribute("data-customise-boat")}/customise`:window.location.hash=`#/boat/${b.getAttribute("data-boat-card")}`})}),l.appendChild(c);const u=Yd(),g=document.createElement("section");return g.className="home-race-banner",g.id="race-banner",g.innerHTML=`
    <div class="home-race-copy">
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px;">
        <span class="hero-kicker" style="margin:0;">3-Chapter Story Campaign &middot; Web Audio &amp; GLSL Water</span>
        <span class="badge badge-dark mono">${u}/3 Cups Won</span>
      </div>
      <h2>Sungai Terengganu Race</h2>
      <p>Outrun Tukang Wan’s Pulau Duyong rivals past Jambatan Angkat across Dawn, Sunset, and Twilight heats with live Nitro Boost and engine sound.</p>
      <div class="home-chapters-pills">
        ${vs.map(b=>{const A=Ca(b.id);return`
            <button type="button" class="home-chapter-pill" data-home-chapter="${b.id}">
              <span class="mono" style="color:var(--brass);">Ch ${b.chapterNum}</span>
              <span>${b.title}</span>
              ${A?`<span style="color:var(--emerald);font-weight:700;">#${A.rank}</span>`:""}
            </button>
          `}).join("")}
      </div>
      <div class="home-race-actions" style="margin-top:14px;">
        <button type="button" class="btn btn-marine" id="bannerPlayRaceBtn">Play Sungai Terengganu Race &rarr;</button>
      </div>
    </div>
    <div class="home-race-thumbs" aria-hidden="true">
      <img src="./photos/kolek-lincang.jpg" alt="" />
      <img src="./photos/payang.jpg" alt="" />
      <img src="./photos/liberty.jpg" alt="" />
    </div>
  `,(R=g.querySelector("#bannerPlayRaceBtn"))==null||R.addEventListener("click",()=>{Ot.playClick(),window.location.hash="#/play"}),g.querySelectorAll("[data-home-chapter]").forEach(b=>{b.addEventListener("click",()=>{Ot.playClick(),Lo(b.getAttribute("data-home-chapter")),window.location.hash="#/play"})}),l.appendChild(g),l.appendChild(Kd(t)),e.appendChild(l),e}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ra="175",Bi={ROTATE:0,DOLLY:1,PAN:2},Fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Jd=0,sl=1,Qd=2,Ac=1,th=2,An=3,Xn=0,He=1,ye=2,Wn=0,zi=1,rl=2,ol=3,al=4,eh=5,oi=100,nh=101,ih=102,sh=103,rh=104,oh=200,ah=201,lh=202,ch=203,Io=204,No=205,dh=206,hh=207,uh=208,fh=209,ph=210,mh=211,gh=212,vh=213,_h=214,Uo=0,Fo=1,ko=2,Vi=3,Oo=4,Bo=5,zo=6,Ho=7,Cc=0,xh=1,yh=2,$n=0,Sh=1,Mh=2,bh=3,Pa=4,wh=5,Eh=6,Th=7,Rc=300,Gi=301,Wi=302,Vo=303,Go=304,Rr=306,_s=1e3,ci=1001,Wo=1002,un=1003,Ah=1004,Ns=1005,mn=1006,Or=1007,di=1008,In=1009,Pc=1010,Lc=1011,xs=1012,La=1013,fi=1014,Rn=1015,As=1016,Da=1017,Ia=1018,ys=1020,Dc=35902,Ic=1021,Nc=1022,hn=1023,Uc=1024,Fc=1025,Ss=1026,Ms=1027,kc=1028,Na=1029,Oc=1030,Ua=1031,Fa=1033,hr=33776,ur=33777,fr=33778,pr=33779,$o=35840,qo=35841,Xo=35842,Yo=35843,Ko=36196,jo=37492,Zo=37496,Jo=37808,Qo=37809,ta=37810,ea=37811,na=37812,ia=37813,sa=37814,ra=37815,oa=37816,aa=37817,la=37818,ca=37819,da=37820,ha=37821,mr=36492,ua=36494,fa=36495,Bc=36283,pa=36284,ma=36285,ga=36286,Ch=3200,Rh=3201,zc=0,Ph=1,Cn="",Je="srgb",$i="srgb-linear",yr="linear",he="srgb",Si=7680,ll=519,Lh=512,Dh=513,Ih=514,Hc=515,Nh=516,Uh=517,Fh=518,kh=519,cl=35044,dl="300 es",Pn=2e3,Sr=2001;class vi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gr=Math.PI/180,va=180/Math.PI;function Ki(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function Oh(i,t){return(i%t+t)%t}function Br(i,t,e){return(1-e)*i+e*t}function es(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Bh={DEG2RAD:gr};class _t{constructor(t=0,e=0){_t.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(t,e,n,s,r,o,a,l,c){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],h=n[7],f=n[2],u=n[5],g=n[8],_=s[0],m=s[3],p=s[6],M=s[1],v=s[4],x=s[7],R=s[2],b=s[5],A=s[8];return r[0]=o*_+a*M+l*R,r[3]=o*m+a*v+l*b,r[6]=o*p+a*x+l*A,r[1]=c*_+d*M+h*R,r[4]=c*m+d*v+h*b,r[7]=c*p+d*x+h*A,r[2]=f*_+u*M+g*R,r[5]=f*m+u*v+g*b,r[8]=f*p+u*x+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=d*o-a*c,f=a*l-d*r,u=c*r-o*l,g=e*h+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*c-d*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(d*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zr.makeScale(t,e)),this}rotate(t){return this.premultiply(zr.makeRotation(-t)),this}translate(t,e){return this.premultiply(zr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const zr=new Jt;function Vc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zh(){const i=Mr("canvas");return i.style.display="block",i}const hl={};function vr(i){i in hl||(hl[i]=!0,console.warn(i))}function Hh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Vh(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Gh(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ul=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fl=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wh(){const i={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===he&&(s.r=Dn(s.r),s.g=Dn(s.g),s.b=Dn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cn?yr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$i]:{primaries:t,whitePoint:n,transfer:yr,toXYZ:ul,fromXYZ:fl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:he,toXYZ:ul,fromXYZ:fl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}const oe=Wh();function Dn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Mi;class $h{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Mi===void 0&&(Mi=Mr("canvas")),Mi.width=t.width,Mi.height=t.height;const s=Mi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Mi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Mr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Dn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Dn(e[n]/255)*255):e[n]=Dn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let qh=0;class ka{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=Ki(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Hr(s[o].image)):r.push(Hr(s[o]))}else r=Hr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Hr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$h.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xh=0;class We extends vi{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,n=ci,s=ci,r=mn,o=di,a=hn,l=In,c=We.DEFAULT_ANISOTROPY,d=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=Ki(),this.name="",this.source=new ka(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _s:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case Wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _s:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case Wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=Rc;We.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,s=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],d=l[4],h=l[8],f=l[1],u=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(d-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,x=(u+1)/2,R=(p+1)/2,b=(d+f)/4,A=(h+_)/4,L=(g+m)/4;return v>x&&v>R?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=b/n,r=A/n):x>R?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=b/s,r=L/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=L/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(f-d)*(f-d));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-_)/M,this.z=(f-d)/M,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yh extends vi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new We(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ka(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pi extends Yh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Gc extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kh extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],h=n[s+3];const f=r[o+0],u=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==f||c!==u||d!==g){let m=1-a;const p=l*f+c*u+d*g+h*_,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const R=Math.sqrt(v),b=Math.atan2(R,p*M);m=Math.sin(m*b)/R,a=Math.sin(a*b)/R}const x=a*M;if(l=l*m+f*x,c=c*m+u*x,d=d*m+g*x,h=h*m+_*x,m===1-a){const R=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=R,c*=R,d*=R,h*=R}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],h=r[o],f=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+d*h+l*u-c*f,t[e+1]=l*g+d*f+c*h-a*u,t[e+2]=c*g+d*u+a*f-l*h,t[e+3]=d*g-a*h-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),h=a(r/2),f=l(n/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*d*h+c*u*g,this._y=c*u*h-f*d*g,this._z=c*d*g+f*u*h,this._w=c*d*h-f*u*g;break;case"YXZ":this._x=f*d*h+c*u*g,this._y=c*u*h-f*d*g,this._z=c*d*g-f*u*h,this._w=c*d*h+f*u*g;break;case"ZXY":this._x=f*d*h-c*u*g,this._y=c*u*h+f*d*g,this._z=c*d*g+f*u*h,this._w=c*d*h-f*u*g;break;case"ZYX":this._x=f*d*h-c*u*g,this._y=c*u*h+f*d*g,this._z=c*d*g-f*u*h,this._w=c*d*h+f*u*g;break;case"YZX":this._x=f*d*h+c*u*g,this._y=c*u*h+f*d*g,this._z=c*d*g-f*u*h,this._w=c*d*h-f*u*g;break;case"XZY":this._x=f*d*h-c*u*g,this._y=c*u*h-f*d*g,this._z=c*d*g+f*u*h,this._w=c*d*h+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],d=e[6],h=e[10],f=n+a+h;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(d-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>h){const u=2*Math.sqrt(1+n-a-h);this._w=(d-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>h){const u=2*Math.sqrt(1+a-n-h);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+d)/u}else{const u=2*Math.sqrt(1+h-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-e)*d)/c,f=Math.sin(e*d)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,n=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),d=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*d,this.y=n+l*d+a*c-r*h,this.z=s+l*h+r*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vr.copy(this).projectOnVector(t),this.sub(Vr)}reflect(t){return this.sub(Vr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vr=new C,pl=new mi;class Cs{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,on):on.fromBufferAttribute(r,o),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Us.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Us.copy(n.boundingBox)),Us.applyMatrix4(t.matrixWorld),this.union(Us)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ns),Fs.subVectors(this.max,ns),bi.subVectors(t.a,ns),wi.subVectors(t.b,ns),Ei.subVectors(t.c,ns),Nn.subVectors(wi,bi),Un.subVectors(Ei,wi),Jn.subVectors(bi,Ei);let e=[0,-Nn.z,Nn.y,0,-Un.z,Un.y,0,-Jn.z,Jn.y,Nn.z,0,-Nn.x,Un.z,0,-Un.x,Jn.z,0,-Jn.x,-Nn.y,Nn.x,0,-Un.y,Un.x,0,-Jn.y,Jn.x,0];return!Gr(e,bi,wi,Ei,Fs)||(e=[1,0,0,0,1,0,0,0,1],!Gr(e,bi,wi,Ei,Fs))?!1:(ks.crossVectors(Nn,Un),e=[ks.x,ks.y,ks.z],Gr(e,bi,wi,Ei,Fs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Mn=[new C,new C,new C,new C,new C,new C,new C,new C],on=new C,Us=new Cs,bi=new C,wi=new C,Ei=new C,Nn=new C,Un=new C,Jn=new C,ns=new C,Fs=new C,ks=new C,Qn=new C;function Gr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qn.fromArray(i,r);const a=s.x*Math.abs(Qn.x)+s.y*Math.abs(Qn.y)+s.z*Math.abs(Qn.z),l=t.dot(Qn),c=e.dot(Qn),d=n.dot(Qn);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const jh=new Cs,is=new C,Wr=new C;class Rs{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):jh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;is.subVectors(t,this.center);const e=is.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(is,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(is.copy(t.center).add(Wr)),this.expandByPoint(is.copy(t.center).sub(Wr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bn=new C,$r=new C,Os=new C,Fn=new C,qr=new C,Bs=new C,Xr=new C;class Pr{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$r.copy(t).add(e).multiplyScalar(.5),Os.copy(e).sub(t).normalize(),Fn.copy(this.origin).sub($r);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Os),a=Fn.dot(this.direction),l=-Fn.dot(Os),c=Fn.lengthSq(),d=Math.abs(1-o*o);let h,f,u,g;if(d>0)if(h=o*l-a,f=o*a-l,g=r*d,h>=0)if(f>=-g)if(f<=g){const _=1/d;h*=_,f*=_,u=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),u=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),u=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),u=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),u=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),u=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy($r).addScaledVector(Os,f),u}intersectSphere(t,e){bn.subVectors(t.center,this.origin);const n=bn.dot(this.direction),s=bn.dot(bn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),d>=0?(r=(t.min.y-f.y)*d,o=(t.max.y-f.y)*d):(r=(t.max.y-f.y)*d,o=(t.min.y-f.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,n,s,r){qr.subVectors(e,t),Bs.subVectors(n,t),Xr.crossVectors(qr,Bs);let o=this.direction.dot(Xr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fn.subVectors(this.origin,t);const l=a*this.direction.dot(Bs.crossVectors(Fn,Bs));if(l<0)return null;const c=a*this.direction.dot(qr.cross(Fn));if(c<0||l+c>o)return null;const d=-a*Fn.dot(Xr);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,n,s,r,o,a,l,c,d,h,f,u,g,_,m){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,d,h,f,u,g,_,m)}set(t,e,n,s,r,o,a,l,c,d,h,f,u,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=d,p[10]=h,p[14]=f,p[3]=u,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ti.setFromMatrixColumn(t,0).length(),r=1/Ti.setFromMatrixColumn(t,1).length(),o=1/Ti.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*d,u=o*h,g=a*d,_=a*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=u+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*d,u=l*h,g=c*d,_=c*h;e[0]=f+_*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*h,e[5]=o*d,e[9]=-a,e[2]=u*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*d,u=l*h,g=c*d,_=c*h;e[0]=f-_*a,e[4]=-o*h,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*d,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*d,u=o*h,g=a*d,_=a*h;e[0]=l*d,e[4]=g*c-u,e[8]=f*c+_,e[1]=l*h,e[5]=_*c+f,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,u=o*c,g=a*l,_=a*c;e[0]=l*d,e[4]=_-f*h,e[8]=g*h+u,e[1]=h,e[5]=o*d,e[9]=-a*d,e[2]=-c*d,e[6]=u*h+g,e[10]=f-_*h}else if(t.order==="XZY"){const f=o*l,u=o*c,g=a*l,_=a*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=f*h+_,e[5]=o*d,e[9]=u*h-g,e[2]=g*h-u,e[6]=a*d,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zh,t,Jh)}lookAt(t,e,n){const s=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),kn.crossVectors(n,je),kn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),kn.crossVectors(n,je)),kn.normalize(),zs.crossVectors(je,kn),s[0]=kn.x,s[4]=zs.x,s[8]=je.x,s[1]=kn.y,s[5]=zs.y,s[9]=je.y,s[2]=kn.z,s[6]=zs.z,s[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],h=n[5],f=n[9],u=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],v=n[7],x=n[11],R=n[15],b=s[0],A=s[4],L=s[8],w=s[12],y=s[1],D=s[5],B=s[9],G=s[13],K=s[2],V=s[6],k=s[10],U=s[14],z=s[3],Y=s[7],et=s[11],ot=s[15];return r[0]=o*b+a*y+l*K+c*z,r[4]=o*A+a*D+l*V+c*Y,r[8]=o*L+a*B+l*k+c*et,r[12]=o*w+a*G+l*U+c*ot,r[1]=d*b+h*y+f*K+u*z,r[5]=d*A+h*D+f*V+u*Y,r[9]=d*L+h*B+f*k+u*et,r[13]=d*w+h*G+f*U+u*ot,r[2]=g*b+_*y+m*K+p*z,r[6]=g*A+_*D+m*V+p*Y,r[10]=g*L+_*B+m*k+p*et,r[14]=g*w+_*G+m*U+p*ot,r[3]=M*b+v*y+x*K+R*z,r[7]=M*A+v*D+x*V+R*Y,r[11]=M*L+v*B+x*k+R*et,r[15]=M*w+v*G+x*U+R*ot,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],d=t[2],h=t[6],f=t[10],u=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*h-s*c*h-r*a*f+n*c*f+s*a*u-n*l*u)+_*(+e*l*u-e*c*f+r*o*f-s*o*u+s*c*d-r*l*d)+m*(+e*c*h-e*a*u-r*o*h+n*o*u+r*a*d-n*c*d)+p*(-s*a*d-e*l*h+e*a*f+s*o*h-n*o*f+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=t[9],f=t[10],u=t[11],g=t[12],_=t[13],m=t[14],p=t[15],M=h*m*c-_*f*c+_*l*u-a*m*u-h*l*p+a*f*p,v=g*f*c-d*m*c-g*l*u+o*m*u+d*l*p-o*f*p,x=d*_*c-g*h*c+g*a*u-o*_*u-d*a*p+o*h*p,R=g*h*l-d*_*l-g*a*f+o*_*f+d*a*m-o*h*m,b=e*M+n*v+s*x+r*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return t[0]=M*A,t[1]=(_*f*r-h*m*r-_*s*u+n*m*u+h*s*p-n*f*p)*A,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*A,t[3]=(h*l*r-a*f*r-h*s*c+n*f*c+a*s*u-n*l*u)*A,t[4]=v*A,t[5]=(d*m*r-g*f*r+g*s*u-e*m*u-d*s*p+e*f*p)*A,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*A,t[7]=(o*f*r-d*l*r+d*s*c-e*f*c-o*s*u+e*l*u)*A,t[8]=x*A,t[9]=(g*h*r-d*_*r-g*n*u+e*_*u+d*n*p-e*h*p)*A,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*A,t[11]=(d*a*r-o*h*r-d*n*c+e*h*c+o*n*u-e*a*u)*A,t[12]=R*A,t[13]=(d*_*s-g*h*s+g*n*f-e*_*f-d*n*m+e*h*m)*A,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*A,t[15]=(o*h*s-d*a*s+d*n*l-e*h*l-o*n*f+e*a*f)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,d=o+o,h=a+a,f=r*c,u=r*d,g=r*h,_=o*d,m=o*h,p=a*h,M=l*c,v=l*d,x=l*h,R=n.x,b=n.y,A=n.z;return s[0]=(1-(_+p))*R,s[1]=(u+x)*R,s[2]=(g-v)*R,s[3]=0,s[4]=(u-x)*b,s[5]=(1-(f+p))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(g+v)*A,s[9]=(m-M)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ti.set(s[0],s[1],s[2]).length();const o=Ti.set(s[4],s[5],s[6]).length(),a=Ti.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],an.copy(this);const c=1/r,d=1/o,h=1/a;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=d,an.elements[5]*=d,an.elements[6]*=d,an.elements[8]*=h,an.elements[9]*=h,an.elements[10]*=h,e.setFromRotationMatrix(an),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Pn){const l=this.elements,c=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s);let u,g;if(a===Pn)u=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Sr)u=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Pn){const l=this.elements,c=1/(e-t),d=1/(n-s),h=1/(o-r),f=(e+t)*c,u=(n+s)*d;let g,_;if(a===Pn)g=(o+r)*h,_=-2*h;else if(a===Sr)g=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ti=new C,an=new ge,Zh=new C(0,0,0),Jh=new C(1,1,1),kn=new C,zs=new C,je=new C,ml=new ge,gl=new mi;class gn{constructor(t=0,e=0,n=0,s=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],h=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ml.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ml,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gl.setFromEuler(this),this.setFromQuaternion(gl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class Wc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Qh=0;const vl=new C,Ai=new mi,wn=new ge,Hs=new C,ss=new C,tu=new C,eu=new mi,_l=new C(1,0,0),xl=new C(0,1,0),yl=new C(0,0,1),Sl={type:"added"},nu={type:"removed"},Ci={type:"childadded",child:null},Yr={type:"childremoved",child:null};class De extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=De.DEFAULT_UP.clone();const t=new C,e=new gn,n=new mi,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new Jt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=De.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.premultiply(Ai),this}rotateX(t){return this.rotateOnAxis(_l,t)}rotateY(t){return this.rotateOnAxis(xl,t)}rotateZ(t){return this.rotateOnAxis(yl,t)}translateOnAxis(t,e){return vl.copy(t).applyQuaternion(this.quaternion),this.position.add(vl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_l,t)}translateY(t){return this.translateOnAxis(xl,t)}translateZ(t){return this.translateOnAxis(yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Hs.copy(t):Hs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(ss,Hs,this.up):wn.lookAt(Hs,ss,this.up),this.quaternion.setFromRotationMatrix(wn),s&&(wn.extractRotation(s.matrixWorld),Ai.setFromRotationMatrix(wn),this.quaternion.premultiply(Ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sl),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nu),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sl),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,t,tu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,eu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),h=o(t.shapes),f=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}De.DEFAULT_UP=new C(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new C,En=new C,Kr=new C,Tn=new C,Ri=new C,Pi=new C,Ml=new C,jr=new C,Zr=new C,Jr=new C,Qr=new fe,to=new fe,eo=new fe;class dn{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ln.subVectors(t,e),s.cross(ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ln.subVectors(s,e),En.subVectors(n,e),Kr.subVectors(t,e);const o=ln.dot(ln),a=ln.dot(En),l=ln.dot(Kr),c=En.dot(En),d=En.dot(Kr),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,u=(c*l-a*d)*f,g=(o*d-a*l)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Tn.x),l.addScaledVector(o,Tn.y),l.addScaledVector(a,Tn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Qr.setScalar(0),to.setScalar(0),eo.setScalar(0),Qr.fromBufferAttribute(t,e),to.fromBufferAttribute(t,n),eo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qr,r.x),o.addScaledVector(to,r.y),o.addScaledVector(eo,r.z),o}static isFrontFacing(t,e,n,s){return ln.subVectors(n,e),En.subVectors(t,e),ln.cross(En).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),En.subVectors(this.a,this.b),ln.cross(En).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return dn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ri.subVectors(s,n),Pi.subVectors(r,n),jr.subVectors(t,n);const l=Ri.dot(jr),c=Pi.dot(jr);if(l<=0&&c<=0)return e.copy(n);Zr.subVectors(t,s);const d=Ri.dot(Zr),h=Pi.dot(Zr);if(d>=0&&h<=d)return e.copy(s);const f=l*h-d*c;if(f<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(Ri,o);Jr.subVectors(t,r);const u=Ri.dot(Jr),g=Pi.dot(Jr);if(g>=0&&u<=g)return e.copy(r);const _=u*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Pi,a);const m=d*g-u*h;if(m<=0&&h-d>=0&&u-g>=0)return Ml.subVectors(r,s),a=(h-d)/(h-d+(u-g)),e.copy(s).addScaledVector(Ml,a);const p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(Ri,o).addScaledVector(Pi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function no(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Nt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Oh(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=no(o,r,t+1/3),this.g=no(o,r,t),this.b=no(o,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){const n=$c[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Dn(t.r),this.g=Dn(t.g),this.b=Dn(t.b),this}copyLinearToSRGB(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return oe.fromWorkingColorSpace(Be.copy(this),t),Math.round(Qt(Be.r*255,0,255))*65536+Math.round(Qt(Be.g*255,0,255))*256+Math.round(Qt(Be.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(Be.copy(this),e);const n=Be.r,s=Be.g,r=Be.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=d<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Je){oe.fromWorkingColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,s=Be.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(On),this.setHSL(On.h+t,On.s+e,On.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(On),t.getHSL(Vs);const n=Br(On.h,Vs.h,e),s=Br(On.s,Vs.s,e),r=Br(On.l,Vs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new Nt;Nt.NAMES=$c;let iu=0;class _i extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=zi,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Io,this.blendDst=No,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Io&&(n.blendSrc=this.blendSrc),this.blendDst!==No&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ui extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new C,Gs=new _t;let su=0;class Fe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:su++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cl,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gs.fromBufferAttribute(this,e),Gs.applyMatrix3(t),this.setXY(e,Gs.x,Gs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=es(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=es(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=es(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=es(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=es(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==cl&&(t.usage=this.usage),t}}class qc extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Xc extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ru=0;const nn=new ge,io=new De,Li=new C,Ze=new Cs,rs=new Cs,Ue=new C;class _e extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vc(t)?Xc:qc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return io.lookAt(t),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];rs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(Ze.min,rs.min),Ze.expandByPoint(Ue),Ue.addVectors(Ze.max,rs.max),Ze.expandByPoint(Ue)):(Ze.expandByPoint(rs.min),Ze.expandByPoint(rs.max))}Ze.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Ue.fromBufferAttribute(a,c),l&&(Li.fromBufferAttribute(t,c),Ue.add(Li)),s=Math.max(s,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new C,l[L]=new C;const c=new C,d=new C,h=new C,f=new _t,u=new _t,g=new _t,_=new C,m=new C;function p(L,w,y){c.fromBufferAttribute(n,L),d.fromBufferAttribute(n,w),h.fromBufferAttribute(n,y),f.fromBufferAttribute(r,L),u.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),d.sub(c),h.sub(c),u.sub(f),g.sub(f);const D=1/(u.x*g.y-g.x*u.y);isFinite(D)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(h,-u.y).multiplyScalar(D),m.copy(h).multiplyScalar(u.x).addScaledVector(d,-g.x).multiplyScalar(D),a[L].add(_),a[w].add(_),a[y].add(_),l[L].add(m),l[w].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,w=M.length;L<w;++L){const y=M[L],D=y.start,B=y.count;for(let G=D,K=D+B;G<K;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const v=new C,x=new C,R=new C,b=new C;function A(L){R.fromBufferAttribute(s,L),b.copy(R);const w=a[L];v.copy(w),v.sub(R.multiplyScalar(R.dot(w))).normalize(),x.crossVectors(b,w);const D=x.dot(l[L])<0?-1:1;o.setXYZW(L,v.x,v.y,v.z,D)}for(let L=0,w=M.length;L<w;++L){const y=M[L],D=y.start,B=y.count;for(let G=D,K=D+B;G<K;G+=3)A(t.getX(G+0)),A(t.getX(G+1)),A(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,d=new C,h=new C;if(t)for(let f=0,u=t.count;f<u;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(d),l.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,h=a.normalized,f=new c.constructor(l.length*d);let u=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*d;for(let p=0;p<d;p++)f[g++]=c[u++]}return new Fe(f,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,h=c.length;d<h;d++){const f=c[d],u=t(f,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,f=c.length;h<f;h++){const u=c[h];d.push(u.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const r=t.morphAttributes;for(const c in r){const d=[],h=r[c];for(let f=0,u=h.length;f<u;f++)d.push(h[f].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,d=o.length;c<d;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bl=new ge,ti=new Pr,Ws=new Rs,wl=new C,$s=new C,qs=new C,Xs=new C,so=new C,Ys=new C,El=new C,Ks=new C;class rt extends De{constructor(t=new _e,e=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ys.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],h=r[l];d!==0&&(so.fromBufferAttribute(h,t),o?Ys.addScaledVector(so,d):Ys.addScaledVector(so.sub(e),d))}e.add(Ys)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(r),ti.copy(t.ray).recast(t.near),!(Ws.containsPoint(ti.origin)===!1&&(ti.intersectSphere(Ws,wl)===null||ti.origin.distanceToSquared(wl)>(t.far-t.near)**2))&&(bl.copy(r).invert(),ti.copy(t.ray).applyMatrix4(bl),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ti)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],M=Math.max(m.start,u.start),v=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let x=M,R=v;x<R;x+=3){const b=a.getX(x),A=a.getX(x+1),L=a.getX(x+2);s=js(this,p,t,n,c,d,h,b,A,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){const M=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=js(this,o,t,n,c,d,h,M,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],M=Math.max(m.start,u.start),v=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let x=M,R=v;x<R;x+=3){const b=x,A=x+1,L=x+2;s=js(this,p,t,n,c,d,h,b,A,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){const M=m,v=m+1,x=m+2;s=js(this,o,t,n,c,d,h,M,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function ou(i,t,e,n,s,r,o,a){let l;if(t.side===He?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Xn,a),l===null)return null;Ks.copy(a),Ks.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ks);return c<e.near||c>e.far?null:{distance:c,point:Ks.clone(),object:i}}function js(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,$s),i.getVertexPosition(l,qs),i.getVertexPosition(c,Xs);const d=ou(i,t,e,n,$s,qs,Xs,El);if(d){const h=new C;dn.getBarycoord(El,$s,qs,Xs,h),s&&(d.uv=dn.getInterpolatedAttribute(s,a,l,c,h,new _t)),r&&(d.uv1=dn.getInterpolatedAttribute(r,a,l,c,h,new _t)),o&&(d.normal=dn.getInterpolatedAttribute(o,a,l,c,h,new C),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new C,materialIndex:0};dn.getNormal($s,qs,Xs,f.normal),d.face=f,d.barycoord=h}return d}class Kt extends _e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],h=[];let f=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(h,2));function g(_,m,p,M,v,x,R,b,A,L,w){const y=x/A,D=R/L,B=x/2,G=R/2,K=b/2,V=A+1,k=L+1;let U=0,z=0;const Y=new C;for(let et=0;et<k;et++){const ot=et*D-G;for(let xt=0;xt<V;xt++){const Lt=xt*y-B;Y[_]=Lt*M,Y[m]=ot*v,Y[p]=K,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[p]=b>0?1:-1,d.push(Y.x,Y.y,Y.z),h.push(xt/A),h.push(1-et/L),U+=1}}for(let et=0;et<L;et++)for(let ot=0;ot<A;ot++){const xt=f+ot+V*et,Lt=f+ot+V*(et+1),Q=f+(ot+1)+V*(et+1),st=f+(ot+1)+V*et;l.push(xt,Lt,st),l.push(Lt,Q,st),z+=6}a.addGroup(u,z,w),u+=z,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function qi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ge(i){const t={};for(let e=0;e<i.length;e++){const n=qi(i[e]);for(const s in n)t[s]=n[s]}return t}function au(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const lu={clone:qi,merge:Ge};var cu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,du=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vn extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cu,this.fragmentShader=du,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qi(t.uniforms),this.uniformsGroups=au(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Kc extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Pn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bn=new C,Tl=new _t,Al=new _t;class Ye extends Kc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return va*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z)}getViewSize(t,e){return this.getViewBounds(t,Tl,Al),e.subVectors(Al,Tl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(gr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Di=-90,Ii=1;class hu extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ye(Di,Ii,t,e);s.layers=this.layers,this.add(s);const r=new Ye(Di,Ii,t,e);r.layers=this.layers,this.add(r);const o=new Ye(Di,Ii,t,e);o.layers=this.layers,this.add(o);const a=new Ye(Di,Ii,t,e);a.layers=this.layers,this.add(a);const l=new Ye(Di,Ii,t,e);l.layers=this.layers,this.add(l);const c=new Ye(Di,Ii,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(h,f,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class jc extends We{constructor(t=[],e=Gi,n,s,r,o,a,l,c,d){super(t,e,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class uu extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kt(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:Wn});r.uniforms.tEquirect.value=e;const o=new rt(s,r),a=e.minFilter;return e.minFilter===di&&(e.minFilter=mn),new hu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class pe extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fu={type:"move"};class ro{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=d.position.distanceTo(h.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fu)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Oa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new Oa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ba extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const oo=new C,pu=new C,mu=new Jt;class zn{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=oo.subVectors(n,e).cross(pu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(oo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||mu.getNormalMatrix(t),s=this.coplanarPoint(oo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ei=new Rs,Zs=new C;class za{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,o=new zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],d=s[5],h=s[6],f=s[7],u=s[8],g=s[9],_=s[10],m=s[11],p=s[12],M=s[13],v=s[14],x=s[15];if(n[0].setComponents(l-r,f-c,m-u,x-p).normalize(),n[1].setComponents(l+r,f+c,m+u,x+p).normalize(),n[2].setComponents(l+o,f+d,m+g,x+M).normalize(),n[3].setComponents(l-o,f-d,m-g,x-M).normalize(),n[4].setComponents(l-a,f-h,m-_,x-v).normalize(),e===Pn)n[5].setComponents(l+a,f+h,m+_,x+v).normalize();else if(e===Sr)n[5].setComponents(a,h,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(t){return ei.center.set(0,0,0),ei.radius=.7071067811865476,ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Zs.x=s.normal.x>0?t.max.x:t.min.x,Zs.y=s.normal.y>0?t.max.y:t.min.y,Zs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zc extends _i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const br=new C,wr=new C,Cl=new ge,os=new Pr,Js=new Rs,ao=new C,Rl=new C;class gu extends De{constructor(t=new _e,e=new Zc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)br.fromBufferAttribute(e,s-1),wr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=br.distanceTo(wr);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(s),Js.radius+=r,t.ray.intersectsSphere(Js)===!1)return;Cl.copy(s).invert(),os.copy(t.ray).applyMatrix4(Cl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){const u=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=u,m=g-1;_<m;_+=c){const p=d.getX(_),M=d.getX(_+1),v=Qs(this,t,os,l,p,M,_);v&&e.push(v)}if(this.isLineLoop){const _=d.getX(g-1),m=d.getX(u),p=Qs(this,t,os,l,_,m,g-1);p&&e.push(p)}}else{const u=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=u,m=g-1;_<m;_+=c){const p=Qs(this,t,os,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=Qs(this,t,os,l,g-1,u,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Qs(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(br.fromBufferAttribute(a,s),wr.fromBufferAttribute(a,r),e.distanceSqToSegment(br,wr,ao,Rl)>n)return;ao.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ao);if(!(c<t.near||c>t.far))return{distance:c,point:Rl.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Pl=new C,Ll=new C;class vu extends gu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Pl.fromBufferAttribute(e,s),Ll.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pl.distanceTo(Ll);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Jc extends _i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Dl=new ge,_a=new Pr,tr=new Rs,er=new C;class _u extends De{constructor(t=new _e,e=new Jc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere),tr.applyMatrix4(s),tr.radius+=r,t.ray.intersectsSphere(tr)===!1)return;Dl.copy(s).invert(),_a.copy(t.ray).applyMatrix4(Dl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let g=f,_=u;g<_;g++){const m=c.getX(g);er.fromBufferAttribute(h,m),Il(er,m,l,s,t,e,this)}}else{const f=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let g=f,_=u;g<_;g++)er.fromBufferAttribute(h,g),Il(er,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Il(i,t,e,n,s,r,o){const a=_a.distanceSqToPoint(i);if(a<e){const l=new C;_a.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class xu extends We{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qc extends We{constructor(t,e,n=fi,s,r,o,a=un,l=un,c,d=Ss){if(d!==Ss&&d!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ka(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class xn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const d=n[s],f=n[s+1]-d,u=(o-d)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new _t:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new C,s=[],r=[],o=[],a=new C,l=new ge;for(let u=0;u<=t;u++){const g=u/t;s[u]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Qt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Qt(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ha extends xn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*d-u*h+this.aX,c=f*h+u*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class yu extends Ha{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Va(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,h){let f=(o-r)/c-(a-r)/(c+d)+(a-o)/d,u=(a-o)/d-(l-o)/(d+h)+(l-a)/h;f*=d,u*=d,s(o,a,f,u)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const nr=new C,lo=new Va,co=new Va,ho=new Va;class hi extends xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%r]:(nr.subVectors(s[0],s[1]).add(s[0]),c=nr);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(nr.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=nr),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),u),_=Math.pow(h.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(d),u);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),lo.initNonuniformCatmullRom(c.x,h.x,f.x,d.x,g,_,m),co.initNonuniformCatmullRom(c.y,h.y,f.y,d.y,g,_,m),ho.initNonuniformCatmullRom(c.z,h.z,f.z,d.z,g,_,m)}else this.curveType==="catmullrom"&&(lo.initCatmullRom(c.x,h.x,f.x,d.x,this.tension),co.initCatmullRom(c.y,h.y,f.y,d.y,this.tension),ho.initCatmullRom(c.z,h.z,f.z,d.z,this.tension));return n.set(lo.calc(l),co.calc(l),ho.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Nl(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Su(i,t){const e=1-i;return e*e*t}function Mu(i,t){return 2*(1-i)*i*t}function bu(i,t){return i*i*t}function us(i,t,e,n){return Su(i,t)+Mu(i,e)+bu(i,n)}function wu(i,t){const e=1-i;return e*e*e*t}function Eu(i,t){const e=1-i;return 3*e*e*i*t}function Tu(i,t){return 3*(1-i)*i*i*t}function Au(i,t){return i*i*i*t}function fs(i,t,e,n,s){return wu(i,t)+Eu(i,e)+Tu(i,n)+Au(i,s)}class td extends xn{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fs(t,s.x,r.x,o.x,a.x),fs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Cu extends xn{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fs(t,s.x,r.x,o.x,a.x),fs(t,s.y,r.y,o.y,a.y),fs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ed extends xn{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nd extends xn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class id extends xn{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(us(t,s.x,r.x,o.x),us(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sd extends xn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(us(t,s.x,r.x,o.x),us(t,s.y,r.y,o.y),us(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rd extends xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],d=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Nl(a,l.x,c.x,d.x,h.x),Nl(a,l.y,c.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new _t().fromArray(s))}return this}}var Er=Object.freeze({__proto__:null,ArcCurve:yu,CatmullRomCurve3:hi,CubicBezierCurve:td,CubicBezierCurve3:Cu,EllipseCurve:Ha,LineCurve:ed,LineCurve3:nd,QuadraticBezierCurve:id,QuadraticBezierCurve3:sd,SplineCurve:rd});class Ru extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Er[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Er[s.type]().fromJSON(s))}return this}}class Tr extends Ru{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ed(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new id(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new td(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new rd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Ha(t,e,n,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ga extends _e{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Qt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],d=1/e,h=new C,f=new _t,u=new C,g=new C,_=new C;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,u.x=p*1,u.y=-m,u.z=p*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(g)}for(let M=0;M<=e;M++){const v=n+M*d*s,x=Math.sin(v),R=Math.cos(v);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*x,h.y=t[b].y,h.z=t[b].x*R,o.push(h.x,h.y,h.z),f.x=M/e,f.y=b/(t.length-1),a.push(f.x,f.y);const A=l[3*b+0]*x,L=l[3*b+1],w=l[3*b+0]*R;c.push(A,L,w)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){const x=v+M*t.length,R=x,b=x+t.length,A=x+t.length+1,L=x+1;r.push(R,b,L),r.push(A,L,b)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ga(t.points,t.segments,t.phiStart,t.phiLength)}}class Lr extends Ga{constructor(t=1,e=1,n=4,s=8){const r=new Tr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Lr(t.radius,t.length,t.capSegments,t.radialSegments)}}class Wa extends _e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new C,d=new _t;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const u=n+h/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[f]/t+1)/2,d.y=(o[f+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Le extends _e{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],h=[],f=[],u=[];let g=0;const _=[],m=n/2;let p=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(u,2));function M(){const x=new C,R=new C;let b=0;const A=(e-t)/n;for(let L=0;L<=r;L++){const w=[],y=L/r,D=y*(e-t)+t;for(let B=0;B<=s;B++){const G=B/s,K=G*l+a,V=Math.sin(K),k=Math.cos(K);R.x=D*V,R.y=-y*n+m,R.z=D*k,h.push(R.x,R.y,R.z),x.set(V,A,k).normalize(),f.push(x.x,x.y,x.z),u.push(G,1-y),w.push(g++)}_.push(w)}for(let L=0;L<s;L++)for(let w=0;w<r;w++){const y=_[w][L],D=_[w+1][L],B=_[w+1][L+1],G=_[w][L+1];(t>0||w!==0)&&(d.push(y,D,G),b+=3),(e>0||w!==r-1)&&(d.push(D,B,G),b+=3)}c.addGroup(p,b,0),p+=b}function v(x){const R=g,b=new _t,A=new C;let L=0;const w=x===!0?t:e,y=x===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,m*y,0),f.push(0,y,0),u.push(.5,.5),g++;const D=g;for(let B=0;B<=s;B++){const K=B/s*l+a,V=Math.cos(K),k=Math.sin(K);A.x=w*k,A.y=m*y,A.z=w*V,h.push(A.x,A.y,A.z),f.push(0,y,0),b.x=V*.5+.5,b.y=k*.5*y+.5,u.push(b.x,b.y),g++}for(let B=0;B<s;B++){const G=R+B,K=D+B;x===!0?d.push(K,K+1,G):d.push(K+1,K,G),L+=3}c.addGroup(p,L,x===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Le(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Yn extends Le{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Yn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $a extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),d(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const v=new C,x=new C,R=new C;for(let b=0;b<e.length;b+=3)u(e[b+0],v),u(e[b+1],x),u(e[b+2],R),l(v,x,R,M)}function l(M,v,x,R){const b=R+1,A=[];for(let L=0;L<=b;L++){A[L]=[];const w=M.clone().lerp(x,L/b),y=v.clone().lerp(x,L/b),D=b-L;for(let B=0;B<=D;B++)B===0&&L===b?A[L][B]=w:A[L][B]=w.clone().lerp(y,B/D)}for(let L=0;L<b;L++)for(let w=0;w<2*(b-L)-1;w++){const y=Math.floor(w/2);w%2===0?(f(A[L][y+1]),f(A[L+1][y]),f(A[L][y])):(f(A[L][y+1]),f(A[L+1][y+1]),f(A[L+1][y]))}}function c(M){const v=new C;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(M),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function d(){const M=new C;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const x=m(M)/2/Math.PI+.5,R=p(M)/Math.PI+.5;o.push(x,1-R)}g(),h()}function h(){for(let M=0;M<o.length;M+=6){const v=o[M+0],x=o[M+2],R=o[M+4],b=Math.max(v,x,R),A=Math.min(v,x,R);b>.9&&A<.1&&(v<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),R<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function u(M,v){const x=M*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){const M=new C,v=new C,x=new C,R=new C,b=new _t,A=new _t,L=new _t;for(let w=0,y=0;w<r.length;w+=9,y+=6){M.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),b.set(o[y+0],o[y+1]),A.set(o[y+2],o[y+3]),L.set(o[y+4],o[y+5]),R.copy(M).add(v).add(x).divideScalar(3);const D=m(R);_(b,y+0,M,D),_(A,y+2,v,D),_(L,y+4,x,D)}}function _(M,v,x,R){R<0&&M.x===1&&(o[v]=M.x-1),x.x===0&&x.z===0&&(o[v]=R/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $a(t.vertices,t.indices,t.radius,t.details)}}class qa extends $a{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new qa(t.radius,t.detail)}}class Xi extends Tr{constructor(t){super(t),this.uuid=Ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Tr().fromJSON(s))}return this}}function Pu(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=od(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Uu(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let d=-1/0,h=-1/0;for(let f=e;f<s;f+=e){const u=i[f],g=i[f+1];u<a&&(a=u),g<l&&(l=g),u>d&&(d=u),g>h&&(h=g)}c=Math.max(d-a,h-l),c=c!==0?32767/c:0}return bs(r,o,e,a,l,c,0),o}function od(i,t,e,n,s){let r;if(s===qu(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ul(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ul(o/n|0,i[o],i[o+1],r);return r&&Yi(r,r.next)&&(Es(r),r=r.next),r}function gi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Yi(e,e.next)||Se(e.prev,e,e.next)===0)){if(Es(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function bs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&zu(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Du(i,n,s,r):Lu(i)){t.push(l.i,i.i,c.i),Es(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Iu(gi(i),t),bs(i,t,e,n,s,r,2)):o===2&&Nu(i,t,e,n,s,r):bs(gi(i),t,e,n,s,r,1);break}}}function Lu(i){const t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,d=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),u=Math.max(a,l,c);let g=n.next;for(;g!==t;){if(g.x>=d&&g.x<=f&&g.y>=h&&g.y<=u&&ds(s,a,r,l,o,c,g.x,g.y)&&Se(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Du(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Se(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,d=s.y,h=r.y,f=o.y,u=Math.min(a,l,c),g=Math.min(d,h,f),_=Math.max(a,l,c),m=Math.max(d,h,f),p=xa(u,g,t,e,n),M=xa(_,m,t,e,n);let v=i.prevZ,x=i.nextZ;for(;v&&v.z>=p&&x&&x.z<=M;){if(v.x>=u&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ds(a,d,l,h,c,f,v.x,v.y)&&Se(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=u&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ds(a,d,l,h,c,f,x.x,x.y)&&Se(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=u&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ds(a,d,l,h,c,f,v.x,v.y)&&Se(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=u&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ds(a,d,l,h,c,f,x.x,x.y)&&Se(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Iu(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Yi(n,s)&&ld(n,e,e.next,s)&&ws(n,s)&&ws(s,n)&&(t.push(n.i,e.i,s.i),Es(e),Es(e.next),e=i=s),e=e.next}while(e!==i);return gi(e)}function Nu(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gu(o,a)){let l=cd(o,a);o=gi(o,o.next),l=gi(l,l.next),bs(o,t,e,n,s,r,0),bs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Uu(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=od(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Vu(c))}s.sort(Fu);for(let r=0;r<s.length;r++)e=ku(s[r],e);return e}function Fu(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ku(i,t){const e=Ou(i,t);if(!e)return t;const n=cd(e,i);return gi(n,n.next),gi(e,e.next)}function Ou(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Yi(i,e))return e;do{if(Yi(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let d=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ad(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);ws(e,i)&&(h<d||h===d&&(e.x>o.x||e.x===o.x&&Bu(o,e)))&&(o=e,d=h)}e=e.next}while(e!==a);return o}function Bu(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function zu(i,t,e,n){let s=i;do s.z===0&&(s.z=xa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hu(s)}function Hu(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function xa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Vu(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ad(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ds(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&ad(i,t,e,n,s,r,o,a)}function Gu(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Wu(i,t)&&(ws(i,t)&&ws(t,i)&&$u(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||Yi(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Yi(i,t){return i.x===t.x&&i.y===t.y}function ld(i,t,e,n){const s=sr(Se(i,t,e)),r=sr(Se(i,t,n)),o=sr(Se(e,n,i)),a=sr(Se(e,n,t));return!!(s!==r&&o!==a||s===0&&ir(i,e,t)||r===0&&ir(i,n,t)||o===0&&ir(e,i,n)||a===0&&ir(e,t,n))}function ir(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function sr(i){return i>0?1:i<0?-1:0}function Wu(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ld(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ws(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function $u(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function cd(i,t){const e=ya(i.i,i.x,i.y),n=ya(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ul(i,t,e,n){const s=ya(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Es(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ya(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qu(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Xu{static triangulate(t,e,n=2){return Pu(t,e,n)}}class qn{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return qn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Fl(t),kl(n,t);let o=t.length;e.forEach(Fl);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,kl(n,e[l]);const a=Xu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Fl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function kl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ts extends _e{constructor(t=new Xi([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Yu;let v,x=!1,R,b,A,L;p&&(v=p.getSpacedPoints(d),x=!0,f=!1,R=p.computeFrenetFrames(d,!1),b=new C,A=new C,L=new C),f||(m=0,u=0,g=0,_=0);const w=a.extractPoints(c);let y=w.shape;const D=w.holes;if(!qn.isClockWise(y)){y=y.reverse();for(let W=0,tt=D.length;W<tt;W++){const q=D[W];qn.isClockWise(q)&&(D[W]=q.reverse())}}function G(W){const q=10000000000000001e-36;let pt=W[0];for(let $=1;$<=W.length;$++){const T=$%W.length,S=W[T],F=S.x-pt.x,j=S.y-pt.y,I=F*F+j*j,J=Math.max(Math.abs(S.x),Math.abs(S.y),Math.abs(pt.x),Math.abs(pt.y)),Et=q*J*J;if(I<=Et){W.splice(T,1),$--;continue}pt=S}}G(y),D.forEach(G);const K=D.length,V=y;for(let W=0;W<K;W++){const tt=D[W];y=y.concat(tt)}function k(W,tt,q){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(tt,q)}const U=y.length;function z(W,tt,q){let pt,$,T;const S=W.x-tt.x,F=W.y-tt.y,j=q.x-W.x,I=q.y-W.y,J=S*S+F*F,Et=S*I-F*j;if(Math.abs(Et)>Number.EPSILON){const gt=Math.sqrt(J),bt=Math.sqrt(j*j+I*I),Wt=tt.x-F/gt,ht=tt.y+S/gt,St=q.x-I/bt,Gt=q.y+j/bt,kt=((St-Wt)*I-(Gt-ht)*j)/(S*I-F*j);pt=Wt+S*kt-W.x,$=ht+F*kt-W.y;const Tt=pt*pt+$*$;if(Tt<=2)return new _t(pt,$);T=Math.sqrt(Tt/2)}else{let gt=!1;S>Number.EPSILON?j>Number.EPSILON&&(gt=!0):S<-Number.EPSILON?j<-Number.EPSILON&&(gt=!0):Math.sign(F)===Math.sign(I)&&(gt=!0),gt?(pt=-F,$=S,T=Math.sqrt(J)):(pt=S,$=F,T=Math.sqrt(J/2))}return new _t(pt/T,$/T)}const Y=[];for(let W=0,tt=V.length,q=tt-1,pt=W+1;W<tt;W++,q++,pt++)q===tt&&(q=0),pt===tt&&(pt=0),Y[W]=z(V[W],V[q],V[pt]);const et=[];let ot,xt=Y.concat();for(let W=0,tt=K;W<tt;W++){const q=D[W];ot=[];for(let pt=0,$=q.length,T=$-1,S=pt+1;pt<$;pt++,T++,S++)T===$&&(T=0),S===$&&(S=0),ot[pt]=z(q[pt],q[T],q[S]);et.push(ot),xt=xt.concat(ot)}const Lt=[],Q=[];for(let W=0;W<m;W++){const tt=W/m,q=u*Math.cos(tt*Math.PI/2),pt=g*Math.sin(tt*Math.PI/2)+_;for(let $=0,T=V.length;$<T;$++){const S=k(V[$],Y[$],pt);at(S.x,S.y,-q),tt==0&&Lt.push(S)}for(let $=0,T=K;$<T;$++){const S=D[$];ot=et[$];const F=[];for(let j=0,I=S.length;j<I;j++){const J=k(S[j],ot[j],pt);at(J.x,J.y,-q),tt==0&&F.push(J)}tt==0&&Q.push(F)}}const st=qn.triangulateShape(Lt,Q),vt=st.length,ct=g+_;for(let W=0;W<U;W++){const tt=f?k(y[W],xt[W],ct):y[W];x?(A.copy(R.normals[0]).multiplyScalar(tt.x),b.copy(R.binormals[0]).multiplyScalar(tt.y),L.copy(v[0]).add(A).add(b),at(L.x,L.y,L.z)):at(tt.x,tt.y,0)}for(let W=1;W<=d;W++)for(let tt=0;tt<U;tt++){const q=f?k(y[tt],xt[tt],ct):y[tt];x?(A.copy(R.normals[W]).multiplyScalar(q.x),b.copy(R.binormals[W]).multiplyScalar(q.y),L.copy(v[W]).add(A).add(b),at(L.x,L.y,L.z)):at(q.x,q.y,h/d*W)}for(let W=m-1;W>=0;W--){const tt=W/m,q=u*Math.cos(tt*Math.PI/2),pt=g*Math.sin(tt*Math.PI/2)+_;for(let $=0,T=V.length;$<T;$++){const S=k(V[$],Y[$],pt);at(S.x,S.y,h+q)}for(let $=0,T=D.length;$<T;$++){const S=D[$];ot=et[$];for(let F=0,j=S.length;F<j;F++){const I=k(S[F],ot[F],pt);x?at(I.x,I.y+v[d-1].y,v[d-1].x+q):at(I.x,I.y,h+q)}}}dt(),Dt();function dt(){const W=s.length/3;if(f){let tt=0,q=U*tt;for(let pt=0;pt<vt;pt++){const $=st[pt];Ut($[2]+q,$[1]+q,$[0]+q)}tt=d+m*2,q=U*tt;for(let pt=0;pt<vt;pt++){const $=st[pt];Ut($[0]+q,$[1]+q,$[2]+q)}}else{for(let tt=0;tt<vt;tt++){const q=st[tt];Ut(q[2],q[1],q[0])}for(let tt=0;tt<vt;tt++){const q=st[tt];Ut(q[0]+U*d,q[1]+U*d,q[2]+U*d)}}n.addGroup(W,s.length/3-W,0)}function Dt(){const W=s.length/3;let tt=0;yt(V,tt),tt+=V.length;for(let q=0,pt=D.length;q<pt;q++){const $=D[q];yt($,tt),tt+=$.length}n.addGroup(W,s.length/3-W,1)}function yt(W,tt){let q=W.length;for(;--q>=0;){const pt=q;let $=q-1;$<0&&($=W.length-1);for(let T=0,S=d+m*2;T<S;T++){const F=U*T,j=U*(T+1),I=tt+pt+F,J=tt+$+F,Et=tt+$+j,gt=tt+pt+j;ft(I,J,Et,gt)}}}function at(W,tt,q){l.push(W),l.push(tt),l.push(q)}function Ut(W,tt,q){P(W),P(tt),P(q);const pt=s.length/3,$=M.generateTopUV(n,s,pt-3,pt-2,pt-1);Ft($[0]),Ft($[1]),Ft($[2])}function ft(W,tt,q,pt){P(W),P(tt),P(pt),P(tt),P(q),P(pt);const $=s.length/3,T=M.generateSideWallUV(n,s,$-6,$-3,$-2,$-1);Ft(T[0]),Ft(T[1]),Ft(T[3]),Ft(T[1]),Ft(T[2]),Ft(T[3])}function P(W){s.push(l[W*3+0]),s.push(l[W*3+1]),s.push(l[W*3+2])}function Ft(W){r.push(W.x),r.push(W.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ku(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Er[s.type]().fromJSON(s)),new Ts(n,t.options)}}const Yu={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],d=t[s*3+1];return[new _t(r,o),new _t(a,l),new _t(c,d)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],d=t[n*3+1],h=t[n*3+2],f=t[s*3],u=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-d)<Math.abs(o-c)?[new _t(o,1-l),new _t(c,1-h),new _t(f,1-g),new _t(_,1-p)]:[new _t(a,1-l),new _t(d,1-h),new _t(u,1-g),new _t(m,1-p)]}};function Ku(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ji extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,h=t/a,f=e/l,u=[],g=[],_=[],m=[];for(let p=0;p<d;p++){const M=p*f-o;for(let v=0;v<c;v++){const x=v*h-r;g.push(x,-M,0),_.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const v=M+c*p,x=M+c*(p+1),R=M+1+c*(p+1),b=M+1+c*p;u.push(v,x,b),u.push(x,R,b)}this.setIndex(u),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ji(t.width,t.height,t.widthSegments,t.heightSegments)}}class Dr extends _e{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],d=[];let h=t;const f=(e-t)/s,u=new C,g=new _t;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=r+m/n*o;u.x=h*Math.cos(p),u.y=h*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,d.push(g.x,g.y)}h+=f}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const M=p+m,v=M,x=M+n+1,R=M+n+2,b=M+1;a.push(v,x,b),a.push(x,R,b)}}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Xa extends _e{constructor(t=new Xi([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let d=0;d<t.length;d++)c(t[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(o,2));function c(d){const h=s.length/3,f=d.extractPoints(e);let u=f.shape;const g=f.holes;qn.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];qn.isClockWise(M)===!0&&(g[m]=M.reverse())}const _=qn.triangulateShape(u,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];u=u.concat(M)}for(let m=0,p=u.length;m<p;m++){const M=u[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=_.length;m<p;m++){const M=_[m],v=M[0]+h,x=M[1]+h,R=M[2]+h;n.push(v,x,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return ju(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Xa(n,t.curveSegments)}}function ju(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class _n extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const d=[],h=new C,f=new C,u=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const M=[],v=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let R=0;R<=e;R++){const b=R/e;h.x=-t*Math.cos(s+b*r)*Math.sin(o+v*a),h.y=t*Math.cos(o+v*a),h.z=t*Math.sin(s+b*r)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(b+x,1-v),M.push(c++)}d.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const v=d[p][M+1],x=d[p][M],R=d[p+1][M],b=d[p+1][M+1];(p!==0||o>0)&&u.push(v,x,b),(p!==n-1||l<Math.PI)&&u.push(x,R,b)}this.setIndex(u),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ya extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],d=new C,h=new C,f=new C;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){const _=g/s*r,m=u/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(_),h.y=(t+e*Math.cos(m))*Math.sin(_),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),f.subVectors(h,d).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){const _=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,M=(s+1)*u+g;o.push(_,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ya(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Gn extends _e{constructor(t=new sd(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new C,l=new C,c=new _t;let d=new C;const h=[],f=[],u=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(u,2));function _(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),M(),p()}function m(v){d=t.getPointAt(v/e,d);const x=o.normals[v],R=o.binormals[v];for(let b=0;b<=s;b++){const A=b/s*Math.PI*2,L=Math.sin(A),w=-Math.cos(A);l.x=w*x.x+L*R.x,l.y=w*x.y+L*R.y,l.z=w*x.z+L*R.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=d.x+n*l.x,a.y=d.y+n*l.y,a.z=d.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let x=1;x<=s;x++){const R=(s+1)*(v-1)+(x-1),b=(s+1)*v+(x-1),A=(s+1)*v+x,L=(s+1)*(v-1)+x;g.push(R,b,L),g.push(b,A,L)}}function M(){for(let v=0;v<=e;v++)for(let x=0;x<=s;x++)c.x=v/e,c.y=x/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Gn(new Er[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Zt extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ai extends Zt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _t(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Zu extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ch,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ju extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ka extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class dd extends Ka{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const uo=new ge,Ol=new C,Bl=new C;class hd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new za,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ol.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ol),Bl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bl),e.updateMatrixWorld(),uo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(uo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const zl=new ge,as=new C,fo=new C;class Qu extends hd{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _t(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),as.setFromMatrixPosition(t.matrixWorld),n.position.copy(as),fo.copy(n.position),fo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(fo),n.updateMatrixWorld(),s.makeTranslation(-as.x,-as.y,-as.z),zl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl)}}class tf extends Ka{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ud extends Kc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ef extends hd{constructor(){super(new ud(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ps extends Ka{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new ef}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class nf extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Hl{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class sf extends vi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Vl(i,t,e,n){const s=rf(n);switch(e){case Ic:return i*t;case Uc:return i*t;case Fc:return i*t*2;case kc:return i*t/s.components*s.byteLength;case Na:return i*t/s.components*s.byteLength;case Oc:return i*t*2/s.components*s.byteLength;case Ua:return i*t*2/s.components*s.byteLength;case Nc:return i*t*3/s.components*s.byteLength;case hn:return i*t*4/s.components*s.byteLength;case Fa:return i*t*4/s.components*s.byteLength;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fr:case pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qo:case Yo:return Math.max(i,16)*Math.max(t,8)/4;case $o:case Xo:return Math.max(i,8)*Math.max(t,8)/2;case Ko:case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ta:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ea:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case na:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ia:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case sa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ra:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case oa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case aa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case la:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ca:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case da:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ha:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mr:case ua:case fa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bc:case pa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ma:case ga:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rf(i){switch(i){case In:case Pc:return{byteLength:1,components:1};case xs:case Lc:case As:return{byteLength:2,components:1};case Da:case Ia:return{byteLength:2,components:4};case fi:case La:case Rn:return{byteLength:4,components:1};case Dc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ra}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ra);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function of(i){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,d),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const d=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,d);else{h.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<h.length;u++){const g=h[f],_=h[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let u=0,g=h.length;u<g;u++){const _=h[u];i.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lf=`#ifdef USE_ALPHAHASH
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
#endif`,cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,df=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ff=`#ifdef USE_AOMAP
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
#endif`,pf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mf=`#ifdef USE_BATCHING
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
#endif`,gf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yf=`#ifdef USE_IRIDESCENCE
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
#endif`,Sf=`#ifdef USE_BUMPMAP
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
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pf=`#define PI 3.141592653589793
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
} // validated`,Lf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Df=`vec3 transformedNormal = objectNormal;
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
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Of=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yf=`#ifdef USE_GRADIENTMAP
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
}`,Kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jf=`uniform bool receiveShadow;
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
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sp=`PhysicalMaterial material;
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
#endif`,rp=`struct PhysicalMaterial {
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
}`,op=`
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
#endif`,ap=`#if defined( RE_IndirectDiffuse )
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
#endif`,lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gp=`#if defined( USE_POINTS_UV )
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
#endif`,vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`#ifdef USE_MORPHTARGETS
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
#endif`,bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rp=`#ifdef USE_NORMALMAP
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
#endif`,Pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$p=`float getShadowMask() {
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
}`,qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,Yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kp=`#ifdef USE_SKINNING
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
#endif`,jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tm=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,am=`uniform sampler2D t2D;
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`#include <common>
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
}`,fm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,pm=`#define DISTANCE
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
}`,mm=`#define DISTANCE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`uniform float scale;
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
}`,xm=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,Sm=`uniform vec3 diffuse;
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
}`,Mm=`#define LAMBERT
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
}`,bm=`#define LAMBERT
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
}`,wm=`#define MATCAP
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
}`,Em=`#define MATCAP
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
}`,Tm=`#define NORMAL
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
}`,Am=`#define NORMAL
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
}`,Cm=`#define PHONG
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
}`,Rm=`#define PHONG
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
}`,Pm=`#define STANDARD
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
}`,Lm=`#define STANDARD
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
}`,Dm=`#define TOON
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
}`,Im=`#define TOON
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
}`,Nm=`uniform float size;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,km=`uniform vec3 color;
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
}`,Om=`uniform float rotation;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:af,alphahash_pars_fragment:lf,alphamap_fragment:cf,alphamap_pars_fragment:df,alphatest_fragment:hf,alphatest_pars_fragment:uf,aomap_fragment:ff,aomap_pars_fragment:pf,batching_pars_vertex:mf,batching_vertex:gf,begin_vertex:vf,beginnormal_vertex:_f,bsdfs:xf,iridescence_fragment:yf,bumpmap_pars_fragment:Sf,clipping_planes_fragment:Mf,clipping_planes_pars_fragment:bf,clipping_planes_pars_vertex:wf,clipping_planes_vertex:Ef,color_fragment:Tf,color_pars_fragment:Af,color_pars_vertex:Cf,color_vertex:Rf,common:Pf,cube_uv_reflection_fragment:Lf,defaultnormal_vertex:Df,displacementmap_pars_vertex:If,displacementmap_vertex:Nf,emissivemap_fragment:Uf,emissivemap_pars_fragment:Ff,colorspace_fragment:kf,colorspace_pars_fragment:Of,envmap_fragment:Bf,envmap_common_pars_fragment:zf,envmap_pars_fragment:Hf,envmap_pars_vertex:Vf,envmap_physical_pars_fragment:Qf,envmap_vertex:Gf,fog_vertex:Wf,fog_pars_vertex:$f,fog_fragment:qf,fog_pars_fragment:Xf,gradientmap_pars_fragment:Yf,lightmap_pars_fragment:Kf,lights_lambert_fragment:jf,lights_lambert_pars_fragment:Zf,lights_pars_begin:Jf,lights_toon_fragment:tp,lights_toon_pars_fragment:ep,lights_phong_fragment:np,lights_phong_pars_fragment:ip,lights_physical_fragment:sp,lights_physical_pars_fragment:rp,lights_fragment_begin:op,lights_fragment_maps:ap,lights_fragment_end:lp,logdepthbuf_fragment:cp,logdepthbuf_pars_fragment:dp,logdepthbuf_pars_vertex:hp,logdepthbuf_vertex:up,map_fragment:fp,map_pars_fragment:pp,map_particle_fragment:mp,map_particle_pars_fragment:gp,metalnessmap_fragment:vp,metalnessmap_pars_fragment:_p,morphinstance_vertex:xp,morphcolor_vertex:yp,morphnormal_vertex:Sp,morphtarget_pars_vertex:Mp,morphtarget_vertex:bp,normal_fragment_begin:wp,normal_fragment_maps:Ep,normal_pars_fragment:Tp,normal_pars_vertex:Ap,normal_vertex:Cp,normalmap_pars_fragment:Rp,clearcoat_normal_fragment_begin:Pp,clearcoat_normal_fragment_maps:Lp,clearcoat_pars_fragment:Dp,iridescence_pars_fragment:Ip,opaque_fragment:Np,packing:Up,premultiplied_alpha_fragment:Fp,project_vertex:kp,dithering_fragment:Op,dithering_pars_fragment:Bp,roughnessmap_fragment:zp,roughnessmap_pars_fragment:Hp,shadowmap_pars_fragment:Vp,shadowmap_pars_vertex:Gp,shadowmap_vertex:Wp,shadowmask_pars_fragment:$p,skinbase_vertex:qp,skinning_pars_vertex:Xp,skinning_vertex:Yp,skinnormal_vertex:Kp,specularmap_fragment:jp,specularmap_pars_fragment:Zp,tonemapping_fragment:Jp,tonemapping_pars_fragment:Qp,transmission_fragment:tm,transmission_pars_fragment:em,uv_pars_fragment:nm,uv_pars_vertex:im,uv_vertex:sm,worldpos_vertex:rm,background_vert:om,background_frag:am,backgroundCube_vert:lm,backgroundCube_frag:cm,cube_vert:dm,cube_frag:hm,depth_vert:um,depth_frag:fm,distanceRGBA_vert:pm,distanceRGBA_frag:mm,equirect_vert:gm,equirect_frag:vm,linedashed_vert:_m,linedashed_frag:xm,meshbasic_vert:ym,meshbasic_frag:Sm,meshlambert_vert:Mm,meshlambert_frag:bm,meshmatcap_vert:wm,meshmatcap_frag:Em,meshnormal_vert:Tm,meshnormal_frag:Am,meshphong_vert:Cm,meshphong_frag:Rm,meshphysical_vert:Pm,meshphysical_frag:Lm,meshtoon_vert:Dm,meshtoon_frag:Im,points_vert:Nm,points_frag:Um,shadow_vert:Fm,shadow_frag:km,sprite_vert:Om,sprite_frag:Bm},At={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},pn={basic:{uniforms:Ge([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Ge([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Nt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Ge([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Ge([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Ge([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Nt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Ge([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Ge([At.points,At.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Ge([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Ge([At.common,At.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Ge([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Ge([At.sprite,At.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Ge([At.common,At.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Ge([At.lights,At.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};pn.physical={uniforms:Ge([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const rr={r:0,b:0,g:0},ni=new gn,zm=new ge;function Hm(i,t,e,n,s,r,o){const a=new Nt(0);let l=r===!0?0:1,c,d,h=null,f=0,u=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1;const R=g(v);R===null?p(a,l):R&&R.isColor&&(p(R,1),x=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,x){const R=g(x);R&&(R.isCubeTexture||R.mapping===Rr)?(d===void 0&&(d=new rt(new Kt(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:qi(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(b,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),ni.copy(x.backgroundRotation),ni.x*=-1,ni.y*=-1,ni.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),d.material.uniforms.envMap.value=R,d.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(zm.makeRotationFromEuler(ni)),d.material.toneMapped=oe.getTransfer(R.colorSpace)!==he,(h!==R||f!==R.version||u!==i.toneMapping)&&(d.material.needsUpdate=!0,h=R,f=R.version,u=i.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new rt(new ji(2,2),new vn({name:"BackgroundMaterial",uniforms:qi(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=oe.getTransfer(R.colorSpace)!==he,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||f!==R.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=R,f=R.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,x){v.getRGB(rr,Yc(i)),n.buffers.color.setClear(rr.r,rr.g,rr.b,x,o)}function M(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:_,addToRenderList:m,dispose:M}}function Vm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(y,D,B,G,K){let V=!1;const k=h(G,B,D);r!==k&&(r=k,c(r.object)),V=u(y,G,B,K),V&&g(y,G,B,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,x(y,D,B,G),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function d(y){return i.deleteVertexArray(y)}function h(y,D,B){const G=B.wireframe===!0;let K=n[y.id];K===void 0&&(K={},n[y.id]=K);let V=K[D.id];V===void 0&&(V={},K[D.id]=V);let k=V[G];return k===void 0&&(k=f(l()),V[G]=k),k}function f(y){const D=[],B=[],G=[];for(let K=0;K<e;K++)D[K]=0,B[K]=0,G[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:G,object:y,attributes:{},index:null}}function u(y,D,B,G){const K=r.attributes,V=D.attributes;let k=0;const U=B.getAttributes();for(const z in U)if(U[z].location>=0){const et=K[z];let ot=V[z];if(ot===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(ot=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(ot=y.instanceColor)),et===void 0||et.attribute!==ot||ot&&et.data!==ot.data)return!0;k++}return r.attributesNum!==k||r.index!==G}function g(y,D,B,G){const K={},V=D.attributes;let k=0;const U=B.getAttributes();for(const z in U)if(U[z].location>=0){let et=V[z];et===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(et=y.instanceColor));const ot={};ot.attribute=et,et&&et.data&&(ot.data=et.data),K[z]=ot,k++}r.attributes=K,r.attributesNum=k,r.index=G}function _(){const y=r.newAttributes;for(let D=0,B=y.length;D<B;D++)y[D]=0}function m(y){p(y,0)}function p(y,D){const B=r.newAttributes,G=r.enabledAttributes,K=r.attributeDivisors;B[y]=1,G[y]===0&&(i.enableVertexAttribArray(y),G[y]=1),K[y]!==D&&(i.vertexAttribDivisor(y,D),K[y]=D)}function M(){const y=r.newAttributes,D=r.enabledAttributes;for(let B=0,G=D.length;B<G;B++)D[B]!==y[B]&&(i.disableVertexAttribArray(B),D[B]=0)}function v(y,D,B,G,K,V,k){k===!0?i.vertexAttribIPointer(y,D,B,K,V):i.vertexAttribPointer(y,D,B,G,K,V)}function x(y,D,B,G){_();const K=G.attributes,V=B.getAttributes(),k=D.defaultAttributeValues;for(const U in V){const z=V[U];if(z.location>=0){let Y=K[U];if(Y===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor)),Y!==void 0){const et=Y.normalized,ot=Y.itemSize,xt=t.get(Y);if(xt===void 0)continue;const Lt=xt.buffer,Q=xt.type,st=xt.bytesPerElement,vt=Q===i.INT||Q===i.UNSIGNED_INT||Y.gpuType===La;if(Y.isInterleavedBufferAttribute){const ct=Y.data,dt=ct.stride,Dt=Y.offset;if(ct.isInstancedInterleavedBuffer){for(let yt=0;yt<z.locationSize;yt++)p(z.location+yt,ct.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let yt=0;yt<z.locationSize;yt++)m(z.location+yt);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let yt=0;yt<z.locationSize;yt++)v(z.location+yt,ot/z.locationSize,Q,et,dt*st,(Dt+ot/z.locationSize*yt)*st,vt)}else{if(Y.isInstancedBufferAttribute){for(let ct=0;ct<z.locationSize;ct++)p(z.location+ct,Y.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ct=0;ct<z.locationSize;ct++)m(z.location+ct);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let ct=0;ct<z.locationSize;ct++)v(z.location+ct,ot/z.locationSize,Q,et,ot*st,ot/z.locationSize*ct*st,vt)}}else if(k!==void 0){const et=k[U];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(z.location,et);break;case 3:i.vertexAttrib3fv(z.location,et);break;case 4:i.vertexAttrib4fv(z.location,et);break;default:i.vertexAttrib1fv(z.location,et)}}}}M()}function R(){L();for(const y in n){const D=n[y];for(const B in D){const G=D[B];for(const K in G)d(G[K].object),delete G[K];delete D[B]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;const D=n[y.id];for(const B in D){const G=D[B];for(const K in G)d(G[K].object),delete G[K];delete D[B]}delete n[y.id]}function A(y){for(const D in n){const B=n[D];if(B[y.id]===void 0)continue;const G=B[y.id];for(const K in G)d(G[K].object),delete G[K];delete B[y.id]}}function L(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function Gm(i,t,e){let n;function s(c){n=c}function r(c,d){i.drawArrays(n,c,d),e.update(d,n,1)}function o(c,d,h){h!==0&&(i.drawArraysInstanced(n,c,d,h),e.update(d,n,h))}function a(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let u=0;for(let g=0;g<h;g++)u+=d[g];e.update(u,n,1)}function l(c,d,h,f){if(h===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)o(c[g],d[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,d,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=d[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Wm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==hn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const L=A===As&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==In&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Rn&&!L)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:R,maxSamples:b}}function $m(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new zn,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const u=h.length!==0||f||n!==0||s;return s=f,n=h.length,u},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=d(h,f,0)},this.setState=function(h,f,u){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?d(null):c();else{const M=r?0:n,v=M*4;let x=p.clippingState||null;l.value=x,x=d(g,f,v,u);for(let R=0;R!==v;++R)x[R]=e[R];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,f,u,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=u+_*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=u;v!==_;++v,x+=4)o.copy(h[v]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function qm(i){let t=new WeakMap;function e(o,a){return a===Vo?o.mapping=Gi:a===Go&&(o.mapping=Wi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Vo||a===Go)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new uu(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ki=4,Gl=[.125,.215,.35,.446,.526,.582],li=20,po=new ud,Wl=new Nt;let mo=null,go=0,vo=0,_o=!1;const ri=(1+Math.sqrt(5))/2,Ni=1/ri,$l=[new C(-ri,Ni,0),new C(ri,Ni,0),new C(-Ni,0,ri),new C(Ni,0,ri),new C(0,ri,-Ni),new C(0,ri,Ni),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Xm=new C;class Sa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Xm}=r;mo=this._renderer.getRenderTarget(),go=this._renderer.getActiveCubeFace(),vo=this._renderer.getActiveMipmapLevel(),_o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(mo,go,vo),this._renderer.xr.enabled=_o,t.scissorTest=!1,or(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gi||t.mapping===Wi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),mo=this._renderer.getRenderTarget(),go=this._renderer.getActiveCubeFace(),vo=this._renderer.getActiveMipmapLevel(),_o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:As,format:hn,colorSpace:$i,depthBuffer:!1},s=ql(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ql(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ym(r)),this._blurMaterial=Km(r,t,e)}return s}_compileMaterial(t){const e=new rt(this._lodPlanes[0],t);this._renderer.compile(e,po)}_sceneToCubeUV(t,e,n,s,r){const l=new Ye(90,1,e,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Wl),h.toneMapping=$n,h.autoClear=!1;const g=new ui({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),_=new rt(new Kt,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(Wl),m=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[M]));const x=this._cubeSize;or(s,v*x,M>2?x:0,x,x),h.setRenderTarget(s),m&&h.render(_,l),h.render(t,l)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Gi||t.mapping===Wi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;or(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,po)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=$l[(s-r-1)%$l.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new rt(this._lodPlanes[s],c),f=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*li-1),_=r/g,m=isFinite(r)?1+Math.floor(d*_):li;m>li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${li}`);const p=[];let M=0;for(let A=0;A<li;++A){const L=A/_,w=Math.exp(-L*L/2);p.push(w),A===0?M+=w:A<m&&(M+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;const x=this._sizeLods[s],R=3*x*(s>v-ki?s-v+ki:0),b=4*(this._cubeSize-x);or(e,R,b,3*x,2*x),l.setRenderTarget(e),l.render(h,po)}}function Ym(i){const t=[],e=[],n=[];let s=i;const r=i-ki+1+Gl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ki?l=Gl[o-i+ki-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),d=-c,h=1+c,f=[d,d,h,d,h,h,d,d,h,h,d,h],u=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*u),v=new Float32Array(m*g*u),x=new Float32Array(p*g*u);for(let b=0;b<u;b++){const A=b%3*2/3-1,L=b>2?0:-1,w=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];M.set(w,_*g*b),v.set(f,m*g*b);const y=[b,b,b,b,b,b];x.set(y,p*g*b)}const R=new _e;R.setAttribute("position",new Fe(M,_)),R.setAttribute("uv",new Fe(v,m)),R.setAttribute("faceIndex",new Fe(x,p)),t.push(R),s>ki&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ql(i,t,e){const n=new pi(i,t,e);return n.texture.mapping=Rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function or(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Km(i,t,e){const n=new Float32Array(li),s=new C(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ja(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Xl(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ja(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Yl(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function ja(){return`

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
	`}function jm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Vo||l===Go,d=l===Gi||l===Wi;if(c||d){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Sa(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const u=a.image;return c&&u&&u.height>0||d&&u&&s(u)?(e===null&&(e=new Sa(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Zm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&vr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Jm(i,t,e,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const u in f)t.update(f[u],i.ARRAY_BUFFER)}function c(h){const f=[],u=h.index,g=h.attributes.position;let _=0;if(u!==null){const M=u.array;_=u.version;for(let v=0,x=M.length;v<x;v+=3){const R=M[v+0],b=M[v+1],A=M[v+2];f.push(R,b,b,A,A,R)}}else if(g!==void 0){const M=g.array;_=g.version;for(let v=0,x=M.length/3-1;v<x;v+=3){const R=v+0,b=v+1,A=v+2;f.push(R,b,b,A,A,R)}}else return;const m=new(Vc(f)?Xc:qc)(f,1);m.version=_;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function d(h){const f=r.get(h);if(f){const u=h.index;u!==null&&f.version<u.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function Qm(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,f*o,g),e.update(u,n,g))}function d(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,n,1)}function h(f,u,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,u[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=u[M]*_[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function t0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function e0(i,t,e){const n=new WeakMap,s=new fe;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let y=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var u=y;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let R=a.attributes.position.count*x,b=1;R>t.maxTextureSize&&(b=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const A=new Float32Array(R*b*4*h),L=new Gc(A,R,b,h);L.type=Rn,L.needsUpdate=!0;const w=x*4;for(let D=0;D<h;D++){const B=p[D],G=M[D],K=v[D],V=R*b*4*D;for(let k=0;k<B.count;k++){const U=k*w;g===!0&&(s.fromBufferAttribute(B,k),A[V+U+0]=s.x,A[V+U+1]=s.y,A[V+U+2]=s.z,A[V+U+3]=0),_===!0&&(s.fromBufferAttribute(G,k),A[V+U+4]=s.x,A[V+U+5]=s.y,A[V+U+6]=s.z,A[V+U+7]=0),m===!0&&(s.fromBufferAttribute(K,k),A[V+U+8]=s.x,A[V+U+9]=s.y,A[V+U+10]=s.z,A[V+U+11]=K.itemSize===4?s.w:1)}}f={count:h,texture:L,size:new _t(R,b)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function n0(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,d=l.geometry,h=t.get(l,d);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const pd=new We,Kl=new Qc(1,1),md=new Gc,gd=new Kh,vd=new jc,jl=[],Zl=[],Jl=new Float32Array(16),Ql=new Float32Array(9),tc=new Float32Array(4);function Zi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=jl[s];if(r===void 0&&(r=new Float32Array(s),jl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ir(i,t){let e=Zl[t];e===void 0&&(e=new Int32Array(t),Zl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function i0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function s0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function r0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function o0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function a0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ie(e,n))return;tc.set(n),i.uniformMatrix2fv(this.addr,!1,tc),Ne(e,n)}}function l0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ie(e,n))return;Ql.set(n),i.uniformMatrix3fv(this.addr,!1,Ql),Ne(e,n)}}function c0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ie(e,n))return;Jl.set(n),i.uniformMatrix4fv(this.addr,!1,Jl),Ne(e,n)}}function d0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function h0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function u0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function f0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function p0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function m0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function g0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function v0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function _0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Kl.compareFunction=Hc,r=Kl):r=pd,e.setTexture2D(t||r,s)}function x0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gd,s)}function y0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||vd,s)}function S0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||md,s)}function M0(i){switch(i){case 5126:return i0;case 35664:return s0;case 35665:return r0;case 35666:return o0;case 35674:return a0;case 35675:return l0;case 35676:return c0;case 5124:case 35670:return d0;case 35667:case 35671:return h0;case 35668:case 35672:return u0;case 35669:case 35673:return f0;case 5125:return p0;case 36294:return m0;case 36295:return g0;case 36296:return v0;case 35678:case 36198:case 36298:case 36306:case 35682:return _0;case 35679:case 36299:case 36307:return x0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return S0}}function b0(i,t){i.uniform1fv(this.addr,t)}function w0(i,t){const e=Zi(t,this.size,2);i.uniform2fv(this.addr,e)}function E0(i,t){const e=Zi(t,this.size,3);i.uniform3fv(this.addr,e)}function T0(i,t){const e=Zi(t,this.size,4);i.uniform4fv(this.addr,e)}function A0(i,t){const e=Zi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function C0(i,t){const e=Zi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function R0(i,t){const e=Zi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function P0(i,t){i.uniform1iv(this.addr,t)}function L0(i,t){i.uniform2iv(this.addr,t)}function D0(i,t){i.uniform3iv(this.addr,t)}function I0(i,t){i.uniform4iv(this.addr,t)}function N0(i,t){i.uniform1uiv(this.addr,t)}function U0(i,t){i.uniform2uiv(this.addr,t)}function F0(i,t){i.uniform3uiv(this.addr,t)}function k0(i,t){i.uniform4uiv(this.addr,t)}function O0(i,t,e){const n=this.cache,s=t.length,r=Ir(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||pd,r[o])}function B0(i,t,e){const n=this.cache,s=t.length,r=Ir(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gd,r[o])}function z0(i,t,e){const n=this.cache,s=t.length,r=Ir(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||vd,r[o])}function H0(i,t,e){const n=this.cache,s=t.length,r=Ir(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||md,r[o])}function V0(i){switch(i){case 5126:return b0;case 35664:return w0;case 35665:return E0;case 35666:return T0;case 35674:return A0;case 35675:return C0;case 35676:return R0;case 5124:case 35670:return P0;case 35667:case 35671:return L0;case 35668:case 35672:return D0;case 35669:case 35673:return I0;case 5125:return N0;case 36294:return U0;case 36295:return F0;case 36296:return k0;case 35678:case 36198:case 36298:case 36306:case 35682:return O0;case 35679:case 36299:case 36307:return B0;case 35680:case 36300:case 36308:case 36293:return z0;case 36289:case 36303:case 36311:case 36292:return H0}}class G0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=M0(e.type)}}class W0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V0(e.type)}}class $0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const xo=/(\w+)(\])?(\[|\.)?/g;function ec(i,t){i.seq.push(t),i.map[t.id]=t}function q0(i,t,e){const n=i.name,s=n.length;for(xo.lastIndex=0;;){const r=xo.exec(n),o=xo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ec(e,c===void 0?new G0(a,i,t):new W0(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new $0(a),ec(e,h)),e=h}}}class _r{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);q0(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function nc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const X0=37297;let Y0=0;function K0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ic=new Jt;function j0(i){oe._getMatrix(ic,oe.workingColorSpace,i);const t=`mat3( ${ic.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case yr:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function sc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+K0(i.getShaderSource(t),o)}else return s}function Z0(i,t){const e=j0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function J0(i,t){let e;switch(t){case Sh:e="Linear";break;case Mh:e="Reinhard";break;case bh:e="Cineon";break;case Pa:e="ACESFilmic";break;case Eh:e="AgX";break;case Th:e="Neutral";break;case wh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ar=new C;function Q0(){oe.getLuminanceCoefficients(ar);const i=ar.x.toFixed(4),t=ar.y.toFixed(4),e=ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hs).join(`
`)}function eg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ng(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function hs(i){return i!==""}function rc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function oc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ma(i){return i.replace(ig,rg)}const sg=new Map;function rg(i,t){let e=te[t];if(e===void 0){const n=sg.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ma(e)}const og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ac(i){return i.replace(og,ag)}function ag(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lc(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function lg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ac?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===th?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===An&&(t="SHADOWMAP_TYPE_VSM"),t}function cg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gi:case Wi:t="ENVMAP_TYPE_CUBE";break;case Rr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function dg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Wi:t="ENVMAP_MODE_REFRACTION";break}return t}function hg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cc:t="ENVMAP_BLENDING_MULTIPLY";break;case xh:t="ENVMAP_BLENDING_MIX";break;case yh:t="ENVMAP_BLENDING_ADD";break}return t}function ug(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function fg(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=lg(e),c=cg(e),d=dg(e),h=hg(e),f=ug(e),u=tg(e),g=eg(r),_=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(hs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(hs).join(`
`),p.length>0&&(p+=`
`)):(m=[lc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hs).join(`
`),p=[lc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?te.tonemapping_pars_fragment:"",e.toneMapping!==$n?J0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Z0("linearToOutputTexel",e.outputColorSpace),Q0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hs).join(`
`)),o=Ma(o),o=rc(o,e),o=oc(o,e),a=Ma(a),a=rc(a,e),a=oc(a,e),o=ac(o),a=ac(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=M+m+o,x=M+p+a,R=nc(s,s.VERTEX_SHADER,v),b=nc(s,s.FRAGMENT_SHADER,x);s.attachShader(_,R),s.attachShader(_,b),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(D){if(i.debug.checkShaderErrors){const B=s.getProgramInfoLog(_).trim(),G=s.getShaderInfoLog(R).trim(),K=s.getShaderInfoLog(b).trim();let V=!0,k=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,b);else{const U=sc(s,R,"vertex"),z=sc(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+B+`
`+U+`
`+z)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(G===""||K==="")&&(k=!1);k&&(D.diagnostics={runnable:V,programLog:B,vertexShader:{log:G,prefix:m},fragmentShader:{log:K,prefix:p}})}s.deleteShader(R),s.deleteShader(b),L=new _r(s,_),w=ng(s,_)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,X0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=b,this}let pg=0;class mg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new gg(t),e.set(t,n)),n}}class gg{constructor(t){this.id=pg++,this.code=t,this.usedTimes=0}}function vg(i,t,e,n,s,r,o){const a=new Wc,l=new mg,c=new Set,d=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let u=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,y,D,B,G){const K=B.fog,V=G.geometry,k=w.isMeshStandardMaterial?B.environment:null,U=(w.isMeshStandardMaterial?e:t).get(w.envMap||k),z=U&&U.mapping===Rr?U.image.height:null,Y=g[w.type];w.precision!==null&&(u=s.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));const et=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ot=et!==void 0?et.length:0;let xt=0;V.morphAttributes.position!==void 0&&(xt=1),V.morphAttributes.normal!==void 0&&(xt=2),V.morphAttributes.color!==void 0&&(xt=3);let Lt,Q,st,vt;if(Y){const mt=pn[Y];Lt=mt.vertexShader,Q=mt.fragmentShader}else Lt=w.vertexShader,Q=w.fragmentShader,l.update(w),st=l.getVertexShaderID(w),vt=l.getFragmentShaderID(w);const ct=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Dt=G.isInstancedMesh===!0,yt=G.isBatchedMesh===!0,at=!!w.map,Ut=!!w.matcap,ft=!!U,P=!!w.aoMap,Ft=!!w.lightMap,W=!!w.bumpMap,tt=!!w.normalMap,q=!!w.displacementMap,pt=!!w.emissiveMap,$=!!w.metalnessMap,T=!!w.roughnessMap,S=w.anisotropy>0,F=w.clearcoat>0,j=w.dispersion>0,I=w.iridescence>0,J=w.sheen>0,Et=w.transmission>0,gt=S&&!!w.anisotropyMap,bt=F&&!!w.clearcoatMap,Wt=F&&!!w.clearcoatNormalMap,ht=F&&!!w.clearcoatRoughnessMap,St=I&&!!w.iridescenceMap,Gt=I&&!!w.iridescenceThicknessMap,kt=J&&!!w.sheenColorMap,Tt=J&&!!w.sheenRoughnessMap,ee=!!w.specularMap,jt=!!w.specularColorMap,de=!!w.specularIntensityMap,O=Et&&!!w.transmissionMap,Ct=Et&&!!w.thicknessMap,nt=!!w.gradientMap,lt=!!w.alphaMap,Pt=w.alphaTest>0,Rt=!!w.alphaHash,Yt=!!w.extensions;let me=$n;w.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(me=i.toneMapping);const Ce={shaderID:Y,shaderType:w.type,shaderName:w.name,vertexShader:Lt,fragmentShader:Q,defines:w.defines,customVertexShaderID:st,customFragmentShaderID:vt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:yt,batchingColor:yt&&G._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&G.instanceColor!==null,instancingMorph:Dt&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:$i,alphaToCoverage:!!w.alphaToCoverage,map:at,matcap:Ut,envMap:ft,envMapMode:ft&&U.mapping,envMapCubeUVHeight:z,aoMap:P,lightMap:Ft,bumpMap:W,normalMap:tt,displacementMap:f&&q,emissiveMap:pt,normalMapObjectSpace:tt&&w.normalMapType===Ph,normalMapTangentSpace:tt&&w.normalMapType===zc,metalnessMap:$,roughnessMap:T,anisotropy:S,anisotropyMap:gt,clearcoat:F,clearcoatMap:bt,clearcoatNormalMap:Wt,clearcoatRoughnessMap:ht,dispersion:j,iridescence:I,iridescenceMap:St,iridescenceThicknessMap:Gt,sheen:J,sheenColorMap:kt,sheenRoughnessMap:Tt,specularMap:ee,specularColorMap:jt,specularIntensityMap:de,transmission:Et,transmissionMap:O,thicknessMap:Ct,gradientMap:nt,opaque:w.transparent===!1&&w.blending===zi&&w.alphaToCoverage===!1,alphaMap:lt,alphaTest:Pt,alphaHash:Rt,combine:w.combine,mapUv:at&&_(w.map.channel),aoMapUv:P&&_(w.aoMap.channel),lightMapUv:Ft&&_(w.lightMap.channel),bumpMapUv:W&&_(w.bumpMap.channel),normalMapUv:tt&&_(w.normalMap.channel),displacementMapUv:q&&_(w.displacementMap.channel),emissiveMapUv:pt&&_(w.emissiveMap.channel),metalnessMapUv:$&&_(w.metalnessMap.channel),roughnessMapUv:T&&_(w.roughnessMap.channel),anisotropyMapUv:gt&&_(w.anisotropyMap.channel),clearcoatMapUv:bt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&_(w.sheenRoughnessMap.channel),specularMapUv:ee&&_(w.specularMap.channel),specularColorMapUv:jt&&_(w.specularColorMap.channel),specularIntensityMapUv:de&&_(w.specularIntensityMap.channel),transmissionMapUv:O&&_(w.transmissionMap.channel),thicknessMapUv:Ct&&_(w.thicknessMap.channel),alphaMapUv:lt&&_(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(tt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!V.attributes.uv&&(at||lt),fog:!!K,useFog:w.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:dt,skinning:G.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:xt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:at&&w.map.isVideoTexture===!0&&oe.getTransfer(w.map.colorSpace)===he,decodeVideoTextureEmissive:pt&&w.emissiveMap.isVideoTexture===!0&&oe.getTransfer(w.emissiveMap.colorSpace)===he,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ye,flipSided:w.side===He,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Yt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&w.extensions.multiDraw===!0||yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function p(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const D in w.defines)y.push(D),y.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(M(y,w),v(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function M(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function v(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){const y=g[w.type];let D;if(y){const B=pn[y];D=lu.clone(B.uniforms)}else D=w.uniforms;return D}function R(w,y){let D;for(let B=0,G=d.length;B<G;B++){const K=d[B];if(K.cacheKey===y){D=K,++D.usedTimes;break}}return D===void 0&&(D=new fg(i,y,w,r),d.push(D)),D}function b(w){if(--w.usedTimes===0){const y=d.indexOf(w);d[y]=d[d.length-1],d.pop(),w.destroy()}}function A(w){l.remove(w)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:R,releaseProgram:b,releaseShaderCache:A,programs:d,dispose:L}}function _g(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function xg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function cc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,u,g,_,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:u,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=u,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),t++,p}function a(h,f,u,g,_,m){const p=o(h,f,u,g,_,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(h,f,u,g,_,m){const p=o(h,f,u,g,_,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||xg),n.length>1&&n.sort(f||cc),s.length>1&&s.sort(f||cc)}function d(){for(let h=t,f=i.length;h<f;h++){const u=i[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:d,sort:c}}function yg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new dc,i.set(n,[o])):s>=r.length?(o=new dc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Sg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Nt};break;case"SpotLight":e={position:new C,direction:new C,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function Mg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let bg=0;function wg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Eg(i){const t=new Sg,e=Mg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const s=new C,r=new ge,o=new ge;function a(c){let d=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let u=0,g=0,_=0,m=0,p=0,M=0,v=0,x=0,R=0,b=0,A=0;c.sort(wg);for(let w=0,y=c.length;w<y;w++){const D=c[w],B=D.color,G=D.intensity,K=D.distance,V=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=B.r*G,h+=B.g*G,f+=B.b*G;else if(D.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(D.sh.coefficients[k],G);A++}else if(D.isDirectionalLight){const k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const U=D.shadow,z=e.get(D);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,n.directionalShadow[u]=z,n.directionalShadowMap[u]=V,n.directionalShadowMatrix[u]=D.shadow.matrix,M++}n.directional[u]=k,u++}else if(D.isSpotLight){const k=t.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(B).multiplyScalar(G),k.distance=K,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,n.spot[_]=k;const U=D.shadow;if(D.map&&(n.spotLightMap[R]=D.map,R++,U.updateMatrices(D),D.castShadow&&b++),n.spotLightMatrix[_]=U.matrix,D.castShadow){const z=e.get(D);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=V,x++}_++}else if(D.isRectAreaLight){const k=t.get(D);k.color.copy(B).multiplyScalar(G),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=k,m++}else if(D.isPointLight){const k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){const U=D.shadow,z=e.get(D);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,z.shadowCameraNear=U.camera.near,z.shadowCameraFar=U.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=D.shadow.matrix,v++}n.point[g]=k,g++}else if(D.isHemisphereLight){const k=t.get(D);k.skyColor.copy(D.color).multiplyScalar(G),k.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==u||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==M||L.numPointShadows!==v||L.numSpotShadows!==x||L.numSpotMaps!==R||L.numLightProbes!==A)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+R-b,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,L.directionalLength=u,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=M,L.numPointShadows=v,L.numSpotShadows=x,L.numSpotMaps=R,L.numLightProbes=A,n.version=bg++)}function l(c,d){let h=0,f=0,u=0,g=0,_=0;const m=d.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const v=c[p];if(v.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(v.isSpotLight){const x=n.spot[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(v.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function hc(i){const t=new Eg(i),e=[],n=[];function s(d){c.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Tg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new hc(i),t.set(s,[a])):r>=o.length?(a=new hc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cg=`uniform sampler2D shadow_pass;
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
}`;function Rg(i,t,e){let n=new za;const s=new _t,r=new _t,o=new fe,a=new Zu({depthPacking:Rh}),l=new Ju,c={},d=e.maxTextureSize,h={[Xn]:He,[He]:Xn,[ye]:ye},f=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Ag,fragmentShader:Cg}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const g=new _e;g.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new rt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ac;let p=this.type;this.render=function(b,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const w=i.getRenderTarget(),y=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Wn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const G=p!==An&&this.type===An,K=p===An&&this.type!==An;for(let V=0,k=b.length;V<k;V++){const U=b[V],z=U.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const Y=z.getFrameExtents();if(s.multiply(Y),r.copy(z.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Y.x),s.x=r.x*Y.x,z.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Y.y),s.y=r.y*Y.y,z.mapSize.y=r.y)),z.map===null||G===!0||K===!0){const ot=this.type!==An?{minFilter:un,magFilter:un}:{};z.map!==null&&z.map.dispose(),z.map=new pi(s.x,s.y,ot),z.map.texture.name=U.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const et=z.getViewportCount();for(let ot=0;ot<et;ot++){const xt=z.getViewport(ot);o.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),B.viewport(o),z.updateMatrices(U,ot),n=z.getFrustum(),x(A,L,z.camera,U,this.type)}z.isPointLightShadow!==!0&&this.type===An&&M(z,L),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,y,D)};function M(b,A){const L=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new pi(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,L,f,_,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,L,u,_,null)}function v(b,A,L,w){let y=null;const D=L.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)y=D;else if(y=L.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const B=y.uuid,G=A.uuid;let K=c[B];K===void 0&&(K={},c[B]=K);let V=K[G];V===void 0&&(V=y.clone(),K[G]=V,A.addEventListener("dispose",R)),y=V}if(y.visible=A.visible,y.wireframe=A.wireframe,w===An?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:h[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const B=i.properties.get(y);B.light=L}return y}function x(b,A,L,w,y){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===An)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,b.matrixWorld);const G=t.update(b),K=b.material;if(Array.isArray(K)){const V=G.groups;for(let k=0,U=V.length;k<U;k++){const z=V[k],Y=K[z.materialIndex];if(Y&&Y.visible){const et=v(b,Y,w,y);b.onBeforeShadow(i,b,A,L,G,et,z),i.renderBufferDirect(L,null,G,et,b,z),b.onAfterShadow(i,b,A,L,G,et,z)}}}else if(K.visible){const V=v(b,K,w,y);b.onBeforeShadow(i,b,A,L,G,V,null),i.renderBufferDirect(L,null,G,V,b,null),b.onAfterShadow(i,b,A,L,G,V,null)}}const B=b.children;for(let G=0,K=B.length;G<K;G++)x(B[G],A,L,w,y)}function R(b){b.target.removeEventListener("dispose",R);for(const L in c){const w=c[L],y=b.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const Pg={[Uo]:Fo,[ko]:zo,[Oo]:Ho,[Vi]:Bo,[Fo]:Uo,[zo]:ko,[Ho]:Oo,[Bo]:Vi};function Lg(i,t){function e(){let O=!1;const Ct=new fe;let nt=null;const lt=new fe(0,0,0,0);return{setMask:function(Pt){nt!==Pt&&!O&&(i.colorMask(Pt,Pt,Pt,Pt),nt=Pt)},setLocked:function(Pt){O=Pt},setClear:function(Pt,Rt,Yt,me,Ce){Ce===!0&&(Pt*=me,Rt*=me,Yt*=me),Ct.set(Pt,Rt,Yt,me),lt.equals(Ct)===!1&&(i.clearColor(Pt,Rt,Yt,me),lt.copy(Ct))},reset:function(){O=!1,nt=null,lt.set(-1,0,0,0)}}}function n(){let O=!1,Ct=!1,nt=null,lt=null,Pt=null;return{setReversed:function(Rt){if(Ct!==Rt){const Yt=t.get("EXT_clip_control");Rt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),Ct=Rt;const me=Pt;Pt=null,this.setClear(me)}},getReversed:function(){return Ct},setTest:function(Rt){Rt?ct(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Rt){nt!==Rt&&!O&&(i.depthMask(Rt),nt=Rt)},setFunc:function(Rt){if(Ct&&(Rt=Pg[Rt]),lt!==Rt){switch(Rt){case Uo:i.depthFunc(i.NEVER);break;case Fo:i.depthFunc(i.ALWAYS);break;case ko:i.depthFunc(i.LESS);break;case Vi:i.depthFunc(i.LEQUAL);break;case Oo:i.depthFunc(i.EQUAL);break;case Bo:i.depthFunc(i.GEQUAL);break;case zo:i.depthFunc(i.GREATER);break;case Ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=Rt}},setLocked:function(Rt){O=Rt},setClear:function(Rt){Pt!==Rt&&(Ct&&(Rt=1-Rt),i.clearDepth(Rt),Pt=Rt)},reset:function(){O=!1,nt=null,lt=null,Pt=null,Ct=!1}}}function s(){let O=!1,Ct=null,nt=null,lt=null,Pt=null,Rt=null,Yt=null,me=null,Ce=null;return{setTest:function(mt){O||(mt?ct(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(mt){Ct!==mt&&!O&&(i.stencilMask(mt),Ct=mt)},setFunc:function(mt,It,Xt){(nt!==mt||lt!==It||Pt!==Xt)&&(i.stencilFunc(mt,It,Xt),nt=mt,lt=It,Pt=Xt)},setOp:function(mt,It,Xt){(Rt!==mt||Yt!==It||me!==Xt)&&(i.stencilOp(mt,It,Xt),Rt=mt,Yt=It,me=Xt)},setLocked:function(mt){O=mt},setClear:function(mt){Ce!==mt&&(i.clearStencil(mt),Ce=mt)},reset:function(){O=!1,Ct=null,nt=null,lt=null,Pt=null,Rt=null,Yt=null,me=null,Ce=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let d={},h={},f=new WeakMap,u=[],g=null,_=!1,m=null,p=null,M=null,v=null,x=null,R=null,b=null,A=new Nt(0,0,0),L=0,w=!1,y=null,D=null,B=null,G=null,K=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,U=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(z)[1]),k=U>=1):z.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),k=U>=2);let Y=null,et={};const ot=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),Lt=new fe().fromArray(ot),Q=new fe().fromArray(xt);function st(O,Ct,nt,lt){const Pt=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(O,Rt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<nt;Yt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(Ct,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(Ct+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return Rt}const vt={};vt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(i.DEPTH_TEST),o.setFunc(Vi),W(!1),tt(sl),ct(i.CULL_FACE),P(Wn);function ct(O){d[O]!==!0&&(i.enable(O),d[O]=!0)}function dt(O){d[O]!==!1&&(i.disable(O),d[O]=!1)}function Dt(O,Ct){return h[O]!==Ct?(i.bindFramebuffer(O,Ct),h[O]=Ct,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ct),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ct),!0):!1}function yt(O,Ct){let nt=u,lt=!1;if(O){nt=f.get(Ct),nt===void 0&&(nt=[],f.set(Ct,nt));const Pt=O.textures;if(nt.length!==Pt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Yt=Pt.length;Rt<Yt;Rt++)nt[Rt]=i.COLOR_ATTACHMENT0+Rt;nt.length=Pt.length,lt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,lt=!0);lt&&i.drawBuffers(nt)}function at(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const Ut={[oi]:i.FUNC_ADD,[nh]:i.FUNC_SUBTRACT,[ih]:i.FUNC_REVERSE_SUBTRACT};Ut[sh]=i.MIN,Ut[rh]=i.MAX;const ft={[oh]:i.ZERO,[ah]:i.ONE,[lh]:i.SRC_COLOR,[Io]:i.SRC_ALPHA,[ph]:i.SRC_ALPHA_SATURATE,[uh]:i.DST_COLOR,[dh]:i.DST_ALPHA,[ch]:i.ONE_MINUS_SRC_COLOR,[No]:i.ONE_MINUS_SRC_ALPHA,[fh]:i.ONE_MINUS_DST_COLOR,[hh]:i.ONE_MINUS_DST_ALPHA,[mh]:i.CONSTANT_COLOR,[gh]:i.ONE_MINUS_CONSTANT_COLOR,[vh]:i.CONSTANT_ALPHA,[_h]:i.ONE_MINUS_CONSTANT_ALPHA};function P(O,Ct,nt,lt,Pt,Rt,Yt,me,Ce,mt){if(O===Wn){_===!0&&(dt(i.BLEND),_=!1);return}if(_===!1&&(ct(i.BLEND),_=!0),O!==eh){if(O!==m||mt!==w){if((p!==oi||x!==oi)&&(i.blendEquation(i.FUNC_ADD),p=oi,x=oi),mt)switch(O){case zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFunc(i.ONE,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case al:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,v=null,R=null,b=null,A.set(0,0,0),L=0,m=O,w=mt}return}Pt=Pt||Ct,Rt=Rt||nt,Yt=Yt||lt,(Ct!==p||Pt!==x)&&(i.blendEquationSeparate(Ut[Ct],Ut[Pt]),p=Ct,x=Pt),(nt!==M||lt!==v||Rt!==R||Yt!==b)&&(i.blendFuncSeparate(ft[nt],ft[lt],ft[Rt],ft[Yt]),M=nt,v=lt,R=Rt,b=Yt),(me.equals(A)===!1||Ce!==L)&&(i.blendColor(me.r,me.g,me.b,Ce),A.copy(me),L=Ce),m=O,w=!1}function Ft(O,Ct){O.side===ye?dt(i.CULL_FACE):ct(i.CULL_FACE);let nt=O.side===He;Ct&&(nt=!nt),W(nt),O.blending===zi&&O.transparent===!1?P(Wn):P(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const lt=O.stencilWrite;a.setTest(lt),lt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),pt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function W(O){y!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),y=O)}function tt(O){O!==Jd?(ct(i.CULL_FACE),O!==D&&(O===sl?i.cullFace(i.BACK):O===Qd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),D=O}function q(O){O!==B&&(k&&i.lineWidth(O),B=O)}function pt(O,Ct,nt){O?(ct(i.POLYGON_OFFSET_FILL),(G!==Ct||K!==nt)&&(i.polygonOffset(Ct,nt),G=Ct,K=nt)):dt(i.POLYGON_OFFSET_FILL)}function $(O){O?ct(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function T(O){O===void 0&&(O=i.TEXTURE0+V-1),Y!==O&&(i.activeTexture(O),Y=O)}function S(O,Ct,nt){nt===void 0&&(Y===null?nt=i.TEXTURE0+V-1:nt=Y);let lt=et[nt];lt===void 0&&(lt={type:void 0,texture:void 0},et[nt]=lt),(lt.type!==O||lt.texture!==Ct)&&(Y!==nt&&(i.activeTexture(nt),Y=nt),i.bindTexture(O,Ct||vt[O]),lt.type=O,lt.texture=Ct)}function F(){const O=et[Y];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function j(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function I(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Et(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function bt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Wt(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ht(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function St(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Gt(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function kt(O){Lt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Lt.copy(O))}function Tt(O){Q.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Q.copy(O))}function ee(O,Ct){let nt=c.get(Ct);nt===void 0&&(nt=new WeakMap,c.set(Ct,nt));let lt=nt.get(O);lt===void 0&&(lt=i.getUniformBlockIndex(Ct,O.name),nt.set(O,lt))}function jt(O,Ct){const lt=c.get(Ct).get(O);l.get(Ct)!==lt&&(i.uniformBlockBinding(Ct,lt,O.__bindingPointIndex),l.set(Ct,lt))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},Y=null,et={},h={},f=new WeakMap,u=[],g=null,_=!1,m=null,p=null,M=null,v=null,x=null,R=null,b=null,A=new Nt(0,0,0),L=0,w=!1,y=null,D=null,B=null,G=null,K=null,Lt.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:dt,bindFramebuffer:Dt,drawBuffers:yt,useProgram:at,setBlending:P,setMaterial:Ft,setFlipSided:W,setCullFace:tt,setLineWidth:q,setPolygonOffset:pt,setScissorTest:$,activeTexture:T,bindTexture:S,unbindTexture:F,compressedTexImage2D:j,compressedTexImage3D:I,texImage2D:St,texImage3D:Gt,updateUBOMapping:ee,uniformBlockBinding:jt,texStorage2D:Wt,texStorage3D:ht,texSubImage2D:J,texSubImage3D:Et,compressedTexSubImage2D:gt,compressedTexSubImage3D:bt,scissor:kt,viewport:Tt,reset:de}}function Dg(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,d=new WeakMap;let h;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,S){return u?new OffscreenCanvas(T,S):Mr("canvas")}function _(T,S,F){let j=1;const I=$(T);if((I.width>F||I.height>F)&&(j=F/Math.max(I.width,I.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const J=Math.floor(j*I.width),Et=Math.floor(j*I.height);h===void 0&&(h=g(J,Et));const gt=S?g(J,Et):h;return gt.width=J,gt.height=Et,gt.getContext("2d").drawImage(T,0,0,J,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+J+"x"+Et+")."),gt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(T,S,F,j,I=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let J=S;if(S===i.RED&&(F===i.FLOAT&&(J=i.R32F),F===i.HALF_FLOAT&&(J=i.R16F),F===i.UNSIGNED_BYTE&&(J=i.R8)),S===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.R8UI),F===i.UNSIGNED_SHORT&&(J=i.R16UI),F===i.UNSIGNED_INT&&(J=i.R32UI),F===i.BYTE&&(J=i.R8I),F===i.SHORT&&(J=i.R16I),F===i.INT&&(J=i.R32I)),S===i.RG&&(F===i.FLOAT&&(J=i.RG32F),F===i.HALF_FLOAT&&(J=i.RG16F),F===i.UNSIGNED_BYTE&&(J=i.RG8)),S===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RG8UI),F===i.UNSIGNED_SHORT&&(J=i.RG16UI),F===i.UNSIGNED_INT&&(J=i.RG32UI),F===i.BYTE&&(J=i.RG8I),F===i.SHORT&&(J=i.RG16I),F===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RGB8UI),F===i.UNSIGNED_SHORT&&(J=i.RGB16UI),F===i.UNSIGNED_INT&&(J=i.RGB32UI),F===i.BYTE&&(J=i.RGB8I),F===i.SHORT&&(J=i.RGB16I),F===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),F===i.UNSIGNED_INT&&(J=i.RGBA32UI),F===i.BYTE&&(J=i.RGBA8I),F===i.SHORT&&(J=i.RGBA16I),F===i.INT&&(J=i.RGBA32I)),S===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),S===i.RGBA){const Et=I?yr:oe.getTransfer(j);F===i.FLOAT&&(J=i.RGBA32F),F===i.HALF_FLOAT&&(J=i.RGBA16F),F===i.UNSIGNED_BYTE&&(J=Et===he?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(T,S){let F;return T?S===null||S===fi||S===ys?F=i.DEPTH24_STENCIL8:S===Rn?F=i.DEPTH32F_STENCIL8:S===xs&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===fi||S===ys?F=i.DEPTH_COMPONENT24:S===Rn?F=i.DEPTH_COMPONENT32F:S===xs&&(F=i.DEPTH_COMPONENT16),F}function R(T,S){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==un&&T.minFilter!==mn?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function b(T){const S=T.target;S.removeEventListener("dispose",b),L(S),S.isVideoTexture&&d.delete(S)}function A(T){const S=T.target;S.removeEventListener("dispose",A),y(S)}function L(T){const S=n.get(T);if(S.__webglInit===void 0)return;const F=T.source,j=f.get(F);if(j){const I=j[S.__cacheKey];I.usedTimes--,I.usedTimes===0&&w(T),Object.keys(j).length===0&&f.delete(F)}n.remove(T)}function w(T){const S=n.get(T);i.deleteTexture(S.__webglTexture);const F=T.source,j=f.get(F);delete j[S.__cacheKey],o.memory.textures--}function y(T){const S=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let I=0;I<S.__webglFramebuffer[j].length;I++)i.deleteFramebuffer(S.__webglFramebuffer[j][I]);else i.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)i.deleteFramebuffer(S.__webglFramebuffer[j]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const F=T.textures;for(let j=0,I=F.length;j<I;j++){const J=n.get(F[j]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(F[j])}n.remove(T)}let D=0;function B(){D=0}function G(){const T=D;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),D+=1,T}function K(T){const S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function V(T,S){const F=n.get(T);if(T.isVideoTexture&&q(T),T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){const j=T.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(F,T,S);return}}e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+S)}function k(T,S){const F=n.get(T);if(T.version>0&&F.__version!==T.version){Q(F,T,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+S)}function U(T,S){const F=n.get(T);if(T.version>0&&F.__version!==T.version){Q(F,T,S);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+S)}function z(T,S){const F=n.get(T);if(T.version>0&&F.__version!==T.version){st(F,T,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+S)}const Y={[_s]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[Wo]:i.MIRRORED_REPEAT},et={[un]:i.NEAREST,[Ah]:i.NEAREST_MIPMAP_NEAREST,[Ns]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Or]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},ot={[Lh]:i.NEVER,[kh]:i.ALWAYS,[Dh]:i.LESS,[Hc]:i.LEQUAL,[Ih]:i.EQUAL,[Fh]:i.GEQUAL,[Nh]:i.GREATER,[Uh]:i.NOTEQUAL};function xt(T,S){if(S.type===Rn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===mn||S.magFilter===Or||S.magFilter===Ns||S.magFilter===di||S.minFilter===mn||S.minFilter===Or||S.minFilter===Ns||S.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Y[S.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Y[S.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Y[S.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,et[S.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,et[S.minFilter]),S.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ot[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===un||S.minFilter!==Ns&&S.minFilter!==di||S.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Lt(T,S){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",b));const j=S.source;let I=f.get(j);I===void 0&&(I={},f.set(j,I));const J=K(S);if(J!==T.__cacheKey){I[J]===void 0&&(I[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),I[J].usedTimes++;const Et=I[T.__cacheKey];Et!==void 0&&(I[T.__cacheKey].usedTimes--,Et.usedTimes===0&&w(S)),T.__cacheKey=J,T.__webglTexture=I[J].texture}return F}function Q(T,S,F){let j=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=i.TEXTURE_3D);const I=Lt(T,S),J=S.source;e.bindTexture(j,T.__webglTexture,i.TEXTURE0+F);const Et=n.get(J);if(J.version!==Et.__version||I===!0){e.activeTexture(i.TEXTURE0+F);const gt=oe.getPrimaries(oe.workingColorSpace),bt=S.colorSpace===Cn?null:oe.getPrimaries(S.colorSpace),Wt=S.colorSpace===Cn||gt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let ht=_(S.image,!1,s.maxTextureSize);ht=pt(S,ht);const St=r.convert(S.format,S.colorSpace),Gt=r.convert(S.type);let kt=v(S.internalFormat,St,Gt,S.colorSpace,S.isVideoTexture);xt(j,S);let Tt;const ee=S.mipmaps,jt=S.isVideoTexture!==!0,de=Et.__version===void 0||I===!0,O=J.dataReady,Ct=R(S,ht);if(S.isDepthTexture)kt=x(S.format===Ms,S.type),de&&(jt?e.texStorage2D(i.TEXTURE_2D,1,kt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,kt,ht.width,ht.height,0,St,Gt,null));else if(S.isDataTexture)if(ee.length>0){jt&&de&&e.texStorage2D(i.TEXTURE_2D,Ct,kt,ee[0].width,ee[0].height);for(let nt=0,lt=ee.length;nt<lt;nt++)Tt=ee[nt],jt?O&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Tt.width,Tt.height,St,Gt,Tt.data):e.texImage2D(i.TEXTURE_2D,nt,kt,Tt.width,Tt.height,0,St,Gt,Tt.data);S.generateMipmaps=!1}else jt?(de&&e.texStorage2D(i.TEXTURE_2D,Ct,kt,ht.width,ht.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht.width,ht.height,St,Gt,ht.data)):e.texImage2D(i.TEXTURE_2D,0,kt,ht.width,ht.height,0,St,Gt,ht.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){jt&&de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,kt,ee[0].width,ee[0].height,ht.depth);for(let nt=0,lt=ee.length;nt<lt;nt++)if(Tt=ee[nt],S.format!==hn)if(St!==null)if(jt){if(O)if(S.layerUpdates.size>0){const Pt=Vl(Tt.width,Tt.height,S.format,S.type);for(const Rt of S.layerUpdates){const Yt=Tt.data.subarray(Rt*Pt/Tt.data.BYTES_PER_ELEMENT,(Rt+1)*Pt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,Rt,Tt.width,Tt.height,1,St,Yt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Tt.width,Tt.height,ht.depth,St,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,kt,Tt.width,Tt.height,ht.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Tt.width,Tt.height,ht.depth,St,Gt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,kt,Tt.width,Tt.height,ht.depth,0,St,Gt,Tt.data)}else{jt&&de&&e.texStorage2D(i.TEXTURE_2D,Ct,kt,ee[0].width,ee[0].height);for(let nt=0,lt=ee.length;nt<lt;nt++)Tt=ee[nt],S.format!==hn?St!==null?jt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Tt.width,Tt.height,St,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,kt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?O&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Tt.width,Tt.height,St,Gt,Tt.data):e.texImage2D(i.TEXTURE_2D,nt,kt,Tt.width,Tt.height,0,St,Gt,Tt.data)}else if(S.isDataArrayTexture)if(jt){if(de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,kt,ht.width,ht.height,ht.depth),O)if(S.layerUpdates.size>0){const nt=Vl(ht.width,ht.height,S.format,S.type);for(const lt of S.layerUpdates){const Pt=ht.data.subarray(lt*nt/ht.data.BYTES_PER_ELEMENT,(lt+1)*nt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,ht.width,ht.height,1,St,Gt,Pt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,St,Gt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,ht.width,ht.height,ht.depth,0,St,Gt,ht.data);else if(S.isData3DTexture)jt?(de&&e.texStorage3D(i.TEXTURE_3D,Ct,kt,ht.width,ht.height,ht.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,St,Gt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,kt,ht.width,ht.height,ht.depth,0,St,Gt,ht.data);else if(S.isFramebufferTexture){if(de)if(jt)e.texStorage2D(i.TEXTURE_2D,Ct,kt,ht.width,ht.height);else{let nt=ht.width,lt=ht.height;for(let Pt=0;Pt<Ct;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,kt,nt,lt,0,St,Gt,null),nt>>=1,lt>>=1}}else if(ee.length>0){if(jt&&de){const nt=$(ee[0]);e.texStorage2D(i.TEXTURE_2D,Ct,kt,nt.width,nt.height)}for(let nt=0,lt=ee.length;nt<lt;nt++)Tt=ee[nt],jt?O&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,St,Gt,Tt):e.texImage2D(i.TEXTURE_2D,nt,kt,St,Gt,Tt);S.generateMipmaps=!1}else if(jt){if(de){const nt=$(ht);e.texStorage2D(i.TEXTURE_2D,Ct,kt,nt.width,nt.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Gt,ht)}else e.texImage2D(i.TEXTURE_2D,0,kt,St,Gt,ht);m(S)&&p(j),Et.__version=J.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function st(T,S,F){if(S.image.length!==6)return;const j=Lt(T,S),I=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+F);const J=n.get(I);if(I.version!==J.__version||j===!0){e.activeTexture(i.TEXTURE0+F);const Et=oe.getPrimaries(oe.workingColorSpace),gt=S.colorSpace===Cn?null:oe.getPrimaries(S.colorSpace),bt=S.colorSpace===Cn||Et===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Wt=S.isCompressedTexture||S.image[0].isCompressedTexture,ht=S.image[0]&&S.image[0].isDataTexture,St=[];for(let lt=0;lt<6;lt++)!Wt&&!ht?St[lt]=_(S.image[lt],!0,s.maxCubemapSize):St[lt]=ht?S.image[lt].image:S.image[lt],St[lt]=pt(S,St[lt]);const Gt=St[0],kt=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type),ee=v(S.internalFormat,kt,Tt,S.colorSpace),jt=S.isVideoTexture!==!0,de=J.__version===void 0||j===!0,O=I.dataReady;let Ct=R(S,Gt);xt(i.TEXTURE_CUBE_MAP,S);let nt;if(Wt){jt&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,ee,Gt.width,Gt.height);for(let lt=0;lt<6;lt++){nt=St[lt].mipmaps;for(let Pt=0;Pt<nt.length;Pt++){const Rt=nt[Pt];S.format!==hn?kt!==null?jt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Pt,0,0,Rt.width,Rt.height,kt,Rt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Pt,ee,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Pt,0,0,Rt.width,Rt.height,kt,Tt,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Pt,ee,Rt.width,Rt.height,0,kt,Tt,Rt.data)}}}else{if(nt=S.mipmaps,jt&&de){nt.length>0&&Ct++;const lt=$(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,ee,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(ht){jt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,St[lt].width,St[lt].height,kt,Tt,St[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ee,St[lt].width,St[lt].height,0,kt,Tt,St[lt].data);for(let Pt=0;Pt<nt.length;Pt++){const Yt=nt[Pt].image[lt].image;jt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Pt+1,0,0,Yt.width,Yt.height,kt,Tt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Pt+1,ee,Yt.width,Yt.height,0,kt,Tt,Yt.data)}}else{jt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,kt,Tt,St[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ee,kt,Tt,St[lt]);for(let Pt=0;Pt<nt.length;Pt++){const Rt=nt[Pt];jt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Pt+1,0,0,kt,Tt,Rt.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Pt+1,ee,kt,Tt,Rt.image[lt])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),J.__version=I.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function vt(T,S,F,j,I,J){const Et=r.convert(F.format,F.colorSpace),gt=r.convert(F.type),bt=v(F.internalFormat,Et,gt,F.colorSpace),Wt=n.get(S),ht=n.get(F);if(ht.__renderTarget=S,!Wt.__hasExternalTextures){const St=Math.max(1,S.width>>J),Gt=Math.max(1,S.height>>J);I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?e.texImage3D(I,J,bt,St,Gt,S.depth,0,Et,gt,null):e.texImage2D(I,J,bt,St,Gt,0,Et,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,I,ht.__webglTexture,0,W(S)):(I===i.TEXTURE_2D||I>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,I,ht.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(T,S,F){if(i.bindRenderbuffer(i.RENDERBUFFER,T),S.depthBuffer){const j=S.depthTexture,I=j&&j.isDepthTexture?j.type:null,J=x(S.stencilBuffer,I),Et=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=W(S);tt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,J,S.width,S.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,J,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,J,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,T)}else{const j=S.textures;for(let I=0;I<j.length;I++){const J=j[I],Et=r.convert(J.format,J.colorSpace),gt=r.convert(J.type),bt=v(J.internalFormat,Et,gt,J.colorSpace),Wt=W(S);F&&tt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,bt,S.width,S.height):tt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt,bt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,bt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(S.depthTexture);j.__renderTarget=S,(!j.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);const I=j.__webglTexture,J=W(S);if(S.depthTexture.format===Ss)tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,I,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,I,0);else if(S.depthTexture.format===Ms)tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,I,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,I,0);else throw new Error("Unknown depthTexture format")}function Dt(T){const S=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){const j=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){const I=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",I)};j.addEventListener("dispose",I),S.__depthDisposeCallback=I}S.__boundDepthTexture=j}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");dt(S.__webglFramebuffer,T)}else if(F){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=i.createRenderbuffer(),ct(S.__webglDepthbuffer[j],T,!1);else{const I=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,I,i.RENDERBUFFER,J)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ct(S.__webglDepthbuffer,T,!1);else{const j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,I),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,I)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(T,S,F){const j=n.get(T);S!==void 0&&vt(j.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Dt(T)}function at(T){const S=T.texture,F=n.get(T),j=n.get(S);T.addEventListener("dispose",A);const I=T.textures,J=T.isWebGLCubeRenderTarget===!0,Et=I.length>1;if(Et||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=S.version,o.memory.textures++),J){F.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer[gt]=[];for(let bt=0;bt<S.mipmaps.length;bt++)F.__webglFramebuffer[gt][bt]=i.createFramebuffer()}else F.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer=[];for(let gt=0;gt<S.mipmaps.length;gt++)F.__webglFramebuffer[gt]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Et)for(let gt=0,bt=I.length;gt<bt;gt++){const Wt=n.get(I[gt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&tt(T)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let gt=0;gt<I.length;gt++){const bt=I[gt];F.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[gt]);const Wt=r.convert(bt.format,bt.colorSpace),ht=r.convert(bt.type),St=v(bt.internalFormat,Wt,ht,bt.colorSpace,T.isXRRenderTarget===!0),Gt=W(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,St,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,F.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(F.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),xt(i.TEXTURE_CUBE_MAP,S);for(let gt=0;gt<6;gt++)if(S.mipmaps&&S.mipmaps.length>0)for(let bt=0;bt<S.mipmaps.length;bt++)vt(F.__webglFramebuffer[gt][bt],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,bt);else vt(F.__webglFramebuffer[gt],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let gt=0,bt=I.length;gt<bt;gt++){const Wt=I[gt],ht=n.get(Wt);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture),xt(i.TEXTURE_2D,Wt),vt(F.__webglFramebuffer,T,Wt,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,0),m(Wt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(gt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,j.__webglTexture),xt(gt,S),S.mipmaps&&S.mipmaps.length>0)for(let bt=0;bt<S.mipmaps.length;bt++)vt(F.__webglFramebuffer[bt],T,S,i.COLOR_ATTACHMENT0,gt,bt);else vt(F.__webglFramebuffer,T,S,i.COLOR_ATTACHMENT0,gt,0);m(S)&&p(gt),e.unbindTexture()}T.depthBuffer&&Dt(T)}function Ut(T){const S=T.textures;for(let F=0,j=S.length;F<j;F++){const I=S[F];if(m(I)){const J=M(T),Et=n.get(I).__webglTexture;e.bindTexture(J,Et),p(J),e.unbindTexture()}}}const ft=[],P=[];function Ft(T){if(T.samples>0){if(tt(T)===!1){const S=T.textures,F=T.width,j=T.height;let I=i.COLOR_BUFFER_BIT;const J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(T),gt=S.length>1;if(gt)for(let bt=0;bt<S.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let bt=0;bt<S.length;bt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(I|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(I|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[bt]);const Wt=n.get(S[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Wt,0)}i.blitFramebuffer(0,0,F,j,0,0,F,j,I,i.NEAREST),l===!0&&(ft.length=0,P.length=0,ft.push(i.COLOR_ATTACHMENT0+bt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ft.push(J),P.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let bt=0;bt<S.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[bt]);const Wt=n.get(S[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const S=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function W(T){return Math.min(s.maxSamples,T.samples)}function tt(T){const S=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function q(T){const S=o.render.frame;d.get(T)!==S&&(d.set(T,S),T.update())}function pt(T,S){const F=T.colorSpace,j=T.format,I=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==$i&&F!==Cn&&(oe.getTransfer(F)===he?(j!==hn||I!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),S}function $(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=B,this.setTexture2D=V,this.setTexture2DArray=k,this.setTexture3D=U,this.setTextureCube=z,this.rebindTextures=yt,this.setupRenderTarget=at,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=tt}function Ig(i,t){function e(n,s=Cn){let r;const o=oe.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===Da)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pc)return i.BYTE;if(n===Lc)return i.SHORT;if(n===xs)return i.UNSIGNED_SHORT;if(n===La)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===As)return i.HALF_FLOAT;if(n===Ic)return i.ALPHA;if(n===Nc)return i.RGB;if(n===hn)return i.RGBA;if(n===Uc)return i.LUMINANCE;if(n===Fc)return i.LUMINANCE_ALPHA;if(n===Ss)return i.DEPTH_COMPONENT;if(n===Ms)return i.DEPTH_STENCIL;if(n===kc)return i.RED;if(n===Na)return i.RED_INTEGER;if(n===Oc)return i.RG;if(n===Ua)return i.RG_INTEGER;if(n===Fa)return i.RGBA_INTEGER;if(n===hr||n===ur||n===fr||n===pr)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===qo||n===Xo||n===Yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ko||n===jo||n===Zo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ko||n===jo)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zo)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jo||n===Qo||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===da||n===ha)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jo)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ta)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ea)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===na)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ia)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ra)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===aa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===la)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ca)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===da)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ha)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mr||n===ua||n===fa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mr)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ua)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===pa||n===ma||n===ga)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===mr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ga)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Ng=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ug=`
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

}`;class Fg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new We,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new vn({vertexShader:Ng,fragmentShader:Ug,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new rt(new ji(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kg extends vi{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,h=null,f=null,u=null,g=null;const _=new Fg,m=e.getContextAttributes();let p=null,M=null;const v=[],x=[],R=new _t;let b=null;const A=new Ye;A.viewport=new fe;const L=new Ye;L.viewport=new fe;const w=[A,L],y=new nf;let D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let st=v[Q];return st===void 0&&(st=new ro,v[Q]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Q){let st=v[Q];return st===void 0&&(st=new ro,v[Q]=st),st.getGripSpace()},this.getHand=function(Q){let st=v[Q];return st===void 0&&(st=new ro,v[Q]=st),st.getHandSpace()};function G(Q){const st=x.indexOf(Q.inputSource);if(st===-1)return;const vt=v[st];vt!==void 0&&(vt.update(Q.inputSource,Q.frame,c||o),vt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function K(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",V);for(let Q=0;Q<v.length;Q++){const st=x[Q];st!==null&&(x[Q]=null,v[Q].disconnect(st))}D=null,B=null,_.reset(),t.setRenderTarget(p),u=null,f=null,h=null,s=null,M=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",K),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,ct=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=m.stencil?Ms:Ss,ct=m.stencil?ys:fi);const Dt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(Dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new pi(f.textureWidth,f.textureHeight,{format:hn,type:In,depthTexture:new Qc(f.textureWidth,f.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const vt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new pi(u.framebufferWidth,u.framebufferHeight,{format:hn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function V(Q){for(let st=0;st<Q.removed.length;st++){const vt=Q.removed[st],ct=x.indexOf(vt);ct>=0&&(x[ct]=null,v[ct].disconnect(vt))}for(let st=0;st<Q.added.length;st++){const vt=Q.added[st];let ct=x.indexOf(vt);if(ct===-1){for(let Dt=0;Dt<v.length;Dt++)if(Dt>=x.length){x.push(vt),ct=Dt;break}else if(x[Dt]===null){x[Dt]=vt,ct=Dt;break}if(ct===-1)break}const dt=v[ct];dt&&dt.connect(vt)}}const k=new C,U=new C;function z(Q,st,vt){k.setFromMatrixPosition(st.matrixWorld),U.setFromMatrixPosition(vt.matrixWorld);const ct=k.distanceTo(U),dt=st.projectionMatrix.elements,Dt=vt.projectionMatrix.elements,yt=dt[14]/(dt[10]-1),at=dt[14]/(dt[10]+1),Ut=(dt[9]+1)/dt[5],ft=(dt[9]-1)/dt[5],P=(dt[8]-1)/dt[0],Ft=(Dt[8]+1)/Dt[0],W=yt*P,tt=yt*Ft,q=ct/(-P+Ft),pt=q*-P;if(st.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(pt),Q.translateZ(q),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),dt[10]===-1)Q.projectionMatrix.copy(st.projectionMatrix),Q.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const $=yt+q,T=at+q,S=W-pt,F=tt+(ct-pt),j=Ut*at/T*$,I=ft*at/T*$;Q.projectionMatrix.makePerspective(S,F,j,I,$,T),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Y(Q,st){st===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(st.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let st=Q.near,vt=Q.far;_.texture!==null&&(_.depthNear>0&&(st=_.depthNear),_.depthFar>0&&(vt=_.depthFar)),y.near=L.near=A.near=st,y.far=L.far=A.far=vt,(D!==y.near||B!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),D=y.near,B=y.far),A.layers.mask=Q.layers.mask|2,L.layers.mask=Q.layers.mask|4,y.layers.mask=A.layers.mask|L.layers.mask;const ct=Q.parent,dt=y.cameras;Y(y,ct);for(let Dt=0;Dt<dt.length;Dt++)Y(dt[Dt],ct);dt.length===2?z(y,A,L):y.projectionMatrix.copy(A.projectionMatrix),et(Q,y,ct)};function et(Q,st,vt){vt===null?Q.matrix.copy(st.matrixWorld):(Q.matrix.copy(vt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(st.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(st.projectionMatrix),Q.projectionMatrixInverse.copy(st.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=va*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let ot=null;function xt(Q,st){if(d=st.getViewerPose(c||o),g=st,d!==null){const vt=d.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let ct=!1;vt.length!==y.cameras.length&&(y.cameras.length=0,ct=!0);for(let yt=0;yt<vt.length;yt++){const at=vt[yt];let Ut=null;if(u!==null)Ut=u.getViewport(at);else{const P=h.getViewSubImage(f,at);Ut=P.viewport,yt===0&&(t.setRenderTargetTextures(M,P.colorTexture,P.depthStencilTexture),t.setRenderTarget(M))}let ft=w[yt];ft===void 0&&(ft=new Ye,ft.layers.enable(yt),ft.viewport=new fe,w[yt]=ft),ft.matrix.fromArray(at.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(at.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),yt===0&&(y.matrix.copy(ft.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ct===!0&&y.cameras.push(ft)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){const yt=h.getDepthInformation(vt[0]);yt&&yt.isValid&&yt.texture&&_.init(t,yt,s.renderState)}}for(let vt=0;vt<v.length;vt++){const ct=x[vt],dt=v[vt];ct!==null&&dt!==void 0&&dt.update(ct,st,c||o)}ot&&ot(Q,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const Lt=new fd;Lt.setAnimationLoop(xt),this.setAnimationLoop=function(Q){ot=Q},this.dispose=function(){}}}const ii=new gn,Og=new ge;function Bg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Yc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===He&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===He&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),v=M.envMap,x=M.envMapRotation;v&&(m.envMap.value=v,ii.copy(x),ii.x*=-1,ii.y*=-1,ii.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),m.envMapRotation.value.setFromMatrix4(Og.makeRotationFromEuler(ii)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zg(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){const x=v.program;n.uniformBlockBinding(M,x)}function c(M,v){let x=s[M.id];x===void 0&&(g(M),x=d(M),s[M.id]=x,M.addEventListener("dispose",m));const R=v.program;n.updateUBOMapping(M,R);const b=t.render.frame;r[M.id]!==b&&(f(M),r[M.id]=b)}function d(M){const v=h();M.__bindingPointIndex=v;const x=i.createBuffer(),R=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,R,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const v=s[M.id],x=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,A=x.length;b<A;b++){const L=Array.isArray(x[b])?x[b]:[x[b]];for(let w=0,y=L.length;w<y;w++){const D=L[w];if(u(D,b,w,R)===!0){const B=D.__offset,G=Array.isArray(D.value)?D.value:[D.value];let K=0;for(let V=0;V<G.length;V++){const k=G[V],U=_(k);typeof k=="number"||typeof k=="boolean"?(D.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,B+K,D.__data)):k.isMatrix3?(D.__data[0]=k.elements[0],D.__data[1]=k.elements[1],D.__data[2]=k.elements[2],D.__data[3]=0,D.__data[4]=k.elements[3],D.__data[5]=k.elements[4],D.__data[6]=k.elements[5],D.__data[7]=0,D.__data[8]=k.elements[6],D.__data[9]=k.elements[7],D.__data[10]=k.elements[8],D.__data[11]=0):(k.toArray(D.__data,K),K+=U.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,v,x,R){const b=M.value,A=v+"_"+x;if(R[A]===void 0)return typeof b=="number"||typeof b=="boolean"?R[A]=b:R[A]=b.clone(),!0;{const L=R[A];if(typeof b=="number"||typeof b=="boolean"){if(L!==b)return R[A]=b,!0}else if(L.equals(b)===!1)return L.copy(b),!0}return!1}function g(M){const v=M.uniforms;let x=0;const R=16;for(let A=0,L=v.length;A<L;A++){const w=Array.isArray(v[A])?v[A]:[v[A]];for(let y=0,D=w.length;y<D;y++){const B=w[y],G=Array.isArray(B.value)?B.value:[B.value];for(let K=0,V=G.length;K<V;K++){const k=G[K],U=_(k),z=x%R,Y=z%U.boundary,et=z+Y;x+=Y,et!==0&&R-et<U.storage&&(x+=R-et),B.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=U.storage}}}const b=x%R;return b>0&&(x+=R-b),M.__size=x,M.__cache={},this}function _(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){const v=M.target;v.removeEventListener("dispose",m);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class _d{constructor(t={}){const{canvas:e=zh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let R=!1;this._outputColorSpace=Je;let b=0,A=0,L=null,w=-1,y=null;const D=new fe,B=new fe;let G=null;const K=new Nt(0);let V=0,k=e.width,U=e.height,z=1,Y=null,et=null;const ot=new fe(0,0,k,U),xt=new fe(0,0,k,U);let Lt=!1;const Q=new za;let st=!1,vt=!1;const ct=new ge,dt=new ge,Dt=new C,yt=new fe,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ut=!1;function ft(){return L===null?z:1}let P=n;function Ft(E,H){return e.getContext(E,H)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ra}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),P===null){const H="webgl2";if(P=Ft(H,E),P===null)throw Ft(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let W,tt,q,pt,$,T,S,F,j,I,J,Et,gt,bt,Wt,ht,St,Gt,kt,Tt,ee,jt,de,O;function Ct(){W=new Zm(P),W.init(),jt=new Ig(P,W),tt=new Wm(P,W,t,jt),q=new Lg(P,W),tt.reverseDepthBuffer&&f&&q.buffers.depth.setReversed(!0),pt=new t0(P),$=new _g,T=new Dg(P,W,q,$,tt,jt,pt),S=new qm(x),F=new jm(x),j=new of(P),de=new Vm(P,j),I=new Jm(P,j,pt,de),J=new n0(P,I,j,pt),kt=new e0(P,tt,T),ht=new $m($),Et=new vg(x,S,F,W,tt,de,ht),gt=new Bg(x,$),bt=new yg,Wt=new Tg(W),Gt=new Hm(x,S,F,q,J,u,l),St=new Rg(x,J,tt),O=new zg(P,pt,tt,q),Tt=new Gm(P,W,pt),ee=new Qm(P,W,pt),pt.programs=Et.programs,x.capabilities=tt,x.extensions=W,x.properties=$,x.renderLists=bt,x.shadowMap=St,x.state=q,x.info=pt}Ct();const nt=new kg(x,P);this.xr=nt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=W.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=W.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E!==void 0&&(z=E,this.setSize(k,U,!1))},this.getSize=function(E){return E.set(k,U)},this.setSize=function(E,H,X=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,U=H,e.width=Math.floor(E*z),e.height=Math.floor(H*z),X===!0&&(e.style.width=E+"px",e.style.height=H+"px"),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(k*z,U*z).floor()},this.setDrawingBufferSize=function(E,H,X){k=E,U=H,z=X,e.width=Math.floor(E*X),e.height=Math.floor(H*X),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(ot)},this.setViewport=function(E,H,X,Z){E.isVector4?ot.set(E.x,E.y,E.z,E.w):ot.set(E,H,X,Z),q.viewport(D.copy(ot).multiplyScalar(z).round())},this.getScissor=function(E){return E.copy(xt)},this.setScissor=function(E,H,X,Z){E.isVector4?xt.set(E.x,E.y,E.z,E.w):xt.set(E,H,X,Z),q.scissor(B.copy(xt).multiplyScalar(z).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(E){q.setScissorTest(Lt=E)},this.setOpaqueSort=function(E){Y=E},this.setTransparentSort=function(E){et=E},this.getClearColor=function(E){return E.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,X=!0){let Z=0;if(E){let N=!1;if(L!==null){const it=L.texture.format;N=it===Fa||it===Ua||it===Na}if(N){const it=L.texture.type,ut=it===In||it===fi||it===xs||it===ys||it===Da||it===Ia,Mt=Gt.getClearColor(),wt=Gt.getClearAlpha(),zt=Mt.r,Bt=Mt.g,Ht=Mt.b;ut?(g[0]=zt,g[1]=Bt,g[2]=Ht,g[3]=wt,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=zt,_[1]=Bt,_[2]=Ht,_[3]=wt,P.clearBufferiv(P.COLOR,0,_))}else Z|=P.COLOR_BUFFER_BIT}H&&(Z|=P.DEPTH_BUFFER_BIT),X&&(Z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Gt.dispose(),bt.dispose(),Wt.dispose(),$.dispose(),S.dispose(),F.dispose(),J.dispose(),de.dispose(),O.dispose(),Et.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",qt),nt.removeEventListener("sessionend",Me),be.stop()};function lt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=pt.autoReset,H=St.enabled,X=St.autoUpdate,Z=St.needsUpdate,N=St.type;Ct(),pt.autoReset=E,St.enabled=H,St.autoUpdate=X,St.needsUpdate=Z,St.type=N}function Rt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Yt(E){const H=E.target;H.removeEventListener("dispose",Yt),me(H)}function me(E){Ce(E),$.remove(E)}function Ce(E){const H=$.get(E).programs;H!==void 0&&(H.forEach(function(X){Et.releaseProgram(X)}),E.isShaderMaterial&&Et.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,X,Z,N,it){H===null&&(H=at);const ut=N.isMesh&&N.matrixWorld.determinant()<0,Mt=Sn(E,H,X,Z,N);q.setMaterial(Z,ut);let wt=X.index,zt=1;if(Z.wireframe===!0){if(wt=I.getWireframeAttribute(X),wt===void 0)return;zt=2}const Bt=X.drawRange,Ht=X.attributes.position;let ie=Bt.start*zt,le=(Bt.start+Bt.count)*zt;it!==null&&(ie=Math.max(ie,it.start*zt),le=Math.min(le,(it.start+it.count)*zt)),wt!==null?(ie=Math.max(ie,0),le=Math.min(le,wt.count)):Ht!=null&&(ie=Math.max(ie,0),le=Math.min(le,Ht.count));const Te=le-ie;if(Te<0||Te===1/0)return;de.setup(N,Z,Mt,X,wt);let Ee,re=Tt;if(wt!==null&&(Ee=j.get(wt),re=ee,re.setIndex(Ee)),N.isMesh)Z.wireframe===!0?(q.setLineWidth(Z.wireframeLinewidth*ft()),re.setMode(P.LINES)):re.setMode(P.TRIANGLES);else if(N.isLine){let $t=Z.linewidth;$t===void 0&&($t=1),q.setLineWidth($t*ft()),N.isLineSegments?re.setMode(P.LINES):N.isLineLoop?re.setMode(P.LINE_LOOP):re.setMode(P.LINE_STRIP)}else N.isPoints?re.setMode(P.POINTS):N.isSprite&&re.setMode(P.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)vr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),re.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(W.get("WEBGL_multi_draw"))re.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const $t=N._multiDrawStarts,ke=N._multiDrawCounts,ce=N._multiDrawCount,rn=wt?j.get(wt).bytesPerElement:1,yi=$.get(Z).currentProgram.getUniforms();for(let Ke=0;Ke<ce;Ke++)yi.setValue(P,"_gl_DrawID",Ke),re.render($t[Ke]/rn,ke[Ke])}else if(N.isInstancedMesh)re.renderInstances(ie,Te,N.count);else if(X.isInstancedBufferGeometry){const $t=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ke=Math.min(X.instanceCount,$t);re.renderInstances(ie,Te,ke)}else re.render(ie,Te)};function mt(E,H,X){E.transparent===!0&&E.side===ye&&E.forceSinglePass===!1?(E.side=He,E.needsUpdate=!0,sn(E,H,X),E.side=Xn,E.needsUpdate=!0,sn(E,H,X),E.side=ye):sn(E,H,X)}this.compile=function(E,H,X=null){X===null&&(X=E),p=Wt.get(X),p.init(H),v.push(p),X.traverseVisible(function(N){N.isLight&&N.layers.test(H.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),E!==X&&E.traverseVisible(function(N){N.isLight&&N.layers.test(H.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const Z=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const it=N.material;if(it)if(Array.isArray(it))for(let ut=0;ut<it.length;ut++){const Mt=it[ut];mt(Mt,X,N),Z.add(Mt)}else mt(it,X,N),Z.add(it)}),p=v.pop(),Z},this.compileAsync=function(E,H,X=null){const Z=this.compile(E,H,X);return new Promise(N=>{function it(){if(Z.forEach(function(ut){$.get(ut).currentProgram.isReady()&&Z.delete(ut)}),Z.size===0){N(E);return}setTimeout(it,10)}W.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let It=null;function Xt(E){It&&It(E)}function qt(){be.stop()}function Me(){be.start()}const be=new fd;be.setAnimationLoop(Xt),typeof self<"u"&&be.setContext(self),this.setAnimationLoop=function(E){It=E,nt.setAnimationLoop(E),E===null?be.stop():be.start()},nt.addEventListener("sessionstart",qt),nt.addEventListener("sessionend",Me),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(H),H=nt.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,H,L),p=Wt.get(E,v.length),p.init(H),v.push(p),dt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Q.setFromProjectionMatrix(dt),vt=this.localClippingEnabled,st=ht.init(this.clippingPlanes,vt),m=bt.get(E,M.length),m.init(),M.push(m),nt.enabled===!0&&nt.isPresenting===!0){const it=x.xr.getDepthSensingMesh();it!==null&&xe(it,H,-1/0,x.sortObjects)}xe(E,H,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Y,et),Ut=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Ut&&Gt.addToRenderList(m,E),this.info.render.frame++,st===!0&&ht.beginShadows();const X=p.state.shadowsArray;St.render(X,E,H),st===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=m.opaque,N=m.transmissive;if(p.setupLights(),H.isArrayCamera){const it=H.cameras;if(N.length>0)for(let ut=0,Mt=it.length;ut<Mt;ut++){const wt=it[ut];se(Z,N,E,wt)}Ut&&Gt.render(E);for(let ut=0,Mt=it.length;ut<Mt;ut++){const wt=it[ut];we(m,E,wt,wt.viewport)}}else N.length>0&&se(Z,N,E,H),Ut&&Gt.render(E),we(m,E,H);L!==null&&A===0&&(T.updateMultisampleRenderTarget(L),T.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(x,E,H),de.resetDefaultState(),w=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],st===!0&&ht.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function xe(E,H,X,Z){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Q.intersectsSprite(E)){Z&&yt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(dt);const ut=J.update(E),Mt=E.material;Mt.visible&&m.push(E,ut,Mt,X,yt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Q.intersectsObject(E))){const ut=J.update(E),Mt=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),yt.copy(E.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),yt.copy(ut.boundingSphere.center)),yt.applyMatrix4(E.matrixWorld).applyMatrix4(dt)),Array.isArray(Mt)){const wt=ut.groups;for(let zt=0,Bt=wt.length;zt<Bt;zt++){const Ht=wt[zt],ie=Mt[Ht.materialIndex];ie&&ie.visible&&m.push(E,ut,ie,X,yt.z,Ht)}}else Mt.visible&&m.push(E,ut,Mt,X,yt.z,null)}}const it=E.children;for(let ut=0,Mt=it.length;ut<Mt;ut++)xe(it[ut],H,X,Z)}function we(E,H,X,Z){const N=E.opaque,it=E.transmissive,ut=E.transparent;p.setupLightsView(X),st===!0&&ht.setGlobalState(x.clippingPlanes,X),Z&&q.viewport(D.copy(Z)),N.length>0&&Re(N,H,X),it.length>0&&Re(it,H,X),ut.length>0&&Re(ut,H,X),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function se(E,H,X,Z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new pi(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float")?As:In,minFilter:di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const it=p.state.transmissionRenderTarget[Z.id],ut=Z.viewport||D;it.setSize(ut.z*x.transmissionResolutionScale,ut.w*x.transmissionResolutionScale);const Mt=x.getRenderTarget();x.setRenderTarget(it),x.getClearColor(K),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),Ut&&Gt.render(X);const wt=x.toneMapping;x.toneMapping=$n;const zt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),st===!0&&ht.setGlobalState(x.clippingPlanes,Z),Re(E,X,Z),T.updateMultisampleRenderTarget(it),T.updateRenderTargetMipmap(it),W.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Ht=0,ie=H.length;Ht<ie;Ht++){const le=H[Ht],Te=le.object,Ee=le.geometry,re=le.material,$t=le.group;if(re.side===ye&&Te.layers.test(Z.layers)){const ke=re.side;re.side=He,re.needsUpdate=!0,yn(Te,X,Z,Ee,re,$t),re.side=ke,re.needsUpdate=!0,Bt=!0}}Bt===!0&&(T.updateMultisampleRenderTarget(it),T.updateRenderTargetMipmap(it))}x.setRenderTarget(Mt),x.setClearColor(K,V),zt!==void 0&&(Z.viewport=zt),x.toneMapping=wt}function Re(E,H,X){const Z=H.isScene===!0?H.overrideMaterial:null;for(let N=0,it=E.length;N<it;N++){const ut=E[N],Mt=ut.object,wt=ut.geometry,zt=ut.group;let Bt=ut.material;Bt.allowOverride===!0&&Z!==null&&(Bt=Z),Mt.layers.test(X.layers)&&yn(Mt,H,X,wt,Bt,zt)}}function yn(E,H,X,Z,N,it){E.onBeforeRender(x,H,X,Z,N,it),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(x,H,X,Z,E,it),N.transparent===!0&&N.side===ye&&N.forceSinglePass===!1?(N.side=He,N.needsUpdate=!0,x.renderBufferDirect(X,H,Z,N,E,it),N.side=Xn,N.needsUpdate=!0,x.renderBufferDirect(X,H,Z,N,E,it),N.side=ye):x.renderBufferDirect(X,H,Z,N,E,it),E.onAfterRender(x,H,X,Z,N,it)}function sn(E,H,X){H.isScene!==!0&&(H=at);const Z=$.get(E),N=p.state.lights,it=p.state.shadowsArray,ut=N.state.version,Mt=Et.getParameters(E,N.state,it,H,X),wt=Et.getProgramCacheKey(Mt);let zt=Z.programs;Z.environment=E.isMeshStandardMaterial?H.environment:null,Z.fog=H.fog,Z.envMap=(E.isMeshStandardMaterial?F:S).get(E.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,zt===void 0&&(E.addEventListener("dispose",Yt),zt=new Map,Z.programs=zt);let Bt=zt.get(wt);if(Bt!==void 0){if(Z.currentProgram===Bt&&Z.lightsStateVersion===ut)return fn(E,Mt),Bt}else Mt.uniforms=Et.getUniforms(E),E.onBeforeCompile(Mt,x),Bt=Et.acquireProgram(Mt,wt),zt.set(wt,Bt),Z.uniforms=Mt.uniforms;const Ht=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ht.clippingPlanes=ht.uniform),fn(E,Mt),Z.needsLights=Ds(E),Z.lightsStateVersion=ut,Z.needsLights&&(Ht.ambientLightColor.value=N.state.ambient,Ht.lightProbe.value=N.state.probe,Ht.directionalLights.value=N.state.directional,Ht.directionalLightShadows.value=N.state.directionalShadow,Ht.spotLights.value=N.state.spot,Ht.spotLightShadows.value=N.state.spotShadow,Ht.rectAreaLights.value=N.state.rectArea,Ht.ltc_1.value=N.state.rectAreaLTC1,Ht.ltc_2.value=N.state.rectAreaLTC2,Ht.pointLights.value=N.state.point,Ht.pointLightShadows.value=N.state.pointShadow,Ht.hemisphereLights.value=N.state.hemi,Ht.directionalShadowMap.value=N.state.directionalShadowMap,Ht.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ht.spotShadowMap.value=N.state.spotShadowMap,Ht.spotLightMatrix.value=N.state.spotLightMatrix,Ht.spotLightMap.value=N.state.spotLightMap,Ht.pointShadowMap.value=N.state.pointShadowMap,Ht.pointShadowMatrix.value=N.state.pointShadowMatrix),Z.currentProgram=Bt,Z.uniformsList=null,Bt}function Ps(E){if(E.uniformsList===null){const H=E.currentProgram.getUniforms();E.uniformsList=_r.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function fn(E,H){const X=$.get(E);X.outputColorSpace=H.outputColorSpace,X.batching=H.batching,X.batchingColor=H.batchingColor,X.instancing=H.instancing,X.instancingColor=H.instancingColor,X.instancingMorph=H.instancingMorph,X.skinning=H.skinning,X.morphTargets=H.morphTargets,X.morphNormals=H.morphNormals,X.morphColors=H.morphColors,X.morphTargetsCount=H.morphTargetsCount,X.numClippingPlanes=H.numClippingPlanes,X.numIntersection=H.numClipIntersection,X.vertexAlphas=H.vertexAlphas,X.vertexTangents=H.vertexTangents,X.toneMapping=H.toneMapping}function Sn(E,H,X,Z,N){H.isScene!==!0&&(H=at),T.resetTextureUnits();const it=H.fog,ut=Z.isMeshStandardMaterial?H.environment:null,Mt=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:$i,wt=(Z.isMeshStandardMaterial?F:S).get(Z.envMap||ut),zt=Z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Bt=!!X.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ht=!!X.morphAttributes.position,ie=!!X.morphAttributes.normal,le=!!X.morphAttributes.color;let Te=$n;Z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Te=x.toneMapping);const Ee=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,re=Ee!==void 0?Ee.length:0,$t=$.get(Z),ke=p.state.lights;if(st===!0&&(vt===!0||E!==y)){const Ve=E===y&&Z.id===w;ht.setState(Z,E,Ve)}let ce=!1;Z.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==ke.state.version||$t.outputColorSpace!==Mt||N.isBatchedMesh&&$t.batching===!1||!N.isBatchedMesh&&$t.batching===!0||N.isBatchedMesh&&$t.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&$t.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&$t.instancing===!1||!N.isInstancedMesh&&$t.instancing===!0||N.isSkinnedMesh&&$t.skinning===!1||!N.isSkinnedMesh&&$t.skinning===!0||N.isInstancedMesh&&$t.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&$t.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&$t.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&$t.instancingMorph===!1&&N.morphTexture!==null||$t.envMap!==wt||Z.fog===!0&&$t.fog!==it||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==ht.numPlanes||$t.numIntersection!==ht.numIntersection)||$t.vertexAlphas!==zt||$t.vertexTangents!==Bt||$t.morphTargets!==Ht||$t.morphNormals!==ie||$t.morphColors!==le||$t.toneMapping!==Te||$t.morphTargetsCount!==re)&&(ce=!0):(ce=!0,$t.__version=Z.version);let rn=$t.currentProgram;ce===!0&&(rn=sn(Z,H,N));let yi=!1,Ke=!1,ts=!1;const ve=rn.getUniforms(),tn=$t.uniforms;if(q.useProgram(rn.program)&&(yi=!0,Ke=!0,ts=!0),Z.id!==w&&(w=Z.id,Ke=!0),yi||y!==E){q.buffers.depth.getReversed()?(ct.copy(E.projectionMatrix),Vh(ct),Gh(ct),ve.setValue(P,"projectionMatrix",ct)):ve.setValue(P,"projectionMatrix",E.projectionMatrix),ve.setValue(P,"viewMatrix",E.matrixWorldInverse);const $e=ve.map.cameraPosition;$e!==void 0&&$e.setValue(P,Dt.setFromMatrixPosition(E.matrixWorld)),tt.logarithmicDepthBuffer&&ve.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ve.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Ke=!0,ts=!0)}if(N.isSkinnedMesh){ve.setOptional(P,N,"bindMatrix"),ve.setOptional(P,N,"bindMatrixInverse");const Ve=N.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),ve.setValue(P,"boneTexture",Ve.boneTexture,T))}N.isBatchedMesh&&(ve.setOptional(P,N,"batchingTexture"),ve.setValue(P,"batchingTexture",N._matricesTexture,T),ve.setOptional(P,N,"batchingIdTexture"),ve.setValue(P,"batchingIdTexture",N._indirectTexture,T),ve.setOptional(P,N,"batchingColorTexture"),N._colorsTexture!==null&&ve.setValue(P,"batchingColorTexture",N._colorsTexture,T));const en=X.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&kt.update(N,X,rn),(Ke||$t.receiveShadow!==N.receiveShadow)&&($t.receiveShadow=N.receiveShadow,ve.setValue(P,"receiveShadow",N.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(tn.envMap.value=wt,tn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&H.environment!==null&&(tn.envMapIntensity.value=H.environmentIntensity),Ke&&(ve.setValue(P,"toneMappingExposure",x.toneMappingExposure),$t.needsLights&&Ls(tn,ts),it&&Z.fog===!0&&gt.refreshFogUniforms(tn,it),gt.refreshMaterialUniforms(tn,Z,z,U,p.state.transmissionRenderTarget[E.id]),_r.upload(P,Ps($t),tn,T)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(_r.upload(P,Ps($t),tn,T),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ve.setValue(P,"center",N.center),ve.setValue(P,"modelViewMatrix",N.modelViewMatrix),ve.setValue(P,"normalMatrix",N.normalMatrix),ve.setValue(P,"modelMatrix",N.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Ve=Z.uniformsGroups;for(let $e=0,Nr=Ve.length;$e<Nr;$e++){const jn=Ve[$e];O.update(jn,rn),O.bind(jn,rn)}}return rn}function Ls(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function Ds(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,H,X){const Z=$.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),$.get(E.texture).__webglTexture=H,$.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:X,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){const X=$.get(E);X.__webglFramebuffer=H,X.__useDefaultFramebuffer=H===void 0};const Kn=P.createFramebuffer();this.setRenderTarget=function(E,H=0,X=0){L=E,b=H,A=X;let Z=!0,N=null,it=!1,ut=!1;if(E){const wt=$.get(E);if(wt.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(P.FRAMEBUFFER,null),Z=!1;else if(wt.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(wt.__hasExternalTextures)T.rebindTextures(E,$.get(E.texture).__webglTexture,$.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ht=E.depthTexture;if(wt.__boundDepthTexture!==Ht){if(Ht!==null&&$.has(Ht)&&(E.width!==Ht.image.width||E.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}const zt=E.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(ut=!0);const Bt=$.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Bt[H])?N=Bt[H][X]:N=Bt[H],it=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?N=$.get(E).__webglMultisampledFramebuffer:Array.isArray(Bt)?N=Bt[X]:N=Bt,D.copy(E.viewport),B.copy(E.scissor),G=E.scissorTest}else D.copy(ot).multiplyScalar(z).floor(),B.copy(xt).multiplyScalar(z).floor(),G=Lt;if(X!==0&&(N=Kn),q.bindFramebuffer(P.FRAMEBUFFER,N)&&Z&&q.drawBuffers(E,N),q.viewport(D),q.scissor(B),q.setScissorTest(G),it){const wt=$.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+H,wt.__webglTexture,X)}else if(ut){const wt=$.get(E.texture),zt=H;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,wt.__webglTexture,X,zt)}else if(E!==null&&X!==0){const wt=$.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,wt.__webglTexture,X)}w=-1},this.readRenderTargetPixels=function(E,H,X,Z,N,it,ut){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=$.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ut!==void 0&&(Mt=Mt[ut]),Mt){q.bindFramebuffer(P.FRAMEBUFFER,Mt);try{const wt=E.texture,zt=wt.format,Bt=wt.type;if(!tt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-Z&&X>=0&&X<=E.height-N&&P.readPixels(H,X,Z,N,jt.convert(zt),jt.convert(Bt),it)}finally{const wt=L!==null?$.get(L).__webglFramebuffer:null;q.bindFramebuffer(P.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(E,H,X,Z,N,it,ut){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=$.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ut!==void 0&&(Mt=Mt[ut]),Mt)if(H>=0&&H<=E.width-Z&&X>=0&&X<=E.height-N){q.bindFramebuffer(P.FRAMEBUFFER,Mt);const wt=E.texture,zt=wt.format,Bt=wt.type;if(!tt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ht=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ht),P.bufferData(P.PIXEL_PACK_BUFFER,it.byteLength,P.STREAM_READ),P.readPixels(H,X,Z,N,jt.convert(zt),jt.convert(Bt),0);const ie=L!==null?$.get(L).__webglFramebuffer:null;q.bindFramebuffer(P.FRAMEBUFFER,ie);const le=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Hh(P,le,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ht),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,it),P.deleteBuffer(Ht),P.deleteSync(le),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,H=null,X=0){const Z=Math.pow(2,-X),N=Math.floor(E.image.width*Z),it=Math.floor(E.image.height*Z),ut=H!==null?H.x:0,Mt=H!==null?H.y:0;T.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,ut,Mt,N,it),q.unbindTexture()};const xi=P.createFramebuffer(),Is=P.createFramebuffer();this.copyTextureToTexture=function(E,H,X=null,Z=null,N=0,it=null){it===null&&(N!==0?(vr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=N,N=0):it=0);let ut,Mt,wt,zt,Bt,Ht,ie,le,Te;const Ee=E.isCompressedTexture?E.mipmaps[it]:E.image;if(X!==null)ut=X.max.x-X.min.x,Mt=X.max.y-X.min.y,wt=X.isBox3?X.max.z-X.min.z:1,zt=X.min.x,Bt=X.min.y,Ht=X.isBox3?X.min.z:0;else{const en=Math.pow(2,-N);ut=Math.floor(Ee.width*en),Mt=Math.floor(Ee.height*en),E.isDataArrayTexture?wt=Ee.depth:E.isData3DTexture?wt=Math.floor(Ee.depth*en):wt=1,zt=0,Bt=0,Ht=0}Z!==null?(ie=Z.x,le=Z.y,Te=Z.z):(ie=0,le=0,Te=0);const re=jt.convert(H.format),$t=jt.convert(H.type);let ke;H.isData3DTexture?(T.setTexture3D(H,0),ke=P.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(T.setTexture2DArray(H,0),ke=P.TEXTURE_2D_ARRAY):(T.setTexture2D(H,0),ke=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,H.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,H.unpackAlignment);const ce=P.getParameter(P.UNPACK_ROW_LENGTH),rn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),yi=P.getParameter(P.UNPACK_SKIP_PIXELS),Ke=P.getParameter(P.UNPACK_SKIP_ROWS),ts=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ee.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ee.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,zt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Bt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ht);const ve=E.isDataArrayTexture||E.isData3DTexture,tn=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){const en=$.get(E),Ve=$.get(H),$e=$.get(en.__renderTarget),Nr=$.get(Ve.__renderTarget);q.bindFramebuffer(P.READ_FRAMEBUFFER,$e.__webglFramebuffer),q.bindFramebuffer(P.DRAW_FRAMEBUFFER,Nr.__webglFramebuffer);for(let jn=0;jn<wt;jn++)ve&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$.get(E).__webglTexture,N,Ht+jn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$.get(H).__webglTexture,it,Te+jn)),P.blitFramebuffer(zt,Bt,ut,Mt,ie,le,ut,Mt,P.DEPTH_BUFFER_BIT,P.NEAREST);q.bindFramebuffer(P.READ_FRAMEBUFFER,null),q.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(N!==0||E.isRenderTargetTexture||$.has(E)){const en=$.get(E),Ve=$.get(H);q.bindFramebuffer(P.READ_FRAMEBUFFER,xi),q.bindFramebuffer(P.DRAW_FRAMEBUFFER,Is);for(let $e=0;$e<wt;$e++)ve?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,en.__webglTexture,N,Ht+$e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,en.__webglTexture,N),tn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ve.__webglTexture,it,Te+$e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ve.__webglTexture,it),N!==0?P.blitFramebuffer(zt,Bt,ut,Mt,ie,le,ut,Mt,P.COLOR_BUFFER_BIT,P.NEAREST):tn?P.copyTexSubImage3D(ke,it,ie,le,Te+$e,zt,Bt,ut,Mt):P.copyTexSubImage2D(ke,it,ie,le,zt,Bt,ut,Mt);q.bindFramebuffer(P.READ_FRAMEBUFFER,null),q.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else tn?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(ke,it,ie,le,Te,ut,Mt,wt,re,$t,Ee.data):H.isCompressedArrayTexture?P.compressedTexSubImage3D(ke,it,ie,le,Te,ut,Mt,wt,re,Ee.data):P.texSubImage3D(ke,it,ie,le,Te,ut,Mt,wt,re,$t,Ee):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,it,ie,le,ut,Mt,re,$t,Ee.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,it,ie,le,Ee.width,Ee.height,re,Ee.data):P.texSubImage2D(P.TEXTURE_2D,it,ie,le,ut,Mt,re,$t,Ee);P.pixelStorei(P.UNPACK_ROW_LENGTH,ce),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,rn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,yi),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ke),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ts),it===0&&H.generateMipmaps&&P.generateMipmap(ke),q.unbindTexture()},this.copyTextureToTexture3D=function(E,H,X=null,Z=null,N=0){return vr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,H,X,Z,N)},this.initRenderTarget=function(E){$.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),q.unbindTexture()},this.resetState=function(){b=0,A=0,L=null,q.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const uc={type:"change"},Za={type:"start"},xd={type:"end"},lr=new Pr,fc=new zn,Hg=Math.cos(70*Bh.DEG2RAD),Pe=new C,Xe=2*Math.PI,ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},yo=1e-6;class Vg extends sf{constructor(t,e=null){super(t,e),this.state=ue.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Bi.ROTATE,MIDDLE:Bi.DOLLY,RIGHT:Bi.PAN},this.touches={ONE:Fi.ROTATE,TWO:Fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new mi,this._lastTargetPosition=new C,this._quat=new mi().setFromUnitVectors(t.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hl,this._sphericalDelta=new Hl,this._scale=1,this._panOffset=new C,this._rotateStart=new _t,this._rotateEnd=new _t,this._rotateDelta=new _t,this._panStart=new _t,this._panEnd=new _t,this._panDelta=new _t,this._dollyStart=new _t,this._dollyEnd=new _t,this._dollyDelta=new _t,this._dollyDirection=new C,this._mouse=new _t,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Wg.bind(this),this._onPointerDown=Gg.bind(this),this._onPointerUp=$g.bind(this),this._onContextMenu=Jg.bind(this),this._onMouseWheel=Yg.bind(this),this._onKeyDown=Kg.bind(this),this._onTouchStart=jg.bind(this),this._onTouchMove=Zg.bind(this),this._onMouseDown=qg.bind(this),this._onMouseMove=Xg.bind(this),this._interceptControlDown=Qg.bind(this),this._interceptControlUp=tv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(uc),this.update(),this.state=ue.NONE}update(t=null){const e=this.object.position;Pe.copy(e).sub(this.target),Pe.applyQuaternion(this._quat),this._spherical.setFromVector3(Pe),this.autoRotate&&this.state===ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Xe:n>Math.PI&&(n-=Xe),s<-Math.PI?s+=Xe:s>Math.PI&&(s-=Xe),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Pe.setFromSpherical(this._spherical),Pe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Pe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Pe.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new C(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Pe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(lr.origin.copy(this.object.position),lr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(lr.direction))<Hg?this.object.lookAt(this.target):(fc.setFromNormalAndCoplanarPoint(this.object.up,this.target),lr.intersectPlane(fc,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>yo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>yo||this._lastTargetPosition.distanceToSquared(this.target)>yo?(this.dispatchEvent(uc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Xe/60*this.autoRotateSpeed*t:Xe/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Pe.setFromMatrixColumn(e,0),Pe.multiplyScalar(-t),this._panOffset.add(Pe)}_panUp(t,e){this.screenSpacePanning===!0?Pe.setFromMatrixColumn(e,1):(Pe.setFromMatrixColumn(e,0),Pe.crossVectors(this.object.up,Pe)),Pe.multiplyScalar(t),this._panOffset.add(Pe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Pe.copy(s).sub(this.target);let r=Pe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Xe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Xe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Xe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Xe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Xe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Xe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new _t,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Gg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Wg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function $g(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(xd),this.state=ue.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function qg(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Bi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ue.DOLLY;break;case Bi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ue.ROTATE}break;case Bi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ue.PAN}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(Za)}function Xg(i){switch(this.state){case ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Yg(i){this.enabled===!1||this.enableZoom===!1||this.state!==ue.NONE||(i.preventDefault(),this.dispatchEvent(Za),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(xd))}function Kg(i){this.enabled!==!1&&this._handleKeyDown(i)}function jg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Fi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ue.TOUCH_ROTATE;break;case Fi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ue.TOUCH_PAN;break;default:this.state=ue.NONE}break;case 2:switch(this.touches.TWO){case Fi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ue.TOUCH_DOLLY_PAN;break;case Fi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ue.TOUCH_DOLLY_ROTATE;break;default:this.state=ue.NONE}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(Za)}function Zg(i){switch(this._trackPointer(i),this.state){case ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ue.NONE}}function Jg(i){this.enabled!==!1&&i.preventDefault()}function Qg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function tv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class ev extends Ba{constructor(){super();const t=new Kt;t.deleteAttribute("uv");const e=new Zt({side:He}),n=new Zt,s=new tf(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new rt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new rt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new rt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new rt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new rt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const d=new rt(t,n);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);const h=new rt(t,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);const f=new rt(t,Ui(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const u=new rt(t,Ui(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const g=new rt(t,Ui(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new rt(t,Ui(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new rt(t,Ui(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new rt(t,Ui(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Ui(i){const t=new ui;return t.color.setScalar(i),t}function Ji(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,{canvas:e,ctx:e.getContext("2d")}}function Qi(i,t=!0){const e=new xu(i);return e.colorSpace=t?Je:Cn,e.anisotropy=4,e.needsUpdate=!0,e}function xr(i,t,e,n,s,r){i.fillStyle=r,i.beginPath();for(let o=0;o<10;o++){const a=o%2===0?n:s,l=-Math.PI/2+o*Math.PI/5,c=t+Math.cos(l)*a,d=e+Math.sin(l)*a;o===0?i.moveTo(c,d):i.lineTo(c,d)}i.closePath(),i.fill()}function yd(i,t,e,n,s,r){if(!(!t||t==="none")){if(i.save(),i.beginPath(),i.rect(e,n,s,r),i.clip(),t==="terengganu"){i.fillStyle="#f8fafc",i.fillRect(e,n,s,r);const o=s*.16,a=r*.16;i.fillStyle="#0f172a",i.fillRect(e+o,n+a,s-o*1.4,r-a*2);const l=e+s*.48,c=n+r*.5;i.fillStyle="#f8fafc",i.beginPath(),i.arc(l,c,r*.24,0,Math.PI*2),i.fill(),i.fillStyle="#0f172a",i.beginPath(),i.arc(l+r*.08,c,r*.19,0,Math.PI*2),i.fill(),xr(i,l+r*.16,c,r*.11,r*.045,"#f8fafc")}else if(t==="malaysia"){const o=r/14;for(let a=0;a<14;a++)i.fillStyle=a%2===0?"#dc2626":"#f8fafc",i.fillRect(e,n+a*o,s,o+.5);i.fillStyle="#1e3a8a",i.fillRect(e,n,s*.52,o*8),i.fillStyle="#facc15",i.beginPath(),i.arc(e+s*.21,n+o*4,o*2.5,0,Math.PI*2),i.fill(),i.fillStyle="#1e3a8a",i.beginPath(),i.arc(e+s*.25,n+o*4,o*2,0,Math.PI*2),i.fill(),xr(i,e+s*.34,n+o*4,o*1.45,o*.65,"#facc15")}else if(t==="usa"){const o=r/13;for(let a=0;a<13;a++)i.fillStyle=a%2===0?"#c81e2b":"#f8fafc",i.fillRect(e,n+a*o,s,o+.5);i.fillStyle="#0f295c",i.fillRect(e,n,s*.44,o*7);for(let a=0;a<3;a++)for(let l=0;l<4;l++)xr(i,e+s*(.07+l*.095),n+r*(.11+a*.16),r*.045,r*.02,"#f8fafc")}else if(t==="checkered"){const l=s/6,c=r/4;for(let d=0;d<4;d++)for(let h=0;h<6;h++)i.fillStyle=(d+h)%2===0?"#0f172a":"#f8fafc",i.fillRect(e+h*l,n+d*c,l+.5,c+.5)}i.strokeStyle="rgba(255,255,255,0.65)",i.lineWidth=2,i.strokeRect(e+1,n+1,s-2,r-2),i.restore()}}function Sd(i,t,e,n,s){i.save(),i.beginPath(),i.rect(t,e,n,s),i.clip();const r=["#00a0e3","#1d3c85","#e11d2e"],o=54,a=t+n*.16;r.forEach((d,h)=>{i.fillStyle=d,i.beginPath();const f=a+h*o;i.moveTo(f,e+s),i.lineTo(f+o-2,e+s),i.lineTo(f+o+70,e),i.lineTo(f+72,e),i.closePath(),i.fill()});const l=14,c=e+s*.52;r.forEach((d,h)=>{i.fillStyle=d,i.fillRect(a+120,c+h*l,n*.7,l)}),i.restore()}function nv(i=!1,t=null){const{canvas:e,ctx:n}=Ji(512,256);n.fillStyle=t||(i?"#4d2812":"#7c431a"),n.fillRect(0,0,512,256);for(let r=0;r<90;r++){const o=r/90*256;n.strokeStyle=r%3===0?"rgba(22, 10, 4, 0.28)":"rgba(255, 220, 175, 0.12)",n.lineWidth=1+r%4*.6,n.beginPath(),n.moveTo(0,o);for(let a=0;a<=512;a+=32)n.lineTo(a,o+Math.sin(a*.025+r*.7)*2.2);n.stroke()}n.strokeStyle="rgba(20, 8, 2, 0.35)",n.lineWidth=1.5;for(let r=1;r<5;r++){const o=r/5*256;n.beginPath(),n.moveTo(0,o),n.lineTo(512,o),n.stroke()}const s=Qi(e,!0);return s.wrapS=_s,s.wrapT=_s,s}function Ar(i,t,e,n,s=!1,r="#38bdf8"){i.save(),i.translate(t,e),i.scale(s?-n:n,n),i.fillStyle="rgba(15, 23, 42, 0.85)",i.beginPath(),i.ellipse(38,0,44,16,0,0,Math.PI*2),i.fill(),i.lineCap="round",[{cx:14,cy:0,r:10,col:r},{cx:34,cy:-3,r:11,col:"#ef4444"},{cx:56,cy:1,r:9,col:"#fbbf24"},{cx:72,cy:-1,r:6,col:"#f8fafc"}].forEach(a=>{i.strokeStyle=a.col,i.lineWidth=3.2,i.beginPath(),i.arc(a.cx,a.cy,a.r,.2,Math.PI*1.65),i.stroke(),i.fillStyle="#f8fafc",i.beginPath(),i.arc(a.cx+2,a.cy,2.2,0,Math.PI*2),i.fill()}),i.restore()}function iv(){const{canvas:i,ctx:t}=Ji(1024,256),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#8d4c1c"),e.addColorStop(.55,"#7a3f15"),e.addColorStop(1,"#5d2d0d"),t.fillStyle=e,t.fillRect(0,0,1024,256);for(let n=0;n<60;n++){const s=n/60*256;t.strokeStyle="rgba(42, 18, 4, 0.24)",t.lineWidth=1.4,t.beginPath(),t.moveTo(0,s),t.lineTo(1024,s+Math.sin(n)*3),t.stroke()}return t.fillStyle="#1888cc",t.fillRect(0,14,1024,42),t.fillStyle="#0f172a",t.fillRect(0,56,1024,4),t.fillStyle="#f8fafc",t.fillRect(0,60,1024,6),t.fillStyle="#dc2626",t.fillRect(0,66,1024,7),t.fillStyle="#f8fafc",t.fillRect(0,206,1024,7),t.fillStyle="#c81e1e",t.fillRect(0,213,1024,43),Ar(t,90,118,1.35,!1),Ar(t,934,118,1.35,!0),Qi(i,!0)}function sv(){const{canvas:i,ctx:t}=Ji(1024,256),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#5a2d12"),e.addColorStop(.5,"#46210c"),e.addColorStop(1,"#361808"),t.fillStyle=e,t.fillRect(0,0,1024,256);for(let n=0;n<64;n++){const s=n/64*256;t.strokeStyle=n%2===0?"rgba(22, 8, 2, 0.34)":"rgba(130, 72, 30, 0.16)",t.lineWidth=1.2,t.beginPath(),t.moveTo(0,s),t.lineTo(1024,s),t.stroke()}return t.fillStyle="#783f18",t.fillRect(0,0,1024,14),t.fillStyle="#0ea5e9",t.fillRect(0,178,1024,15),t.fillStyle="#f8fafc",t.fillRect(0,193,1024,9),t.fillStyle="#b91c1c",t.fillRect(0,202,1024,54),Qi(i,!0)}function rv(i,t){if(!t)return i==="payang"?iv():sv();const{canvas:e,ctx:n}=Ji(1024,256),s=t.hullColor||"#5a2d12",r=t.stripeColor||"#1888cc",o=t.deckColor||"#9b5b26",a=t.preset==="warisan"||t.preset==="cengal";if(n.fillStyle=s,n.fillRect(0,0,1024,256),a)for(let d=0;d<64;d++){const h=d/64*256;n.strokeStyle=d%2===0?"rgba(15, 6, 2, 0.25)":"rgba(255, 224, 180, 0.10)",n.lineWidth=1.3,n.beginPath(),n.moveTo(0,h),n.lineTo(1024,h),n.stroke()}n.fillStyle=o,n.fillRect(0,0,1024,16),t.preset==="bmw-m"?Sd(n,0,16,1024,196):(n.fillStyle=r,n.fillRect(0,20,1024,34),n.fillStyle="#f8fafc",n.fillRect(0,56,1024,5),n.fillStyle=r,n.fillRect(0,178,1024,16),n.fillStyle="#f8fafc",n.fillRect(0,194,1024,8),n.fillStyle="#b91c1c",n.fillRect(0,202,1024,54)),i==="payang"&&(Ar(n,90,118,1.28,!1,r),Ar(n,934,118,1.28,!0,r));const l=(t.boatNumber||"").trim();l&&(n.fillStyle="#f8fafc",n.beginPath(),n.roundRect(240,74,86,76,8),n.fill(),n.strokeStyle="#0f172a",n.lineWidth=3,n.strokeRect(244,78,78,68),n.fillStyle="#0b162a",n.font="900 50px Inter, Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(l.slice(0,4),283,113));const c=(t.boatName||"").trim();return c&&(n.font="800 38px Inter, Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.lineWidth=6,n.strokeStyle="rgba(7, 12, 20, 0.85)",n.strokeText(c.toUpperCase().slice(0,18),535,116),n.fillStyle="#f8fafc",n.fillText(c.toUpperCase().slice(0,18),535,116)),t.flag&&t.flag!=="none"&&yd(n,t.flag,740,82,106,66),Qi(e,!0)}function pc(i=!1,t=null){const{canvas:e,ctx:n}=Ji(1024,256),s=(t==null?void 0:t.hullColor)||"#091832",r=(t==null?void 0:t.stripeColor)||"#c81e2b",o=(t==null?void 0:t.deckColor)||"#e2e8f0",a=((t==null?void 0:t.boatNumber)??"1").trim()||"1",l=((t==null?void 0:t.boatName)??"LIBERTY").trim(),c=(t==null?void 0:t.flag)??"none";if(n.fillStyle=s,n.fillRect(0,0,1024,256),n.fillStyle=o,n.fillRect(0,0,1024,16),n.save(),i&&(n.translate(1024,0),n.scale(-1,1)),(t==null?void 0:t.preset)==="bmw-m")Sd(n,200,16,824,240);else if(n.fillStyle="#f8fafc",n.fillRect(372,85,610,76),n.fillStyle=r,n.fillRect(372,90,610,66),!t||t.preset==="biru-laut"||r==="#c81e2b")for(let M=0;M<10;M++)xr(n,400+M*49,90+66/2,12,5,"#f8fafc");const d=258,h=64,f=102,u=120;return n.fillStyle="#f8fafc",n.beginPath(),n.roundRect(d,h,f,u,10),n.fill(),n.strokeStyle="#0f172a",n.lineWidth=4,n.strokeRect(d+5,h+5,f-10,u-10),n.fillStyle="#0b162a",n.font=a.length>2?"900 54px Inter, Arial, sans-serif":"900 84px Inter, Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(a.slice(0,4),d+f/2,h+u/2+4),l&&(n.font="800 36px Inter, Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.lineWidth=6,n.strokeStyle="rgba(7, 12, 20, 0.88)",n.strokeText(l.toUpperCase().slice(0,18),640,52),n.fillStyle="#f8fafc",n.fillText(l.toUpperCase().slice(0,18),640,52)),c&&c!=="none"&&yd(n,c,862,86,114,72),n.restore(),Qi(e,!0)}function Md(){const{canvas:i,ctx:t}=Ji(256,256);t.fillStyle="#d7b485",t.fillRect(0,0,256,256);for(let e=0;e<42;e++)t.strokeStyle=e%2===0?"rgba(135, 92, 46, 0.18)":"rgba(245, 224, 190, 0.2)",t.lineWidth=1.5,t.beginPath(),t.moveTo(0,e/42*256),t.lineTo(256,e/42*256+Math.sin(e)*2),t.stroke();return Qi(i,!0)}const ov=.01;function bd(i){if(i<.28){const t=(.28-i)/.28;return .46*Math.pow(t,1.85)}return 0}function wd(i){if(i<.25){const t=i/.25;return .56+.16*Math.sin(Math.PI/2*t)}return .72-.04*((i-.25)/.75)}function ba(i){return i<.3?.9+.6*Math.sin(Math.PI/2*(i/.3)):1.5}function mc(i){return i<.24?.9-.3*Math.sin(Math.PI/2*(i/.24)):.6}function gc(i,t,e,n){const s=new pe,r=48,o=[];for(let f=0;f<=r;f++){const u=f/r,g=(u-.5)*8,_=bd(u)-.12,m=wd(u)-.12,p=ba(u)*i,M=mc(u)*i,v=(ba(u)+mc(u))/2*i,x=u<.03?u/.03:1,R=v+(p-v)*x,b=v+(M-v)*x;o.push({u,x:g,p:[new C(g,_,v),new C(g,_+.07,R),new C(g,m,R),new C(g,m,b),new C(g,_+.07,b)]})}function a(f,u,g){const _=new Float32Array((r+1)*2*3),m=new Float32Array((r+1)*2*2),p=[];for(let v=0;v<=r;v++){const x=o[v],R=x.p[f],b=x.p[u],A=v*2;_[A*3]=R.x,_[A*3+1]=R.y,_[A*3+2]=R.z,m[A*2]=x.u,m[A*2+1]=0,_[(A+1)*3]=b.x,_[(A+1)*3+1]=b.y,_[(A+1)*3+2]=b.z,m[(A+1)*2]=x.u,m[(A+1)*2+1]=1,v<r&&p.push(A,A+2,A+1,A+1,A+2,A+3)}const M=new _e;M.setAttribute("position",new Fe(_,3)),M.setAttribute("uv",new Fe(m,2)),M.setIndex(p),M.computeVertexNormals(),s.add(new rt(M,g))}a(1,2,t),a(2,3,e),a(3,4,e),a(0,1,e),a(4,0,e);const l=o[r].p,c=new Xi;c.moveTo(l[0].z,l[0].y),c.lineTo(l[1].z,l[1].y),c.lineTo(l[2].z,l[2].y),c.lineTo(l[3].z,l[3].y),c.lineTo(l[4].z,l[4].y),c.closePath();const d=new Xa(c);d.rotateY(Math.PI/2);const h=new rt(d,e);return h.position.set(4,0,0),s.add(h),s}function wa(i,{xray:t=!1,design:e=null}={}){const n=new pe;n.name=i.id;const s=pc(!1,e),r=pc(!1,e),o=Md(),a=e!=null&&e.hullColor?new Nt(e.hullColor):new Nt(662586),l=e!=null&&e.deckColor?new Nt(e.deckColor):new Nt(15857145),c=e!=null&&e.stripeColor?new Nt(e.stripeColor):new Nt(13114923),d=new ai({map:s,roughness:.22,metalness:.08,clearcoat:.9,clearcoatRoughness:.12,side:ye,transparent:t,opacity:t?.28:1,depthWrite:!t}),h=new ai({map:r,roughness:.22,metalness:.08,clearcoat:.9,clearcoatRoughness:.12,side:ye,transparent:t,opacity:t?.28:1,depthWrite:!t}),f=new ai({color:a,roughness:.22,metalness:.1,clearcoat:.88,clearcoatRoughness:.12,side:ye,transparent:t,opacity:t?.22:1,depthWrite:!t}),u=new ai({color:l,roughness:.18,metalness:.04,clearcoat:.9,clearcoatRoughness:.1,side:ye,transparent:t,opacity:t?.22:1,depthWrite:!t}),g=new Zt({color:c,roughness:.28,metalness:.08}),_=new ai({color:594206,roughness:.08,metalness:.2,clearcoat:1,clearcoatRoughness:.05}),m=new Zt({map:o,color:t?16172133:14465418,emissive:t?new Nt(5388560):new Nt(0),roughness:.65,side:ye}),p=new Zt({color:13751771,roughness:.26,metalness:.88}),M=new Zt({color:14261048,roughness:.25,metalness:.86});n.add(gc(-1,d,f)),n.add(gc(1,h,f));const v=new Kt(6.35,.14,1.38),x=new rt(v,u);x.position.set(.82,.51,0),n.add(x),[-.95,.95].forEach(ct=>{const dt=new rt(new Kt(4.4,.03,.72),u);dt.position.set(1.5,.59,ct),n.add(dt);const Dt=new rt(new Kt(3.8,.035,.06),g);Dt.position.set(1.6,.6,ct*1.18),n.add(Dt)}),(e==null?void 0:e.preset)==="bmw-m"&&[41187,1916037,14753070].forEach((dt,Dt)=>{const yt=new rt(new Kt(6.1,.025,.14),new Zt({color:dt,roughness:.25}));yt.position.set(.85,.59,-.22+Dt*.22),n.add(yt)});const R=new Le(.58,.58,6.2,20,1,!0,0,Math.PI);R.rotateZ(Math.PI/2),R.rotateX(Math.PI);const b=new rt(R,u);b.scale.set(1,.45,1),b.position.set(.85,.36,0),n.add(b);const A=new rt(new Kt(.08,.52,1.24),u);A.position.set(3.96,.28,0),n.add(A);const L=new pe;L.position.set(.55,.58,0);const w=new Lr(.42,1.65,10,18);w.rotateZ(Math.PI/2),w.scale(1,.72,1.05);const y=new rt(w,u);y.position.set(.15,.2,0),L.add(y);const D=new _n(.43,20,14,0,Math.PI*2,0,Math.PI*.55);D.scale(2.15,.78,.98);const B=new rt(D,_);B.position.set(-.22,.21,0),L.add(B);const G=new rt(new Kt(.48,.12,.22),u);G.position.set(.18,.53,0),L.add(G);const K=new rt(new Kt(.32,.34,.04),_);K.position.set(1.22,.46,0),K.rotation.z=-.35,L.add(K),n.add(L);const V=new pe,k=new rt(new Kt(.32,.36,.08),p);k.position.set(4.18,.04,0),V.add(k);const U=new rt(new Le(.06,.06,.34,12),p);U.rotation.z=Math.PI/2,U.position.set(4.24,-.09,0),V.add(U);const z=new pe;z.position.set(4.44,-.09,0);const Y=new rt(new Le(.05,.035,.09,10),M);Y.rotation.z=Math.PI/2,z.add(Y);for(let ct=0;ct<2;ct++){const dt=new rt(new Kt(.02,.22,.08),M),Dt=ct*Math.PI;dt.position.set(0,Math.cos(Dt)*.11,Math.sin(Dt)*.11),dt.rotation.x=Dt,dt.rotation.y=.42,z.add(dt)}V.add(z);const et=new rt(new Kt(.28,.55,.035),p);et.position.set(4.36,-.14,.24),V.add(et);const ot=new rt(new Kt(.34,.06,.28),p);ot.position.set(4.18,.16,.14),V.add(ot),n.add(V);const xt=new pe;[.14,.26,.38,.5,.62,.75,.87].forEach(ct=>{const dt=(ct-.5)*8,Dt=ba(ct)*1.92,yt=(wd(ct)-bd(ct))*.88,at=new rt(new Kt(.04,yt,Dt),m);at.position.set(dt,.22,0),xt.add(at)}),[-1.05,1.05].forEach(ct=>{const dt=new rt(new Kt(7.2,.34,.04),m);dt.position.set(.2,.22,ct),xt.add(dt)});const Q=new rt(new Kt(1.4,.26,.52),new Zt({color:165063,roughness:.4}));Q.position.set(-.3,.26,0),xt.add(Q);const st=new rt(new Le(.18,.18,.74,16),new Zt({color:16096779,roughness:.28,metalness:.75}));st.rotation.z=Math.PI/2,st.position.set(2.45,.22,0),xt.add(st);const vt=new rt(new _n(t?.16:.06,16,12),new Zt({color:16096779,emissive:new Nt(11817737),roughness:.2,metalness:.6}));return vt.position.set((800-i.specs.cgMm-400)*ov,.38,0),xt.add(vt),xt.visible=t,n.add(xt),{group:n,animate(ct){z.rotation.x+=ct*18}}}const ae=.01;function av(i){const t=i.specs.lengthMm,e=i.hullParams,n=t*e.beamRatio/2,s=t*e.depthRatio;function r(u){const g=Math.max(0,Math.min(1,u/t)),_=g<.38?t*e.rocker*2.2*Math.pow((.38-g)/.38,2.2):0,m=g>.65?t*e.rocker*1.9*Math.pow((g-.65)/.35,2.2):0;return _+m}function o(u){const g=Math.max(0,Math.min(1,u/t));return g<=.002||g>=.998?0:n*Math.pow(Math.sin(Math.PI*g),e.fullnessPow)}function a(u){const g=Math.max(0,Math.min(1,u/t));return o(u)*(1-e.flareRatio*(.75+.25*Math.sin(Math.PI*g)))}function l(u){const g=Math.max(0,Math.min(1,u/t)),_=a(u);if(_<.5)return r(u);const m=e.deadriseMid+14*Math.pow(Math.abs(g-.5)*2,1.8);return r(u)+_*Math.tan(m*Math.PI/180)}function c(u){const g=Math.max(0,Math.min(1,u/t)),_=s*.82;return g<=.52?_+t*e.bowLift*Math.pow((.52-g)/.52,2.25):_+t*e.sternLift*Math.pow((g-.52)/.48,2.2)}const d=s*.44,h=s*.52,f=[{name:"F1",x:Math.round(t*.14),role:"FORE"},{name:"F2",x:Math.round(t*.26),role:"FORE_WALL"},{name:"F3",x:Math.round(t*.38),role:"MID"},{name:"F4",x:Math.round(t*.5),role:"MID"},{name:"F5",x:Math.round(t*.62),role:"MID"},{name:"F6",x:Math.round(t*.75),role:"AFT_WALL"},{name:"F7",x:Math.round(t*.87),role:"AFT"}];return{L:t,halfBeamMax:n,baseDepth:s,floorZ:d,waterlineZ:h,stations:f,zKeel:r,yChine:a,zChine:l,ySheer:o,zSheer:c}}function ls(i,t){const e=i.length,n=new Float32Array(e*2*3),s=new Float32Array(e*2*2),r=[];for(let a=0;a<e;a++){const l=a/(e-1),c=i[a],d=t[a],h=a*2,f=a*2+1;if(n[h*3]=c.x,n[h*3+1]=c.y,n[h*3+2]=c.z,s[h*2]=l,s[h*2+1]=0,n[f*3]=d.x,n[f*3+1]=d.y,n[f*3+2]=d.z,s[f*2]=l,s[f*2+1]=1,a<e-1){const u=h,g=f,_=h+2,m=f+2;r.push(u,_,g,g,_,m)}}const o=new _e;return o.setAttribute("position",new Fe(n,3)),o.setAttribute("uv",new Fe(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function ze(i,t,e,n,s){return new C((e-i/2)*ae,(s-t)*ae,n*ae)}function lv(i,t){const e=new pe,n=new hi([new C(0,0,0),new C(-.08,.22,0),new C(.06,.48,0),new C(.02,.72,0),new C(-.14,.84,0)]),s=new Gn(n,20,.068,10,!1),r=new rt(s,i);e.add(r);const o=new _n(.145,14,12);o.scale(1.15,1.45,.58);const a=new rt(o,i);a.position.set(.07,.24,0),a.rotation.z=-.35,e.add(a);const l=new rt(new _n(.085,12,10),i);l.position.set(-.14,.85,0),e.add(l);const c=new Yn(.036,.34,8);c.rotateZ(Math.PI/2+.14);const d=new rt(c,t);d.position.set(-.34,.82,0),e.add(d);const h=new Yn(.04,.16,6);h.rotateZ(-.7);const f=new rt(h,i);return f.position.set(-.04,.91,0),e.add(f),e}function cv(i,t){const e=new pe,n=new Xi;n.moveTo(0,0),n.bezierCurveTo(.22,.08,.26,.36,0,.58),n.bezierCurveTo(-.26,.36,-.22,.08,0,0);const s=new Ts(n,{depth:.03,bevelEnabled:!0,bevelThickness:.01,bevelSize:.01,bevelSegments:2});s.center();const r=new rt(s,i);r.rotation.y=Math.PI/2,r.position.set(0,.36,0),e.add(r);const o=new rt(new Le(.025,.03,.28,8),t);return o.position.set(0,.12,0),e.add(o),e}function Ea(i,{mode:t="rc",xray:e=!1,design:n=null}={}){const s=av(i),{L:r,waterlineZ:o}=s,a=i.id==="kolek-lincang",l=new pe;l.name=i.id;const c=rv(i.id,n),d=nv(a,(n==null?void 0:n.deckColor)||null),h=Md(),f=new ai({map:c,roughness:.26,metalness:.04,clearcoat:.82,clearcoatRoughness:.16,side:ye,transparent:e,opacity:e?.24:1,depthWrite:!e}),u=new ai({color:(n==null?void 0:n.preset)==="bmw-m"?1120295:a?12131356:12722714,roughness:.3,metalness:.05,clearcoat:.72,clearcoatRoughness:.2,side:ye,transparent:e,opacity:e?.2:1,depthWrite:!e}),g=new Zt({map:d,roughness:.52,metalness:.05}),_=new Zt({color:n!=null&&n.hullColor?new Nt(n.hullColor):a?3873546:6041106,roughness:.45,metalness:.06}),m=new Zt({map:h,color:e?16172133:14993050,emissive:e?new Nt(5914128):new Nt(0),roughness:.65,side:ye}),p=new Zt({color:14263361,roughness:.24,metalness:.88}),M=new Zt({color:13358561,roughness:.28,metalness:.85}),v=84,x=[],R=[],b=[],A=[],L=[],w=[],y=[];for(let ft=0;ft<=v;ft++){const P=ft/v*r,Ft=s.zKeel(P),W=s.yChine(P),tt=s.zChine(P),q=s.ySheer(P),pt=s.zSheer(P);x.push(ze(r,o,P,0,Ft)),R.push(ze(r,o,P,-W,tt)),b.push(ze(r,o,P,W,tt)),A.push(ze(r,o,P,-q,pt)),L.push(ze(r,o,P,q,pt));const $=W*.78,T=Math.max(Ft+4,s.floorZ);w.push(ze(r,o,P,-$,T)),y.push(ze(r,o,P,$,T))}const D=new pe;D.add(new rt(ls(x,R),u)),D.add(new rt(ls(x,b),u)),D.add(new rt(ls(R,A),f)),D.add(new rt(ls(b,L),f));const B=a?_:g,G=new hi(A),K=new hi(L);D.add(new rt(new Gn(G,72,.045,7,!1),B)),D.add(new rt(new Gn(K,72,.045,7,!1),B));const V=ls(w.slice(14,71),y.slice(14,71)),k=new Zt({map:d,roughness:.62,side:ye,transparent:e,opacity:e?.25:1});D.add(new rt(V,k)),[.24,.36,.64,.76].forEach(ft=>{const P=r*ft,Ft=s.ySheer(P)*1.9*ae,W=(s.zSheer(P)-18-o)*ae,tt=new rt(new Kt(.18,.04,Ft),_);tt.position.set((P-r/2)*ae,W,0),D.add(tt)});const U=ze(r,o,0,0,s.zSheer(0)),z=new hi([ze(r,o,r*.04,0,s.zKeel(r*.04)),U,new C(U.x-.32,U.y+.74,0)]);D.add(new rt(new Gn(z,18,.055,8,!1),_));const Y=ze(r,o,r,0,s.zSheer(r)),et=new hi([ze(r,o,r*.96,0,s.zKeel(r*.96)),Y,new C(Y.x+.3,Y.y+.72,0)]);D.add(new rt(new Gn(et,18,.052,8,!1),_));const ot=lv(g,p),xt=r*.055;if(ot.position.copy(ze(r,o,xt,0,s.zSheer(xt)-4)),D.add(ot),i.hullParams.hasCaping){const ft=new Zt({color:4160826,roughness:.48}),P=cv(ft,_),Ft=r*.14;P.position.copy(ze(r,o,Ft,0,s.zSheer(Ft)-6)),D.add(P)}const Lt=r*.87,Q=s.zSheer(Lt),st=ze(r,o,Lt,0,Q-10);[-.08,.08].forEach(ft=>{const P=new rt(new Kt(.06,.65,.04),_);P.position.set(st.x,st.y+.3,ft),P.rotation.z=-.14,D.add(P)});const vt=new rt(new Kt(.06,.06,.24),_);vt.position.set(st.x+.04,st.y+.45,0),D.add(vt),l.add(D);const ct=new pe,dt=new Xi;for(let ft=0;ft<=40;ft++){const P=ft/40*r,Ft=(P-r/2)*ae,W=(s.zKeel(P)-o+6)*ae;ft===0?dt.moveTo(Ft,W):dt.lineTo(Ft,W)}for(let ft=40;ft>=0;ft--){const P=ft/40*r,Ft=(P-r/2)*ae,tt=((ft/40<=.24||ft/40>=.78?s.zSheer(P)-8:s.floorZ)-o)*ae;dt.lineTo(Ft,tt)}dt.closePath();const Dt=new Ts(dt,{depth:.04,bevelEnabled:!1});Dt.translate(0,0,-.02),ct.add(new rt(Dt,m)),s.stations.forEach(ft=>{const P=ft.x,Ft=s.yChine(P)*ae,W=(s.zChine(P)-o)*ae,tt=s.ySheer(P)*ae,q=(s.zSheer(P)-o)*ae,pt=(s.zKeel(P)-o)*ae,$=new Xi;if($.moveTo(-tt,q),$.lineTo(tt,q),$.lineTo(Ft,W),$.lineTo(0,pt),$.lineTo(-Ft,W),$.closePath(),ft.role==="MID"&&tt>.25){const F=new Tr,j=tt*.58,I=(s.floorZ*.48-o)*ae;F.moveTo(-j,q-.04),F.lineTo(j,q-.04),F.lineTo(j,I),F.lineTo(-j,I),F.closePath(),$.holes.push(F)}const T=new Ts($,{depth:.04,bevelEnabled:!1});T.rotateY(Math.PI/2);const S=new rt(T,m);S.position.set((P-r/2)*ae-.02,0,0),ct.add(S)});const yt=(r-i.specs.cgMm-r/2)*ae,at=new rt(new _n(e?.14:.07,16,12),new Zt({color:16096779,emissive:new Nt(11817737),roughness:.2,metalness:.6}));at.position.set(yt,(s.floorZ-o)*ae+.14,0),ct.add(at),l.add(ct);let Ut=null;if(t==="static"){const ft=new pe,P=(r*.44-r/2)*ae,Ft=(s.floorZ-o)*ae,W=r*.56*ae,tt=new rt(new Le(.032,.055,W,10),g);tt.position.set(P,Ft+W/2,0),ft.add(tt);const q=new rt(new Le(.024,.028,3.25,8),_);q.position.set(P+.18,Ft+W*.72,.05),q.rotation.z=1.06,ft.add(q);const pt=new rt(new Le(.022,.026,3.05,8),_);pt.position.set(P+.34,Ft+1.45,.05),pt.rotation.z=1.24,ft.add(pt);const $=new ji(2.85,2.35,16,12),T=$.attributes.position;for(let gt=0;gt<T.count;gt++){const bt=T.getX(gt),Wt=T.getY(gt),ht=(bt+1.425)/2.85,St=(Wt+1.175)/2.35;T.setY(gt,Wt*(.78+.22*ht)+ht*.65+St*.15),T.setZ(gt,Math.sin(ht*Math.PI)*Math.sin(St*Math.PI)*.28+.04)}$.computeVertexNormals();const S=new Zt({color:16051416,roughness:.88,metalness:0,side:ye}),F=new rt($,S);F.position.set(P+.36,Ft+W*.56,.04),ft.add(F);const j=new Zc({color:14075041}),I=new _e().setFromPoints([new C(P,Ft+W*.94,0),ze(r,o,r*.15,0,s.zSheer(r*.15)),new C(P,Ft+W*.94,0),ze(r,o,r*.82,0,s.zSheer(r*.82))]);ft.add(new vu(I,j));const J=-o*ae-.36,Et=new rt(new Kt(3.8,.14,1.35),_);Et.position.set(0,J,0),ft.add(Et),[.32,.68].forEach(gt=>{const bt=r*gt,Wt=(s.zKeel(bt)-o)*ae,ht=new rt(new Kt(.14,Math.max(.28,Wt-J+.12),s.yChine(bt)*2.1*ae),g);ht.position.set((bt-r/2)*ae,(J+Wt)/2,0),ft.add(ht)}),l.add(ft)}else{const ft=new pe,P=2.54,Ft=a?.75:.82,W=(s.floorZ-o)*ae+.18,tt=new rt(new Kt(P,.36,Ft),new Zt({color:1976635,roughness:.45,transparent:e,opacity:e?.45:1}));tt.position.set(0,W,0),ft.add(tt);const q=new rt(new Kt(P+.06,.05,Ft+.06),new Zt({color:n!=null&&n.stripeColor?new Nt(n.stripeColor):959977,roughness:.35}));q.position.set(0,W+.2,0),ft.add(q);const pt=(s.zKeel(r*.5)-o)*ae,$=.88,T=new rt(new Kt(1.28,$,.08),new Zt({color:1976635,roughness:.5}));T.position.set(0,pt-$/2,0),ft.add(T);const S=new rt(new Lr(.11,.95,8,14),M);S.rotation.z=Math.PI/2,S.position.set(0,pt-$-.06,0),ft.add(S);const F=r*.84,j=(s.zKeel(F)-o)*ae+.06,I=new C((F-r/2)*ae-.3,j+.12,0),J=new C((F-r/2)*ae+.46,j-.06,0),Et=new nd(I,J);ft.add(new rt(new Gn(Et,4,.028,8,!1),M)),Ut=new pe,Ut.position.copy(J);const gt=new rt(new Le(.05,.04,.1,10),p);gt.rotation.z=Math.PI/2,Ut.add(gt);for(let Wt=0;Wt<3;Wt++){const ht=new rt(new Kt(.02,.18,.08),p),St=Wt*Math.PI*2/3;ht.position.set(0,Math.cos(St)*.1,Math.sin(St)*.1),ht.rotation.x=St,ht.rotation.y=.45,Ut.add(ht)}ft.add(Ut);const bt=new rt(new Kt(.24,.48,.035),M);bt.position.set(J.x+.24,J.y-.12,0),ft.add(bt),l.add(ft)}return{group:l,animate(ft){Ut&&(Ut.rotation.x+=ft*14)}}}function Ed(i={}){const{deepColor:t=408911,shallowColor:e=1014666,skyColor:n=5023436,sunColor:s=16768168,sunDir:r=new C(.55,.36,-.75).normalize(),foamEdge:o=!0,opacity:a=1}=i;return new vn({transparent:a<1,uniforms:{uTime:{value:0},uDeep:{value:new Nt(t)},uShallow:{value:new Nt(e)},uSky:{value:new Nt(n)},uSunCol:{value:new Nt(s)},uSunDir:{value:r.clone().normalize()},uFoamEdge:{value:o?1:0},uOpacity:{value:a}},vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vWaveH;

      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        float w1 = sin(worldPos.x * 0.42 + uTime * 2.1) * cos(worldPos.z * 0.36 - uTime * 1.7);
        float w2 = sin((worldPos.x + worldPos.z) * 0.78 - uTime * 2.9);
        float h = (w1 * 0.055 + w2 * 0.025);
        worldPos.y += h;
        vWaveH = h;
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uDeep;
      uniform vec3 uShallow;
      uniform vec3 uSky;
      uniform vec3 uSunCol;
      uniform vec3 uSunDir;
      uniform float uFoamEdge;
      uniform float uOpacity;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vWaveH;

      void main() {
        float px = vWorldPos.x;
        float pz = vWorldPos.z;

        // Multi-octave water wave normal perturbation for crisp liquid sheen
        float nx =
          cos(px * 0.42 + uTime * 2.1) * 0.11 +
          cos((px * 0.85 - pz * 0.62) - uTime * 2.9) * 0.08 +
          cos((px * 1.9 + pz * 1.4) + uTime * 3.8) * 0.045;
        float nz =
          sin(pz * 0.39 - uTime * 1.8) * 0.11 +
          sin((px * 0.68 + pz * 0.92) + uTime * 2.5) * 0.08 +
          sin((px * 1.5 - pz * 2.1) - uTime * 3.4) * 0.045;
        vec3 N = normalize(vec3(nx, 1.0, nz));
        vec3 V = normalize(cameraPosition - vWorldPos);

        // Rich Fresnel sky reflection balanced with emerald/navy water depth
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.6);
        float swell = clamp(0.45 + vWaveH * 5.2 + sin(px * 0.25 + pz * 0.25 - uTime) * 0.08, 0.0, 1.0);
        vec3 baseWater = mix(uDeep, uShallow, swell);
        vec3 col = mix(baseWater, uSky, clamp(fresnel * 0.56, 0.0, 0.62));

        // Crisp sunlight specular sparkle + broad water sheen
        vec3 H = normalize(uSunDir + V);
        float spec = pow(max(dot(N, H), 0.0), 120.0);
        float glint = pow(max(dot(N, H), 0.0), 22.0) * 0.24;
        col += uSunCol * (spec * 1.35 + glint);

        // Natural broken shoreline surf foam (thin organic edge, not thick plastic strip)
        if (uFoamEdge > 0.5) {
          float edgeDist = min(vUv.x, 1.0 - vUv.x);
          float noise1 = sin(vUv.y * 190.0 - uTime * 3.2) * 0.5 + cos(vUv.y * 83.0 + uTime * 1.9) * 0.5;
          float ripple = 0.014 + 0.011 * noise1;
          float foamBand = 1.0 - smoothstep(0.004, ripple + 0.026, edgeDist);
          float foamBreaks = smoothstep(-0.35, 0.65, sin(vUv.y * 260.0 + px * 0.8 + uTime * 2.4));
          col = mix(col, vec3(0.92, 0.97, 1.0), foamBand * (0.42 + 0.42 * foamBreaks));
        }

        gl_FragColor = vec4(col, uOpacity);
      }
    `})}function dv(i={}){const{topColor:t=730437,midColor:e=2845332,horizonColor:n=16032353,sunColor:s=16770229,sunDir:r=new C(.55,.34,-.76).normalize(),cloudTint:o=16771276}=i,a=new _n(290,36,24),l=new vn({side:He,depthWrite:!1,uniforms:{uTime:{value:0},uTop:{value:new Nt(t)},uMid:{value:new Nt(e)},uHorizon:{value:new Nt(n)},uSunCol:{value:new Nt(s)},uSunDir:{value:r.clone().normalize()},uCloudTint:{value:new Nt(o)}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uTop;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform vec3 uSunCol;
      uniform vec3 uSunDir;
      uniform vec3 uCloudTint;
      varying vec3 vDir;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float amp = 0.52;
        for (int i = 0; i < 4; i++) {
          v += amp * vnoise(p);
          p = p * 2.08 + vec2(11.3, 7.7);
          amp *= 0.48;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vDir);
        float h = clamp(dir.y, -0.05, 1.0);
        vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.24, h));
        col = mix(col, uTop, smoothstep(0.20, 0.78, h));

        // Sun disc & warm atmospheric scatter
        float sunDot = max(dot(dir, uSunDir), 0.0);
        col += uSunCol * pow(sunDot, 10.0) * 0.48;
        col += uSunCol * smoothstep(0.996, 0.9993, sunDot) * 1.65;

        // Planar projected FBM tropical cumulus clouds (zero vertical streaking!)
        if (dir.y > 0.015) {
          vec2 cloudUv = (dir.xz / (dir.y + 0.18)) * 0.95 + vec2(uTime * 0.012, uTime * 0.005);
          float c = fbm(cloudUv * 1.4);
          float horizonFade = smoothstep(0.015, 0.14, dir.y) * (1.0 - smoothstep(0.55, 0.92, dir.y));
          float cloudMask = smoothstep(0.52, 0.78, c) * horizonFade * 0.55;
          vec3 litCloud = mix(uCloudTint, uSunCol, pow(sunDot, 3.0) * 0.55);
          col = mix(col, litCloud, cloudMask);
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `}),c=new rt(a,l);return c.frustumCulled=!1,c}function cr(i){i&&i.traverse(t=>{t.geometry&&t.geometry.dispose(),(Array.isArray(t.material)?t.material:[t.material]).forEach(n=>{if(n){for(const s of Object.values(n))s&&s.isTexture&&s.dispose();n.dispose()}})})}function vc(i,t){const e=i.specs.lengthMm,n=(e-i.specs.cgMm-e/2)*.01;if(i.id==="liberty")return[{id:"cg",label:`CG ${i.specs.cgMm}mm`,pos:new C(n,.35,0)},{id:"canopy",label:"F1 Cockpit Canopy",pos:new C(.45,.95,0)},{id:"motor",label:i.specs.motor,pos:new C(2.55,.32,0)},{id:"sponson",label:"4mm Twin Sponson",pos:new C(-1.8,.25,1.35)}];const s=[{id:"cg",label:`CG ${i.specs.cgMm}mm`,pos:new C(n,.28,0)},{id:"bow",label:"Carved Bangau",pos:new C(-3.6,1.35,0)}];return t==="static"?(s.push({id:"sail",label:"Malay Lug Sail",pos:new C(-.3,2.35,.15)}),s.push({id:"stand",label:"Display Cradle",pos:new C(0,-.78,.55)})):(s.push({id:"hatch",label:"Watertight RC Bay",pos:new C(0,.6,0)}),s.push({id:"ballast",label:`${i.specs.ballastG}g Ballast Fin`,pos:new C(0,-1.02,.1)})),s}function hv(i,t,e={}){let n=e.mode||t.defaultMode||"rc",s=!!e.xray,r=e.showWaterline!==void 0?!!e.showWaterline:!0,o=!!e.autoSpin,a=e.customDesign||null,l=e.onHotspotsFrame||null;const c=Math.max(i.clientWidth||640,300),d=Math.max(i.clientHeight||420,260);let h;try{h=new _d({antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"})}catch{return i.innerHTML=`
      <div class="viewer-fallback">
        <p>WebGL 3D preview is unavailable in this browser context.</p>
        <img src="${t.photo}" alt="${t.fullName}" />
      </div>
    `,{setPreset(){},setMode(){},setXray(){},setWaterline(){},setAutoSpin(){},setCustomDesign(){},setHotspotsCallback(){},capturePngDataUrl(){return null},dispose(){}}}h.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),h.setSize(c,d),h.toneMapping=Pa,h.toneMappingExposure=1.15,i.innerHTML="",i.appendChild(h.domElement);const f=new Ba,u=new Sa(h),g=u.fromScene(new ev,.04).texture;f.environment=g;const _=new Ye(36,c/d,.1,120);_.position.set(-7.6,3.2,6.2);const m=new Vg(_,h.domElement);m.enableDamping=!0,m.dampingFactor=.07,m.minDistance=4.2,m.maxDistance=20,m.maxPolarAngle=Math.PI*.85,m.target.set(0,.45,0),m.update();const p=new dd(10017016,726568,.8);f.add(p);const M=new ps(16774368,1.9);M.position.set(-7,10,8),f.add(M);const v=new ps(3718648,.95);v.position.set(8,5,-7),f.add(v);const x=new ps(13935193,.6);x.position.set(2,-3,6),f.add(x);const R=new pe,b=new Wa(13.5,64);b.rotateX(-Math.PI/2);const A=Ed({deepColor:339264,shallowColor:743534,skyColor:3711953,sunColor:16770229,sunDir:new C(-.6,.7,.6).normalize(),foamEdge:!1,opacity:.78}),L=new rt(b,A);R.add(L);const w=new Dr(4.45,4.52,96);w.rotateX(-Math.PI/2);const y=new ui({color:3711953,transparent:!0,opacity:.35,side:ye}),D=new rt(w,y);D.position.y=.04,R.add(D),R.visible=r,f.add(R);const B=new pe,G=new Zt({color:857636,roughness:.45,metalness:.25}),K=new Zt({color:13935193,roughness:.3,metalness:.8}),V=new rt(new Le(4.6,4.9,.18,48),G);V.position.y=-1.04,B.add(V);const k=new rt(new Ya(4.62,.035,8,64),K);k.rotation.x=Math.PI/2,k.position.y=-.95,B.add(k),B.visible=n==="static"&&!r,f.add(B);let U=null,z=vc(t,n);function Y(){const dt=U?U.group.rotation.y:0;U&&(f.remove(U.group),cr(U.group)),U=t.id==="liberty"?wa(t,{xray:s,design:a}):Ea(t,{mode:n,xray:s,design:a}),U.group.rotation.y=dt,f.add(U.group),z=vc(t,n),B.visible=n==="static"&&!r,h.render(f,_)}Y();let et=null;const ot={hero:{pos:new C(-7.4,3,6.2),target:new C(0,.45,0)},stern:{pos:new C(7.6,2.7,-5.6),target:new C(.2,.4,0)},side:{pos:new C(0,1.5,9.6),target:new C(0,.5,0)},top:{pos:new C(-.2,10.2,1.6),target:new C(0,.2,0)}};function xt(dt){const Dt=ot[dt]||ot.hero;et={startPos:_.position.clone(),endPos:Dt.pos.clone(),startTarget:m.target.clone(),endTarget:Dt.target.clone(),t:0}}m.addEventListener("start",()=>{et=null});const Lt=new ResizeObserver(dt=>{for(const Dt of dt){const yt=Math.max(Dt.contentRect.width,280),at=Math.max(Dt.contentRect.height,220);_.aspect=yt/at,_.updateProjectionMatrix(),h.setSize(yt,at)}});Lt.observe(i);let Q=0,st=performance.now();const vt=new C;function ct(dt){Q=requestAnimationFrame(ct);const Dt=Math.min((dt-st)/1e3,.05);if(st=dt,A.uniforms.uTime.value=dt*.001,et){et.t=Math.min(1,et.t+Dt*3.2);const yt=1-Math.pow(1-et.t,3);_.position.lerpVectors(et.startPos,et.endPos,yt),m.target.lerpVectors(et.startTarget,et.endTarget,yt),et.t>=1&&(et=null)}if(o&&U&&(U.group.rotation.y+=Dt*.45),U&&U.animate&&U.animate(Dt),m.update(),h.render(f,_),l&&U){const yt=i.clientWidth||c,at=i.clientHeight||d,Ut=U.group.rotation.y,ft=Math.cos(Ut),P=Math.sin(Ut),Ft=z.map(W=>(vt.set(W.pos.x*ft+W.pos.z*P,W.pos.y,-W.pos.x*P+W.pos.z*ft),vt.project(_),{id:W.id,label:W.label,x:(vt.x*.5+.5)*yt,y:(-vt.y*.5+.5)*at,visible:vt.z<1}));l(Ft)}}return Q=requestAnimationFrame(ct),{setPreset:xt,setMode(dt){n=dt,Y()},setXray(dt){s=!!dt,Y()},setWaterline(dt){r=!!dt,R.visible=r,B.visible=n==="static"&&!r},setAutoSpin(dt){o=!!dt,!o&&U&&(U.group.rotation.y=0)},setCustomDesign(dt){a=dt?{...dt}:null,Y()},setHotspotsCallback(dt){l=dt},capturePngDataUrl(dt=""){m.update(),h.render(f,_);const Dt=h.domElement,yt=document.createElement("canvas");yt.width=Dt.width,yt.height=Dt.height;const at=yt.getContext("2d"),Ut=at.createRadialGradient(yt.width*.5,yt.height*.45,20,yt.width*.5,yt.height*.5,yt.width*.65);Ut.addColorStop(0,"#12263e"),Ut.addColorStop(.6,"#091322"),Ut.addColorStop(1,"#060b13"),at.fillStyle=Ut,at.fillRect(0,0,yt.width,yt.height),at.drawImage(Dt,0,0);const ft=Math.max(38,Math.round(yt.height*.08));return at.fillStyle="rgba(7, 12, 20, 0.84)",at.fillRect(0,yt.height-ft,yt.width,ft),at.fillStyle="#d4a259",at.font=`700 ${Math.max(14,Math.round(ft*.42))}px Inter, Arial, sans-serif`,at.textBaseline="middle",at.fillText(dt||`SYRZY RC BOAT WORKSHOP · ${t.fullName}`,20,yt.height-ft/2),yt.toDataURL("image/png")},dispose(){cancelAnimationFrame(Q),Lt.disconnect(),m.dispose(),U&&cr(U.group),cr(R),cr(B),g.dispose(),u.dispose(),h.dispose()}}}function Hn(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function _c(i,t,e,n,s){if(!i||i==="none")return"";if(i==="terengganu"){const l=(n*.16).toFixed(2),c=(s*.16).toFixed(2),d=(n-n*.24).toFixed(2),h=(s-s*.32).toFixed(2),f=(t+n*.48).toFixed(2),u=(e+s*.5).toFixed(2),g=(s*.24).toFixed(2),_=(s*.19).toFixed(2),m=(t+n*.48+s*.08).toFixed(2);return`
      <g>
        <rect x="${t}" y="${e}" width="${n}" height="${s}" fill="#ffffff" stroke="#0f172a" stroke-width="0.4"/>
        <rect x="${(t+Number(l)).toFixed(2)}" y="${(e+Number(c)).toFixed(2)}" width="${d}" height="${h}" fill="#0f172a"/>
        <circle cx="${f}" cy="${u}" r="${g}" fill="#ffffff"/>
        <circle cx="${m}" cy="${u}" r="${_}" fill="#0f172a"/>
        <polygon points="${(Number(m)+2.6).toFixed(2)},${(Number(u)-2.4).toFixed(2)} ${(Number(m)+3.4).toFixed(2)},${(Number(u)-.6).toFixed(2)} ${(Number(m)+5.2).toFixed(2)},${(Number(u)-.6).toFixed(2)} ${(Number(m)+3.8).toFixed(2)},${(Number(u)+.6).toFixed(2)} ${(Number(m)+4.3).toFixed(2)},${(Number(u)+2.4).toFixed(2)} ${(Number(m)+2.6).toFixed(2)},${(Number(u)+1.3).toFixed(2)} ${(Number(m)+.9).toFixed(2)},${(Number(u)+2.4).toFixed(2)} ${(Number(m)+1.4).toFixed(2)},${(Number(u)+.6).toFixed(2)} ${(Number(m)+0).toFixed(2)},${(Number(u)-.6).toFixed(2)} ${(Number(m)+1.8).toFixed(2)},${(Number(u)-.6).toFixed(2)}" fill="#ffffff"/>
      </g>
    `}if(i==="malaysia"){const l=s/14;let c="";for(let d=0;d<14;d++)c+=`<rect x="${t}" y="${(e+d*l).toFixed(2)}" width="${n}" height="${(l+.1).toFixed(2)}" fill="${d%2===0?"#dc2626":"#ffffff"}"/>`;return`
      <g>
        ${c}
        <rect x="${t}" y="${e}" width="${(n*.52).toFixed(2)}" height="${(l*8).toFixed(2)}" fill="#1e3a8a"/>
        <circle cx="${(t+n*.22).toFixed(2)}" cy="${(e+l*4).toFixed(2)}" r="${(l*2.5).toFixed(2)}" fill="#facc15"/>
        <circle cx="${(t+n*.27).toFixed(2)}" cy="${(e+l*4).toFixed(2)}" r="${(l*2).toFixed(2)}" fill="#1e3a8a"/>
        <circle cx="${(t+n*.35).toFixed(2)}" cy="${(e+l*4).toFixed(2)}" r="${(l*1.1).toFixed(2)}" fill="#facc15"/>
        <rect x="${t}" y="${e}" width="${n}" height="${s}" fill="none" stroke="#0f172a" stroke-width="0.4"/>
      </g>
    `}if(i==="usa"){const l=s/13;let c="";for(let d=0;d<13;d++)c+=`<rect x="${t}" y="${(e+d*l).toFixed(2)}" width="${n}" height="${(l+.1).toFixed(2)}" fill="${d%2===0?"#c81e2b":"#ffffff"}"/>`;return`
      <g>
        ${c}
        <rect x="${t}" y="${e}" width="${(n*.44).toFixed(2)}" height="${(l*7).toFixed(2)}" fill="#0f295c"/>
        <circle cx="${(t+n*.12).toFixed(2)}" cy="${(e+s*.16).toFixed(2)}" r="1" fill="#fff"/>
        <circle cx="${(t+n*.22).toFixed(2)}" cy="${(e+s*.16).toFixed(2)}" r="1" fill="#fff"/>
        <circle cx="${(t+n*.32).toFixed(2)}" cy="${(e+s*.16).toFixed(2)}" r="1" fill="#fff"/>
        <circle cx="${(t+n*.17).toFixed(2)}" cy="${(e+s*.34).toFixed(2)}" r="1" fill="#fff"/>
        <circle cx="${(t+n*.27).toFixed(2)}" cy="${(e+s*.34).toFixed(2)}" r="1" fill="#fff"/>
        <rect x="${t}" y="${e}" width="${n}" height="${s}" fill="none" stroke="#0f172a" stroke-width="0.4"/>
      </g>
    `}let r="";const o=n/6,a=s/4;for(let l=0;l<4;l++)for(let c=0;c<6;c++)r+=`<rect x="${(t+c*o).toFixed(2)}" y="${(e+l*a).toFixed(2)}" width="${o.toFixed(2)}" height="${a.toFixed(2)}" fill="${(l+c)%2===0?"#0f172a":"#ffffff"}"/>`;return`<g>${r}<rect x="${t}" y="${e}" width="${n}" height="${s}" fill="none" stroke="#0f172a" stroke-width="0.4"/></g>`}function So(i,t){const e=Hn((t.boatName||i.name).toUpperCase().slice(0,18)),n=Hn((t.boatNumber||"1").slice(0,4)),s=Hn(t.stripeColor||"#1888cc"),r=Hn(t.hullColor||"#0a1c3a"),o=t.preset==="bmw-m"?`
      <rect x="14" y="132" width="269" height="7" fill="#00a0e3"/>
      <rect x="14" y="140" width="269" height="7" fill="#1d3c85"/>
      <rect x="14" y="148" width="269" height="7" fill="#e11d2e"/>
      <rect x="14" y="160" width="269" height="7" fill="#00a0e3"/>
      <rect x="14" y="168" width="269" height="7" fill="#1d3c85"/>
      <rect x="14" y="176" width="269" height="7" fill="#e11d2e"/>
    `:`
      <rect x="14" y="136" width="269" height="10" fill="${s}"/>
      <rect x="14" y="150" width="269" height="6" fill="${r}"/>
      <rect x="14" y="162" width="269" height="10" fill="${s}"/>
      <rect x="14" y="176" width="269" height="6" fill="${r}"/>
    `;return`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="297mm" height="210mm" viewBox="0 0 297 210">
  <rect x="0" y="0" width="297" height="210" fill="#ffffff"/>
  <rect x="8" y="8" width="281" height="194" fill="none" stroke="#94a3b8" stroke-width="0.35" stroke-dasharray="2,1.5"/>

  <text x="14" y="15.5" font-family="Arial, sans-serif" font-size="4.4" font-weight="bold" fill="#0f172a">
    SYRZY WORKSHOP · 1:1 A4 DECAL SHEET · ${Hn(i.fullName.toUpperCase())} (80cm)
  </text>
  <text x="283" y="15.5" text-anchor="end" font-family="Arial, sans-serif" font-size="3.4" fill="#475569">
    Print A4 Landscape 100% · Water-slide / Vinyl
  </text>

  <!-- Port & Starboard Boat Name Banners -->
  <rect x="14" y="24" width="172" height="28" rx="3" fill="${r}" stroke="#0f172a" stroke-width="0.4"/>
  <text x="100" y="42" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="900" fill="#ffffff" letter-spacing="1.2">${e}</text>
  <text x="14" y="56" font-family="Arial, sans-serif" font-size="3.2" fill="#475569">Port Hull Name (172 × 28 mm)</text>

  <rect x="14" y="62" width="172" height="28" rx="3" fill="${r}" stroke="#0f172a" stroke-width="0.4"/>
  <text x="100" y="80" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="900" fill="#ffffff" letter-spacing="1.2">${e}</text>
  <text x="14" y="94" font-family="Arial, sans-serif" font-size="3.2" fill="#475569">Starboard Hull Name (172 × 28 mm)</text>

  <!-- Port & Starboard Race Number Badges -->
  <rect x="196" y="24" width="38" height="44" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="1"/>
  <text x="215" y="53" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="900" fill="#0f172a">${n}</text>

  <rect x="242" y="24" width="38" height="44" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="1"/>
  <text x="261" y="53" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="900" fill="#0f172a">${n}</text>

  <!-- Vector Flag Decals -->
  ${_c(t.flag,196,76,40,25)}
  ${_c(t.flag,242,76,40,25)}

  <!-- Compact Bow/Deck Name Tags -->
  <rect x="14" y="102" width="110" height="18" rx="2" fill="#ffffff" stroke="${s}" stroke-width="0.8"/>
  <text x="69" y="114" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.5" font-weight="bold" fill="#0f172a">${e} #${n}</text>
  <rect x="132" y="102" width="110" height="18" rx="2" fill="#ffffff" stroke="${s}" stroke-width="0.8"/>
  <text x="187" y="114" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.5" font-weight="bold" fill="#0f172a">${e} #${n}</text>

  <!-- Accent Stripes -->
  <text x="14" y="129" font-family="Arial, sans-serif" font-size="3.5" font-weight="bold" fill="#475569">MATCHING HULL &amp; DECK STRIPES (269 mm)</text>
  ${o}

  <!-- 100mm Calibration Bar -->
  <rect x="14" y="191" width="100" height="3.2" fill="#0f172a"/>
  <text x="14" y="189.5" font-family="Arial, sans-serif" font-size="3.4" font-weight="bold" fill="#0f172a">100mm — verify actual size with ruler</text>
  <text x="283" y="194" text-anchor="end" font-family="Arial, sans-serif" font-size="3.4" fill="#475569">Preset: ${Hn(t.preset||"custom")}</text>
</svg>`}function xc(i,t){const e=document.createElement("a");e.href=t,e.download=i,document.body.appendChild(e),e.click(),e.remove()}function uv(i,t,{onPreviewDesign:e,onCapturePng:n}){let s=Ta(t),r=Gd(t);function o(){e&&e(s)}function a(){var h,f,u,g,_,m,p,M;const l=Rd(t,r);i.innerHTML=`
      <div class="customise-grid">
        <!-- LEFT COLUMN: LIVERY DESIGNER -->
        <div class="cust-section">
          <div class="cust-head">
            <div>
              <h3>Livery Designer</h3>
              <p>Live 3D preview · updates hull, stripes, deck, name &amp; decals instantly</p>
            </div>
          </div>

          <div class="cust-field">
            <label class="cust-label">Livery Presets</label>
            <div class="cust-pill-row">
              ${tl.map(v=>`
                  <button
                    type="button"
                    class="cust-preset-btn ${s.preset===v.id?"active":""}"
                    data-preset-id="${v.id}"
                  >
                    <span class="preset-dot" style="background:${v.hullColor};border-color:${v.stripeColor};"></span>
                    <span>${v.label}</span>
                  </button>
                `).join("")}
            </div>
          </div>

          <div class="cust-colors-grid">
            <div class="cust-color-box">
              <label class="cust-label" for="custHullColor">Hull Colour</label>
              <div class="color-picker-row">
                <input type="color" id="custHullColor" class="color-native" value="${s.hullColor}" />
                <span class="mono color-hex">${s.hullColor.toUpperCase()}</span>
              </div>
              <div class="swatch-row">
                ${Fr.map(v=>`
                    <button type="button" class="swatch-btn ${s.hullColor.toLowerCase()===v?"active":""}" data-color-target="hullColor" data-color-val="${v}" style="background:${v};" aria-label="Hull ${v}"></button>
                  `).join("")}
              </div>
            </div>

            <div class="cust-color-box">
              <label class="cust-label" for="custStripeColor">Stripe Colour</label>
              <div class="color-picker-row">
                <input type="color" id="custStripeColor" class="color-native" value="${s.stripeColor}" />
                <span class="mono color-hex">${s.stripeColor.toUpperCase()}</span>
              </div>
              <div class="swatch-row">
                ${Fr.map(v=>`
                    <button type="button" class="swatch-btn ${s.stripeColor.toLowerCase()===v?"active":""}" data-color-target="stripeColor" data-color-val="${v}" style="background:${v};" aria-label="Stripe ${v}"></button>
                  `).join("")}
              </div>
            </div>

            <div class="cust-color-box">
              <label class="cust-label" for="custDeckColor">Deck Colour</label>
              <div class="color-picker-row">
                <input type="color" id="custDeckColor" class="color-native" value="${s.deckColor}" />
                <span class="mono color-hex">${s.deckColor.toUpperCase()}</span>
              </div>
              <div class="swatch-row">
                ${Fr.map(v=>`
                    <button type="button" class="swatch-btn ${s.deckColor.toLowerCase()===v?"active":""}" data-color-target="deckColor" data-color-val="${v}" style="background:${v};" aria-label="Deck ${v}"></button>
                  `).join("")}
              </div>
            </div>
          </div>

          <div class="cust-inputs-row">
            <div class="cust-field" style="flex:2 1 180px;">
              <label class="cust-label" for="custBoatName">Boat Name</label>
              <input type="text" id="custBoatName" class="cust-text-input" maxlength="18" value="${Hn(s.boatName)}" placeholder="e.g. TERENGGANU" />
            </div>
            <div class="cust-field" style="flex:1 1 100px;">
              <label class="cust-label" for="custBoatNum">Boat Number</label>
              <input type="text" id="custBoatNum" class="cust-text-input mono" maxlength="4" value="${Hn(s.boatNumber)}" placeholder="1" />
            </div>
          </div>

          <div class="cust-field">
            <label class="cust-label">Flag Decal</label>
            <div class="cust-pill-row">
              ${Cd.map(v=>`
                  <button
                    type="button"
                    class="cust-choice-btn ${s.flag===v.id?"active":""}"
                    data-flag-id="${v.id}"
                  >
                    ${v.label}
                  </button>
                `).join("")}
            </div>
          </div>

          <div class="cust-decal-preview-card">
            <div class="cust-decal-preview-head">
              <span>Live 1:1 A4 Decal Sheet Preview</span>
              <span class="mono">297 &times; 210 mm</span>
            </div>
            <div class="cust-decal-preview-box" id="inlineDecalPreview">
              ${So(t,s)}
            </div>
          </div>

          <div class="cust-actions-bar">
            <button type="button" class="btn btn-primary cust-big-btn" id="btnSaveDesign">Save My Design</button>
            <button type="button" class="btn btn-marine cust-big-btn" id="btnRaceCustomBoat">Race Custom Boat &rarr;</button>
            <button type="button" class="btn btn-ghost cust-big-btn" id="btnExportPng">Export PNG</button>
            <button type="button" class="btn btn-ghost cust-big-btn" id="btnExportDecal">Export Decal Sheet</button>
            <button type="button" class="btn btn-ghost cust-big-btn" id="btnResetDesign" style="grid-column:1 / -1;">Reset Default Livery</button>
          </div>
        </div>

        <!-- RIGHT COLUMN: MOTOR & 3S SETUP -->
        <div class="cust-section">
          <div class="cust-head">
            <div>
              <h3>Motor &amp; 3S Powertrain Setup</h3>
              <p>Choose Motor A / B / C, 3S Battery, ESC &amp; Prop for live RC estimates</p>
            </div>
          </div>

          <div class="cust-field">
            <label class="cust-label">Motor (A / B / C)</label>
            <div class="setup-cards-col">
              ${To.map(v=>`
                  <button
                    type="button"
                    class="setup-choice-card ${r.motorId===v.id?"active":""}"
                    data-setup-key="motorId"
                    data-setup-val="${v.id}"
                  >
                    <div class="setup-choice-top">
                      <strong>${v.shortLabel} · ${v.tag}</strong>
                      <span class="mono">$${v.priceUsd} USD</span>
                    </div>
                    <div class="setup-choice-sub">${v.name.replace(/^Motor [ABC] · /,"")}</div>
                  </button>
                `).join("")}
            </div>
          </div>

          <div class="cust-field">
            <label class="cust-label">Battery (3S LiPo 11.1V)</label>
            <div class="cust-pill-row">
              ${Ao.map(v=>`
                  <button
                    type="button"
                    class="cust-choice-btn ${r.batteryId===v.id?"active":""}"
                    data-setup-key="batteryId"
                    data-setup-val="${v.id}"
                  >
                    ${v.label.replace(" LiPo (11.1V)","")} · $${v.priceUsd} USD
                  </button>
                `).join("")}
            </div>
          </div>

          <div class="cust-field">
            <label class="cust-label">Waterproof ESC</label>
            <div class="cust-pill-row">
              ${Co.map(v=>`
                  <button
                    type="button"
                    class="cust-choice-btn ${r.escId===v.id?"active":""}"
                    data-setup-key="escId"
                    data-setup-val="${v.id}"
                  >
                    ${v.label.replace(" ESC","")} · $${v.priceUsd} USD
                  </button>
                `).join("")}
            </div>
          </div>

          <div class="cust-field">
            <label class="cust-label">Propeller Size</label>
            <div class="cust-pill-row">
              ${Ro.map(v=>`
                  <button
                    type="button"
                    class="cust-choice-btn ${r.propId===v.id?"active":""}"
                    data-setup-key="propId"
                    data-setup-val="${v.id}"
                  >
                    ${v.label} · $${v.priceUsd} USD
                  </button>
                `).join("")}
            </div>
          </div>

          <!-- ESTIMATED PERFORMANCE CARD -->
          <div class="estimate-card">
            <div class="estimate-head">
              <span>Performance Estimates</span>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-sm btn-marine" id="btnRevMotor">Rev Motor Sound</button>
                <span class="badge badge-locked">RC Boat Estimates (Approx.)</span>
              </div>
            </div>
            <div class="estimate-metrics">
              <div>
                <div class="spec-tile-k">Est. Top Speed</div>
                <div class="estimate-big">${l.estSpeedKmh} <small>km/h</small></div>
              </div>
              <div>
                <div class="spec-tile-k">Est. Runtime</div>
                <div class="estimate-big">${l.estRuntimeMin} <small>min</small></div>
              </div>
              <div>
                <div class="spec-tile-k">Setup Total</div>
                <div class="estimate-big" style="color:var(--brass);">$${l.totalUsd} <small>USD</small></div>
              </div>
            </div>
            <div class="estimate-esc-note ${l.escHeadroomOk?"ok":"warn"}">
              ${l.escNote}
            </div>
          </div>

          <!-- UPDATED PARTS LIST WITH PRICES -->
          <div class="parts-table-wrap">
            <table class="parts-table">
              <thead>
                <tr>
                  <th>Updated RC Setup Parts</th>
                  <th>Qty</th>
                  <th style="text-align:right;">Price (USD)</th>
                </tr>
              </thead>
              <tbody>
                ${l.partsList.map(v=>`
                      <tr>
                        <td>
                          <strong>${v.item}</strong>
                          <div style="font-size:11.5px;color:var(--text-muted);">${v.spec}</div>
                        </td>
                        <td class="mono">&times;${v.qty}</td>
                        <td class="mono" style="text-align:right;font-weight:700;">$${v.unitUsd} USD</td>
                      </tr>
                    `).join("")}
                <tr style="background:rgba(212,162,89,0.08);">
                  <td colspan="2"><strong>Estimated Total RC Hardware Pack</strong></td>
                  <td class="mono" style="text-align:right;font-weight:800;color:var(--brass);">$${l.totalUsd} USD</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;const c=()=>{const v=i.querySelector("#inlineDecalPreview");v&&(v.innerHTML=So(t,s))};i.querySelectorAll("[data-preset-id]").forEach(v=>{v.addEventListener("click",()=>{Ot.playClick();const x=tl.find(R=>R.id===v.getAttribute("data-preset-id"));x&&(s={...s,preset:x.id,hullColor:x.hullColor,stripeColor:x.stripeColor,deckColor:x.deckColor},o(),a())})});const d=(v,x)=>{var R;(R=i.querySelector(v))==null||R.addEventListener("input",b=>{var L;s={...s,preset:"custom",[x]:b.target.value},o(),c();const A=(L=b.target.parentElement)==null?void 0:L.querySelector(".color-hex");A&&(A.textContent=b.target.value.toUpperCase())})};d("#custHullColor","hullColor"),d("#custStripeColor","stripeColor"),d("#custDeckColor","deckColor"),i.querySelectorAll("[data-color-target]").forEach(v=>{v.addEventListener("click",()=>{Ot.playClick();const x=v.getAttribute("data-color-target"),R=v.getAttribute("data-color-val");s={...s,preset:s.preset==="bmw-m"?"custom":s.preset,[x]:R},o(),a()})}),(h=i.querySelector("#custBoatName"))==null||h.addEventListener("input",v=>{s={...s,boatName:v.target.value},o(),c()}),(f=i.querySelector("#custBoatNum"))==null||f.addEventListener("input",v=>{s={...s,boatNumber:v.target.value},o(),c()}),i.querySelectorAll("[data-flag-id]").forEach(v=>{v.addEventListener("click",()=>{Ot.playClick(),s={...s,flag:v.getAttribute("data-flag-id")},o(),a()})}),(u=i.querySelector("#btnSaveDesign"))==null||u.addEventListener("click",()=>{nl(t.id,s),kr(t.id,r),Ot.playSuccess(),cn(`Design saved for ${t.name}!`)}),(g=i.querySelector("#btnRaceCustomBoat"))==null||g.addEventListener("click",()=>{nl(t.id,s),kr(t.id,r),Aa(t.id),Ot.playSuccess(),window.location.hash="#/play"}),(_=i.querySelector("#btnExportPng"))==null||_.addEventListener("click",()=>{Ot.playClick();const v=n?n(s):null;if(!v){cn("3D canvas unavailable for PNG capture");return}xc(`SYRZY-${t.id}-Custom-3D.png`,v),cn("Exported 3D boat PNG")}),(m=i.querySelector("#btnExportDecal"))==null||m.addEventListener("click",()=>{Ot.playClick();const v=So(t,s),x=new Blob([v],{type:"image/svg+xml;charset=utf-8"}),R=URL.createObjectURL(x);xc(`SYRZY-${t.id}-Decal-Sheet-A4.svg`,R),window.setTimeout(()=>URL.revokeObjectURL(R),1500),cn("Exported 1:1 A4 Decal Sheet (.svg)")}),(p=i.querySelector("#btnResetDesign"))==null||p.addEventListener("click",()=>{Ot.playClick(),s=Vd(t),o(),a(),cn(`Reset ${t.name} to default livery`)}),(M=i.querySelector("#btnRevMotor"))==null||M.addEventListener("click",()=>{Ot.unlock(),Ot.playMotorDyno(r.motorId)}),i.querySelectorAll("[data-setup-key]").forEach(v=>{v.addEventListener("click",()=>{Ot.playClick();const x=v.getAttribute("data-setup-key"),R=v.getAttribute("data-setup-val");r={...r,[x]:R},kr(t.id,r),a()})})}a()}const Mo=new Map,fv=["100mm","CG ","SKALA","PERAHU","UKUR","GARIS","Cantum","Hujung","Frame ","Satu helai","Lembaran","Setup RC","1. RANGKA","2. BALUT","3. SPAN","4. PRIMER","5. SETUP","Potong ","Pastikan ","Sumbat ","Sapu ","Motor:","ESC:","Bateri:","Kipas:","WAJIB","SPESIFIKASI"],pv=/^F[1-7]$/;function mv(i,t,e){const n=i.querySelector(".hdr, h1"),s=n?n.textContent.trim():"",r=Array.from(i.querySelectorAll("svg text")).map(c=>c.textContent.replace(/\s+/g," ").trim()).filter(c=>!(!c||c===s||pv.test(c)||fv.some(d=>c.startsWith(d)))),o=[];for(const c of r)o.includes(c)||o.push(c);let a=s||`Sheet ${t+1} / ${e}`,l=o;if(s.includes("Liberty")){const c=o.filter(h=>!h.includes("mm")||h.includes("bhg")),d=c.length?c:o;l=d,a=d.length?`Page ${t+1}/${e} — ${d.join(" + ")}`:`Page ${t+1}/${e}`}else o.length===0&&s&&(l=[s.replace(/^PAGE\s+\d+\s*\/\s*\d+\s*—\s*/i,"")]);return{index:t,label:a,tiles:l,html:i.outerHTML}}async function gv(i){if(Mo.has(i))return Mo.get(i);let t="",e;for(let l=0;l<2;l++)try{const c=await fetch(i);if(!c.ok)throw new Error(`Failed to load ${i}`);t=await c.text();break}catch(c){e=c}if(!t)throw e;const n=new DOMParser().parseFromString(t,"text/html"),s=Array.from(n.querySelectorAll("head style")).map(l=>l.textContent).join(`
`),r=Array.from(n.querySelectorAll(".page")),o=r.map((l,c)=>mv(l,c,r.length)),a={styleText:s,pages:o};return Mo.set(i,a),a}function vv(i){return i.replace(/\bbody\b/g,"#print-sheet-mount").replace(/\bhtml\s*,/g,"#print-sheet-mount,").concat(`
      #print-sheet-mount .page {
        margin: 0 !important;
        box-shadow: none !important;
        border-radius: 0 !important;
        background: #ffffff !important;
      }
      @media print {
        @page { size: A4 landscape; margin: 0; }
      }
    `)}let yc=!1;function bo(i,t){const e=document.getElementById("print-sheet-mount");if(!e){window.print();return}yc||(window.addEventListener("afterprint",()=>{const n=document.getElementById("print-sheet-mount");n&&(n.innerHTML="")}),yc=!0),e.innerHTML=`<style>${vv(i)}</style>${t}`,window.requestAnimationFrame(()=>{window.print()})}function _v(i){return`
    <div class="page" style="width:297mm;height:210mm;position:relative;background:#fff;">
      <svg width="297mm" height="210mm" viewBox="0 0 297 210" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="15" width="274" height="182" fill="none" stroke="#94a3b8" stroke-width="0.4" stroke-dasharray="3,2"/>
        <text x="12" y="11" font-family="Arial,sans-serif" font-size="4.2" font-weight="bold" fill="#0f172a">SPACER SHEET — CENTER KEEL SPINE (x1) [BARIS 1/2 • LAJUR 2/3]</text>
        <text x="286" y="11" text-anchor="end" font-family="Arial,sans-serif" font-size="3.5" fill="#475569">Cantum kiri(12) | Cantum kanan(286) | Cantum bawah(197)</text>
        <g stroke="#dc2626" stroke-width="0.35" fill="none">
          <circle cx="12" cy="60" r="2.2"/><line x1="8" y1="60" x2="16" y2="60"/><line x1="12" y1="56" x2="12" y2="64"/>
          <circle cx="286" cy="60" r="2.2"/><line x1="282" y1="60" x2="290" y2="60"/><line x1="286" y1="56" x2="286" y2="64"/>
          <circle cx="149" cy="197" r="2.2"/><line x1="145" y1="197" x2="153" y2="197"/><line x1="149" y1="193" x2="149" y2="201"/>
        </g>
        <text x="148.5" y="102" text-anchor="middle" font-family="Arial,sans-serif" font-size="5" font-weight="bold" fill="#475569">BLANK ALIGNMENT SPACER (NO CUT GEOMETRY)</text>
        <text x="148.5" y="110" text-anchor="middle" font-family="Arial,sans-serif" font-size="3.6" fill="#64748b">The ${i.name} midships keel spine curves below 182mm into Baris 2/2 • Lajur 2/3 (Page 4).</text>
        <text x="148.5" y="116" text-anchor="middle" font-family="Arial,sans-serif" font-size="3.6" fill="#64748b">Use this sheet only if taping a full 2×3 A4 rectangle.</text>
        <text x="12" y="203" font-family="Arial,sans-serif" font-size="3.4" fill="#475569">${i.fullName.toUpperCase()} (800mm) — ALIGNMENT SPACER</text>
        <text x="286" y="203" text-anchor="end" font-family="Arial,sans-serif" font-size="3.4" fill="#475569">SKALA 1:1 SEBENAR (mm)</text>
      </svg>
    </div>
  `}function xv(i,t){i.innerHTML=`<div style="padding:24px;color:var(--text-secondary);">Loading 1:1 A4 templates (${t.specs.a4Pages} pages)...</div>`;let e=0,n="fit",s=!1;gv(t.files.a4Html).then(({styleText:r,pages:o})=>{var R,b,A,L,w;if(!o.length){i.innerHTML='<div style="padding:24px;">No A4 pages found in template file.</div>';return}const a=[];o.forEach(y=>{y.tiles.forEach(D=>{a.push({tileName:D,pageIdx:y.index})})});const l=t.collectionId==="warisan";i.innerHTML=`
        <div class="tpl-toolbar">
          <div class="tpl-nav-group" style="flex:1 1 320px;min-width:0;">
            <button type="button" class="btn btn-sm btn-ghost" id="tplPrevBtn">&larr; Prev</button>
            <select class="tpl-select" id="tplPageSelect" aria-label="Select A4 template sheet">
              ${o.map((y,D)=>`<option value="${D}">${y.label}</option>`).join("")}
            </select>
            <button type="button" class="btn btn-sm btn-ghost" id="tplNextBtn">Next &rarr;</button>
          </div>

          <div class="tpl-nav-group">
            <button type="button" class="v-btn active" data-tpl-zoom="fit">Fit</button>
            <button type="button" class="v-btn" data-tpl-zoom="0.75">75%</button>
            <button type="button" class="v-btn" data-tpl-zoom="1">100%</button>
            <button type="button" class="btn btn-sm btn-marine" id="tplPrintOneBtn">Print Sheet</button>
            <button type="button" class="btn btn-sm btn-primary" id="tplPrintAllBtn">Print All (${o.length})</button>
            <a href="${t.files.a4Html}" target="_blank" rel="noopener" class="btn btn-sm btn-ghost">Open 1:1 Tab</a>
          </div>
        </div>

        <div class="tpl-tiles-bar" id="tplTilesBar"></div>

        ${l?`
          <div class="tpl-spine-map" id="tplSpineMap" hidden>
            <div class="tpl-spine-map-head">
              <span><strong>Center Keel Spine 2&times;3 Sheet Map</strong> &middot; Baris 1/2 Lajur 2/3 is empty open air above midships keel</span>
              <button type="button" class="btn btn-sm btn-ghost" id="tplPrintSpacerBtn">Print Blank Spacer (1/2 · 2/3)</button>
            </div>
            <div class="tpl-spine-grid">
              <button type="button" class="spine-cell" data-jump-page="0">P1 · Baris 1/2 · Lajur 1/3</button>
              <div class="spine-cell spine-cell-empty">Empty Air · Baris 1/2 · Lajur 2/3 (No cut)</div>
              <button type="button" class="spine-cell" data-jump-page="1">P2 · Baris 1/2 · Lajur 3/3</button>
              <button type="button" class="spine-cell" data-jump-page="2">P3 · Baris 2/2 · Lajur 1/3</button>
              <button type="button" class="spine-cell" data-jump-page="3">P4 · Baris 2/2 · Lajur 2/3</button>
              <button type="button" class="spine-cell" data-jump-page="4">P5 · Baris 2/2 · Lajur 3/3</button>
            </div>
          </div>
        `:""}

        <div class="tpl-all-tiles-panel" id="tplAllTilesPanel" hidden>
          <div class="tpl-all-tiles-grid">
            ${a.map(y=>`<button type="button" class="tile-jump-chip" data-jump-page="${y.pageIdx}">
                    <span class="mono" style="color:var(--brass);">P${y.pageIdx+1}</span>
                    <span>${y.tileName}</span>
                  </button>`).join("")}
          </div>
        </div>

        <div class="tpl-sheet-stage" id="tplStage">
          <div class="tpl-shadow-host" id="tplShadowHost"></div>
        </div>

        <div class="tpl-thumb-strip" id="tplStrip">
          ${o.map((y,D)=>`<button type="button" class="tpl-page-pill ${D===0?"active":""}" data-tpl-idx="${D}">${D+1}</button>`).join("")}
        </div>
      `;const c=i.querySelector("#tplShadowHost"),d=i.querySelector("#tplStage"),h=i.querySelector("#tplPageSelect"),f=i.querySelector("#tplTilesBar"),u=i.querySelector("#tplSpineMap"),g=i.querySelector("#tplAllTilesPanel"),_=c.attachShadow({mode:"open"}),m=1122.52,p=793.7;function M(){if(n!=="fit")return Number(n);const y=Math.max((d.clientWidth||760)-38,260);return Math.min(1,y/m)}function v(){var K;const y=M(),D=Math.round(m*y),B=Math.round(p*y);c.style.width=`${D}px`,c.style.height=`${B}px`,_.innerHTML=`
          <style>
            ${r}
            :host { display: block; width: ${D}px; height: ${B}px; background: #ffffff; }
            .a4-zoom-box {
              width: 297mm;
              height: 210mm;
              transform: scale(${y});
              transform-origin: top left;
              background: #ffffff;
              color: #0f172a;
            }
            .page {
              margin: 0 !important;
              box-shadow: none !important;
              border-radius: 0 !important;
              background: #ffffff !important;
              width: 297mm !important;
              height: 210mm !important;
            }
          </style>
          <div class="a4-zoom-box">${o[e].html}</div>
        `,h.value=String(e),i.querySelectorAll("[data-tpl-idx]").forEach(V=>{V.classList.toggle("active",Number(V.getAttribute("data-tpl-idx"))===e)});const G=o[e].tiles;f.innerHTML=`
          <div class="tpl-tiles-left">
            <span class="tpl-tiles-label">On Sheet ${e+1}/${o.length}:</span>
            ${G.map(V=>`<span class="badge badge-dark">${V}</span>`).join("")}
          </div>
          <button type="button" class="btn btn-sm btn-ghost" id="toggleAllTilesBtn">
            ${s?"Hide":"All"} ${a.length} Tiles Index
          </button>
        `,(K=f.querySelector("#toggleAllTilesBtn"))==null||K.addEventListener("click",()=>{s=!s,g&&(g.hidden=!s),v()}),u&&(u.hidden=e>4,u.querySelectorAll("[data-jump-page]").forEach(V=>{V.classList.toggle("active",Number(V.getAttribute("data-jump-page"))===e)})),d.scrollLeft=0}v(),new ResizeObserver(()=>{n==="fit"&&v()}).observe(d),(R=i.querySelector("#tplPrevBtn"))==null||R.addEventListener("click",()=>{e=(e-1+o.length)%o.length,v()}),(b=i.querySelector("#tplNextBtn"))==null||b.addEventListener("click",()=>{e=(e+1)%o.length,v()}),h==null||h.addEventListener("change",y=>{e=Number(y.target.value),v()}),i.querySelectorAll("[data-tpl-idx]").forEach(y=>{y.addEventListener("click",()=>{e=Number(y.getAttribute("data-tpl-idx")),v()})}),i.querySelectorAll("[data-jump-page]").forEach(y=>{y.addEventListener("click",()=>{e=Number(y.getAttribute("data-jump-page")),v()})}),i.querySelectorAll("[data-tpl-zoom]").forEach(y=>{y.addEventListener("click",()=>{const D=y.getAttribute("data-tpl-zoom");n=D==="fit"?"fit":Number(D),i.querySelectorAll("[data-tpl-zoom]").forEach(B=>B.classList.remove("active")),y.classList.add("active"),v()})}),(A=i.querySelector("#tplPrintOneBtn"))==null||A.addEventListener("click",()=>{const y=o[e].html.replace('class="page"','class="page" style="page-break-after:auto;"');bo(r,y)}),(L=i.querySelector("#tplPrintAllBtn"))==null||L.addEventListener("click",()=>{bo(r,o.map(y=>y.html).join(""))}),(w=i.querySelector("#tplPrintSpacerBtn"))==null||w.addEventListener("click",()=>{bo("",_v(t))})}).catch(r=>{i.innerHTML=`<div style="padding:24px;color:#fb7185;">Could not load template file: ${r.message}</div>`})}const wo=new Map;async function yv(i){if(wo.has(i))return wo.get(i);let t;for(let e=0;e<2;e++)try{const n=await fetch(i);if(!n.ok)throw new Error(`Failed to fetch ${i}`);const s=await n.text();return wo.set(i,s),s}catch(n){t=n}throw t}function Sv(i,t,e,n="guide"){var w,y,D,B,G,K,V;const s=document.createElement("div");s.className="detail-page container";let r=i.defaultMode,o=n||"guide",a=!1,l=!0,c=!1,d=!1,h=!1,f="hero";const u=Nd(i.id),g=Ta(i);s.innerHTML=`
    <div class="detail-topbar">
      <div class="detail-title-group">
        <button type="button" class="btn btn-sm btn-ghost" id="backFleetBtn">&larr; Workshop Fleet</button>
        <h1>${i.fullName}</h1>
        <span class="badge badge-dark">${i.collection}</span>
        <span class="badge badge-mode">${i.modeLabel}</span>
        <span id="detailLockBadge"></span>
      </div>

      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">
        <button type="button" class="btn btn-sm btn-marine" id="detailRaceBoatBtn">Race This Boat &rarr;</button>
        <div class="detail-progress-wrap" id="detailProgressWrap"></div>
      </div>
    </div>

    <section class="viewer-card">
      <div class="viewer-toolbar">
        <div class="viewer-btn-group">
          <button type="button" class="v-btn active" data-preset="hero">3/4 Bow</button>
          <button type="button" class="v-btn" data-preset="stern">Stern</button>
          <button type="button" class="v-btn" data-preset="side">Side</button>
          <button type="button" class="v-btn" data-preset="top">Top</button>
        </div>

        <div class="viewer-btn-group">
          ${i.modes.length>1?`
            <button type="button" class="v-btn active-brass" data-mode="rc" id="modeRcBtn">RC Mode</button>
            <button type="button" class="v-btn" data-mode="static" id="modeStaticBtn">Static Display</button>
          `:'<span class="badge badge-dark">RC Racing Setup</span>'}
          <button type="button" class="v-btn" id="btnXray">X-Ray Frames</button>
          <button type="button" class="v-btn active" id="btnWaterline">Waterline</button>
          <button type="button" class="v-btn" id="btnCadPins">CAD Pins</button>
          <button type="button" class="v-btn" id="btnSpin">Spin</button>
          <button type="button" class="v-btn" id="btnRefPhoto">Ref Photo</button>
        </div>
      </div>

      <div class="viewer-stage">
        <div class="viewer-canvas-host" id="threeHost"></div>
        <div class="cad-pins-layer" id="cadPinsLayer" hidden></div>

        <div class="viewer-hud-tl">
          <span class="badge badge-dark mono">${i.specs.lengthLabel} · ${i.specs.materialLabel}</span>
          <span class="badge badge-dark mono" id="hudModeLabel">${r==="static"?"Static Display":"RC Operational"}</span>
        </div>

        <div class="viewer-pip-photo" id="pipPhotoCard" hidden>
          <img src="${i.photo}" alt="${i.fullName} reference photo" />
          <div class="viewer-pip-cap">
            <span>Finished Photo</span>
            <button type="button" class="v-btn" style="padding:2px 7px;font-size:11px;" id="closePipBtn">&times;</button>
          </div>
        </div>

        <div class="viewer-telemetry-bar">
          <span>Drag to rotate 360° &middot; Scroll / Pinch to zoom</span>
          <span class="mono">${i.specs.lengthMm} &times; ${i.specs.beamMm} &times; ${i.specs.heightMm} mm &middot; CG ${i.specs.cgMm}mm from stern</span>
        </div>
      </div>
    </section>

    <section class="spec-grid-6" aria-label="Boat technical specifications">
      <div class="spec-tile">
        <div class="spec-tile-k">Length / Material</div>
        <div class="spec-tile-v">${i.specs.lengthMm} mm (${i.specs.lengthLabel})</div>
        <div class="spec-tile-sub">${i.specs.materialLabel}</div>
      </div>
      <div class="spec-tile">
        <div class="spec-tile-k">Beam &times; Height</div>
        <div class="spec-tile-v">${i.specs.beamMm} &times; ${i.specs.heightMm} mm</div>
        <div class="spec-tile-sub">${i.difficulty} &middot; ${i.buildTime}</div>
      </div>
      <div class="spec-tile">
        <div class="spec-tile-k">Est. Weight / Ballast</div>
        <div class="spec-tile-v">${i.specs.estKg} kg</div>
        <div class="spec-tile-sub">${i.specs.ballastG>0?`+${i.specs.ballastG}g fin ballast (RC)`:"Zero ballast needed"}</div>
      </div>
      <div class="spec-tile">
        <div class="spec-tile-k">CG From Stern</div>
        <div class="spec-tile-v">${i.specs.cgMm} mm</div>
        <div class="spec-tile-sub">${i.specs.livery.split("/")[0].trim()}</div>
      </div>
      <div class="spec-tile">
        <div class="spec-tile-k">Motor / ESC / LiPo</div>
        <div class="spec-tile-v">${i.specs.motor}</div>
        <div class="spec-tile-sub">${i.specs.esc} &middot; ${i.specs.lipo}</div>
      </div>
      <div class="spec-tile">
        <div class="spec-tile-k">Prop &amp; Plans</div>
        <div class="spec-tile-v">${i.specs.prop}</div>
        <div class="spec-tile-sub" id="specPlansSub">${i.specs.a4Pages} A4 Pages &middot; ${i.specs.laserPartsRc} Parts</div>
      </div>
    </section>

    <div class="plywood-note-bar">
      <span class="badge badge-dark mono">Laser vs 1000 &times; 500 mm Plywood</span>
      <span>${i.specs.plywoodFitNote}</span>
    </div>

    <section class="workshop-panel">
      <div class="tab-strip" role="tablist">
        <button type="button" class="tab-item ${o==="guide"?"active":""}" data-tab="guide" id="tabGuide">Build Guide</button>
        <button type="button" class="tab-item ${o==="customise"?"active":""}" data-tab="customise" id="tabCustomise">Customise</button>
        <button type="button" class="tab-item ${o==="parts"?"active":""}" data-tab="parts" id="tabParts">Parts List (<span id="tabPartsCount">${Ur(i,r).totalQty}</span>)</button>
        <button type="button" class="tab-item ${o==="templates"?"active":""}" data-tab="templates" id="tabTemplates">1:1 A4 Templates (${i.specs.a4Pages})</button>
        <button type="button" class="tab-item ${o==="downloads"?"active":""}" data-tab="downloads" id="tabDownloads">SVG &amp; DXF Files</button>
      </div>
      <div class="tab-body" id="tabBody"></div>
    </section>
  `;const _=s.querySelector("#threeHost"),m=s.querySelector("#cadPinsLayer"),p=hv(_,i,{mode:r,xray:a,showWaterline:l,autoSpin:c,customDesign:g});function M(){var Lt;const k=ms(i.id),U=gs(i.id),z=s.querySelector("#detailLockBadge"),Y=s.querySelector("#detailProgressWrap");z&&(z.innerHTML=k?'<span class="badge badge-unlocked">Unlocked</span>':`<button type="button" class="btn btn-sm btn-primary" id="headerUnlockBtn">Locked · Unlock Demo ($${u.price} USD)</button>`,(Lt=z.querySelector("#headerUnlockBtn"))==null||Lt.addEventListener("click",v)),Y&&(Y.innerHTML=`
        <div class="detail-progress-bar">
          <div class="progress-track" style="margin-top:0;height:7px;">
            <div class="progress-fill ${U.pct===100?"complete":""}" style="width:${U.pct}%"></div>
          </div>
        </div>
        <span class="mono" style="font-size:12.5px;color:var(--text-secondary);">${U.done}/${U.total} (${U.pct}%)</span>
      `);const et=Ur(i,r),ot=s.querySelector("#tabPartsCount");ot&&(ot.textContent=String(et.totalQty));const xt=s.querySelector("#specPlansSub");xt&&(xt.textContent=`${i.specs.a4Pages} A4 Pages · ${et.totalQty} Parts`)}function v(){bc(u.id),cn(`${u.name} unlocked (Demo) — full access enabled`),M(),R(),e&&e()}function x(k,U,z){var et;const Y=document.createElement("div");return Y.className="lock-gate",Y.innerHTML=`
      <div class="lock-gate-blur">${k}</div>
      <div class="lock-gate-overlay">
        <span class="badge badge-locked">Locked Content · Demo Mode</span>
        <h3>${U}</h3>
        <p>${z}</p>
        <button type="button" class="btn btn-primary" id="gateUnlockBtn">
          Unlock ${u.name} ($${u.price} USD Demo)
        </button>
      </div>
    `,(et=Y.querySelector("#gateUnlockBtn"))==null||et.addEventListener("click",v),Y}function R(){var z;const k=s.querySelector("#tabBody");if(!k)return;k.innerHTML="";const U=ms(i.id);if(o==="guide"){const Y=gs(i.id),et=document.createElement("div");et.className="steps-header",et.innerHTML=`
        <div>
          <h3 style="margin:0;font-family:var(--font-display);font-size:18px;">Step-by-Step Build Checklist</h3>
          <span style="font-size:12.5px;color:var(--text-secondary);">Progress saves automatically in your browser · ${Y.done} of ${Y.total} complete</span>
        </div>
        ${Y.done>0?'<button type="button" class="btn btn-sm btn-ghost" id="resetStepsBtn">Reset Progress</button>':""}
      `,(z=et.querySelector("#resetStepsBtn"))==null||z.addEventListener("click",()=>{Bd(i.id),cn(`${i.name} build progress cleared`),M(),R(),e&&e()}),k.appendChild(et);const ot=document.createElement("div");if(ot.className="steps-list",(U?i.buildSteps:i.buildSteps.slice(0,1)).forEach((Lt,Q)=>{const st=kd(i.id,Lt.id),vt=document.createElement("div");vt.className=`step-item ${st?"done":""}`,vt.setAttribute("role","checkbox"),vt.setAttribute("aria-checked",String(st)),vt.setAttribute("tabindex","0"),vt.id=`build-${Lt.id}`,vt.innerHTML=`
          <span class="step-check" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M5 12.5L9.5 17L19 7" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
          <div class="step-content">
            <h4 class="step-title"><span class="step-num-tag">Step ${Q+1}</span> ${Lt.title}</h4>
            <p class="step-desc">${Lt.summary}</p>
          </div>
          <span class="step-badge">${Lt.badge}</span>
        `;const ct=()=>{Od(i.id,Lt.id),M(),R(),e&&e()};vt.addEventListener("click",ct),vt.addEventListener("keydown",dt=>{(dt.key==="Enter"||dt.key===" ")&&(dt.preventDefault(),ct())}),ot.appendChild(vt)}),k.appendChild(ot),!U){const Lt=i.buildSteps.slice(1,4).map((Q,st)=>`
              <div style="padding:10px 0;border-bottom:1px solid var(--border-hair);">
                <strong>${st+2}. ${Q.title}</strong>
                <div style="font-size:12px;color:var(--text-secondary);">${Q.summary}</div>
              </div>`).join("");k.appendChild(x(Lt,`Unlock Steps 2–${i.buildSteps.length} for ${i.name}`,`Step 1 is open to preview. Unlock ${u.name} in Demo Mode to track all build steps, print 1:1 A4 templates, and download laser SVG/DXF files.`))}return}if(o==="customise"){uv(k,i,{onPreviewDesign:Y=>{p.setCustomDesign(Y)},onCapturePng:Y=>{const et=(Y.boatName||i.name).trim(),ot=(Y.boatNumber||"").trim(),xt=`SYRZY RC BOAT WORKSHOP · ${i.fullName}${et?` · ${et}`:""}${ot?` #${ot}`:""}`;return p.capturePngDataUrl(xt)}});return}if(o==="parts"){const{groups:Y,totalQty:et,mode:ot}=Ur(i,r),xt=document.createElement("div");xt.className="steps-header",xt.innerHTML=`
        <div>
          <h3 style="margin:0;font-family:var(--font-display);font-size:18px;">
            Laser &amp; Cut Parts List (${et} pcs · ${ot==="static"?"Static Display":"RC Mode"})
          </h3>
          <span style="font-size:12.5px;color:var(--text-secondary);">4.0mm plywood parts manifest &middot; check parts as you cut</span>
        </div>
      `,k.appendChild(xt),Y.forEach(Lt=>{const Q=document.createElement("div");Q.className="parts-group",Q.innerHTML=`
          <div class="parts-group-head">
            <h3>${Lt.title}</h3>
            <span class="badge badge-dark mono">${Lt.items.reduce((st,vt)=>st+vt.qty,0)} pcs</span>
          </div>
          <div class="parts-table-wrap">
            <table class="parts-table">
              <thead>
                <tr>
                  <th style="width:42px;">Cut</th>
                  <th>Part Name</th>
                  <th>Code</th>
                  <th>Size / Station</th>
                  <th>Workshop Note</th>
                  <th style="text-align:right;">Qty</th>
                </tr>
              </thead>
              <tbody>
                ${Lt.items.map(st=>{const vt=zd(i.id,st.code);return`
                      <tr class="${vt?"part-checked":""}">
                        <td>
                          <input type="checkbox" data-part-code="${st.code}" ${vt?"checked":""} aria-label="Mark ${st.name} cut" />
                        </td>
                        <td><strong>${st.name}</strong></td>
                        <td class="mono" style="font-size:11.5px;color:var(--text-secondary);">${st.code}</td>
                        <td class="mono" style="font-size:12px;">${st.dim}</td>
                        <td style="color:var(--text-secondary);font-size:12.5px;">${st.note}</td>
                        <td style="text-align:right;"><span class="part-qty-pill">&times;${st.qty}</span></td>
                      </tr>
                    `}).join("")}
              </tbody>
            </table>
          </div>
        `,Q.querySelectorAll("[data-part-code]").forEach(st=>{st.addEventListener("change",()=>{Hd(i.id,st.getAttribute("data-part-code")),R()})}),k.appendChild(Q)});return}if(o==="templates"){if(!U){const et=`
          <div style="height:240px;display:flex;align-items:center;justify-content:center;border:1px dashed var(--border-strong);border-radius:10px;">
            <span class="mono">${i.specs.a4Pages} Pages &middot; 1:1 A4 Landscape (297 &times; 210 mm) &middot; 100mm Calibration Bar</span>
          </div>
        `;k.appendChild(x(et,`1:1 A4 Print Templates (${i.specs.a4Pages} Pages)`,`Unlock ${u.name} (Demo) to inspect every 1:1 A4 pattern sheet and print at 100% actual size.`));return}const Y=document.createElement("div");k.appendChild(Y),xv(Y,i);return}if(o==="downloads"){if(!U){const ot=`
          <div style="height:220px;display:flex;align-items:center;justify-content:center;border:1px dashed var(--border-strong);border-radius:10px;">
            <span class="mono">Laser SVG (${i.specs.sheetSizeRc}) &amp; AutoCAD R12 DXF Cut Files</span>
          </div>
        `;k.appendChild(x(ot,"Laser SVG &amp; CAD DXF Cut Files",`Unlock ${u.name} (Demo) to preview the laser nest sheet and download SVG &amp; DXF cutting files.`));return}const Y=document.createElement("div");Y.className="downloads-layout",Y.innerHTML=`
        <div class="laser-bed-card">
          <div class="laser-bed-head">
            <span><strong>1:1 Laser Nest Preview</strong> &middot; <span class="mono">${i.specs.sheetSizeRc}</span></span>
            <span class="mono" style="color:var(--text-secondary);">RED = CUT &middot; GREEN = SCORE</span>
          </div>
          <div class="laser-bed-stage" id="laserSvgPreview">
            <span style="color:#475569;font-size:13px;">Loading laser SVG preview...</span>
          </div>
          <div class="laser-bed-foot">
            <strong>1000 &times; 500 mm Plywood Guide:</strong> ${i.specs.plywoodFitNote}
          </div>
        </div>

        <div class="download-stack">
          <div class="dl-card">
            <div class="dl-card-head">
              <h4>Laser Cutting Vector (SVG)</h4>
              <span class="dl-ext">1:1 mm .SVG</span>
            </div>
            <p>${i.files.note}</p>
            <a href="${i.files.svg}" download="${i.files.svgFilename}" class="btn btn-primary" id="dlSvgBtn">
              Download Laser SVG
            </a>
          </div>

          <div class="dl-card">
            <div class="dl-card-head">
              <h4>CNC / CAD Cut File (DXF)</h4>
              <span class="dl-ext">R12 .DXF</span>
            </div>
            <p>AutoCAD R12 millimeter DXF with separated CUT, SCORE, and LABELS layers ready for LightBurn, RDWorks, or CNC routers.</p>
            <a href="${i.files.dxf}" download="${i.files.dxfFilename}" class="btn btn-marine" id="dlDxfBtn">
              Download DXF File
            </a>
          </div>

          <div class="dl-card">
            <div class="dl-card-head">
              <h4>1:1 A4 Home Printer Pack</h4>
              <span class="dl-ext">${i.specs.a4Pages} Pages .HTML</span>
            </div>
            <p>Full multi-page A4 landscape template sheet pack with 100mm verification ruler and registration crosshairs.</p>
            <a href="${i.files.a4Html}" download="${i.id}-A4-1-1.html" class="btn btn-ghost" id="dlA4Btn">
              Download A4 HTML Pack
            </a>
          </div>
        </div>
      `,k.appendChild(Y),Y.querySelectorAll("a[download]").forEach(ot=>{ot.addEventListener("click",()=>{cn(`Downloading ${ot.getAttribute("download")}`)})});const et=Y.querySelector("#laserSvgPreview");yv(i.files.svg).then(ot=>{et.innerHTML=ot;const xt=et.querySelector("svg");xt&&(xt.removeAttribute("width"),xt.removeAttribute("height"))}).catch(()=>{et.innerHTML='<span style="color:#dc2626;">Preview unavailable</span>'})}}(w=s.querySelector("#backFleetBtn"))==null||w.addEventListener("click",()=>{Ot.playClick(),t&&t()}),(y=s.querySelector("#detailRaceBoatBtn"))==null||y.addEventListener("click",()=>{Ot.playClick(),Aa(i.id),window.location.hash="#/play"}),s.querySelectorAll("[data-preset]").forEach(k=>{k.addEventListener("click",()=>{Ot.playClick(),f=k.getAttribute("data-preset"),s.querySelectorAll("[data-preset]").forEach(U=>{U.classList.toggle("active",U.getAttribute("data-preset")===f)}),p.setPreset(f)})}),s.querySelectorAll("[data-mode]").forEach(k=>{k.addEventListener("click",()=>{var z;Ot.playClick(),r=k.getAttribute("data-mode"),s.querySelectorAll("[data-mode]").forEach(Y=>{Y.classList.toggle("active-brass",Y.getAttribute("data-mode")===r)});const U=s.querySelector("#hudModeLabel");U&&(U.textContent=r==="static"?"Static Display":"RC Operational"),l=r!=="static",(z=s.querySelector("#btnWaterline"))==null||z.classList.toggle("active",l),p.setWaterline(l),p.setMode(r),M(),o==="parts"&&R()})}),(D=s.querySelector("#btnXray"))==null||D.addEventListener("click",k=>{Ot.playClick(),a=!a,k.currentTarget.classList.toggle("active",a),p.setXray(a)}),(B=s.querySelector("#btnWaterline"))==null||B.addEventListener("click",k=>{Ot.playClick(),l=!l,k.currentTarget.classList.toggle("active",l),p.setWaterline(l)});function b(k){!m||!h||(m.innerHTML=k.filter(U=>U.visible&&U.x>16&&U.x<_.clientWidth-16&&U.y>24&&U.y<_.clientHeight-38).map(U=>`
          <div class="cad-pin" style="left:${U.x.toFixed(1)}px;top:${U.y.toFixed(1)}px;">
            <span class="cad-pin-dot"></span>
            <span class="cad-pin-label">${U.label}</span>
          </div>
        `).join(""))}(G=s.querySelector("#btnCadPins"))==null||G.addEventListener("click",k=>{Ot.playClick(),h=!h,k.currentTarget.classList.toggle("active",h),m&&(m.hidden=!h),p.setHotspotsCallback(h?b:null)}),(K=s.querySelector("#btnSpin"))==null||K.addEventListener("click",k=>{Ot.playClick(),c=!c,k.currentTarget.classList.toggle("active",c),p.setAutoSpin(c)});const A=s.querySelector("#pipPhotoCard"),L=s.querySelector("#btnRefPhoto");return L==null||L.addEventListener("click",()=>{Ot.playClick(),d=!d,L.classList.toggle("active",d),A&&(A.hidden=!d)}),(V=s.querySelector("#closePipBtn"))==null||V.addEventListener("click",()=>{Ot.playClick(),d=!1,L==null||L.classList.remove("active"),A&&(A.hidden=!0)}),s.querySelectorAll("[data-tab]").forEach(k=>{k.addEventListener("click",()=>{Ot.playClick(),o=k.getAttribute("data-tab"),s.querySelectorAll("[data-tab]").forEach(U=>{U.classList.toggle("active",U.getAttribute("data-tab")===o)}),R()})}),M(),R(),{element:s,destroy(){p.dispose()}}}function Mv(i,t,e=.14){const n=new pe;let s=0,r=0;const o=1.75;for(let a=0;a<3;a++){const l=.26-a*.045,c=.215-a*.045,d=new rt(new Le(c,l,o+.15,7),i),h=e*(a+1)*.55;d.position.set(r+Math.sin(h)*(o*.5),s+Math.cos(h)*(o*.5),0),d.rotation.z=-h,n.add(d),r+=Math.sin(h)*o,s+=Math.cos(h)*o}for(let a=0;a<7;a++){const l=new pe;l.position.set(r,s,0),l.rotation.y=a*Math.PI*2/7+a%2*.18;const c=new rt(new Kt(1.75,.08,.48),t);c.position.set(.85,.18,0),c.rotation.z=.18,l.add(c);const d=new rt(new Yn(.32,1.85,4),t);d.rotation.z=-Math.PI/2-.36,d.position.set(2.25,-.18,0),l.add(d),n.add(l)}return n}function bv(i,t,e){const n=new pe;[[-1.4,-1.1],[1.4,-1.1],[-1.4,1.1],[1.4,1.1]].forEach(([a,l])=>{const c=new rt(new Kt(.22,1.4,.22),i);c.position.set(a,.65,l),n.add(c)});const s=new rt(new Kt(3.4,1.9,2.7),i);s.position.y=2.1,n.add(s);const r=new rt(new Yn(2.75,1.45,4),t);r.rotation.y=Math.PI/4,r.position.y=3.72,n.add(r);const o=new rt(new Kt(.7,.55,.12),e);return o.position.set(0,2.2,1.36),n.add(o),n}function wv(i,t){const e=new pe,n=new Zt({color:15397110,roughness:.32,metalness:.12}),s=new Zt({color:13935193,roughness:.28,metalness:.72}),r=new Zt({color:16765301,emissive:14251782,emissiveIntensity:t?1.55:.65,roughness:.2}),o=new Zt({color:12131356,emissive:4524554,roughness:.4}),a=i+5.2;[-1,1].forEach(f=>{const u=new pe;u.position.set(f*a,0,0);const g=new rt(new Kt(5.6,3.2,6.2),n);g.position.y=1.4,u.add(g);const _=new rt(new Kt(3.8,17.5,4.2),n);_.position.y=11.2,u.add(_);const m=new rt(new Kt(.22,13.5,1.3),r);m.position.set(-f*1.92,11.2,0),u.add(m);const p=new rt(new Kt(4.4,1.1,4.8),s);p.position.y=20.2,u.add(p);const M=new rt(new Yn(1.6,3.6,4),s);M.rotation.y=Math.PI/4,M.position.y=22.5,u.add(M),e.add(u)});const l=new rt(new Kt(a*2-2.2,2.2,3.4),n);l.position.y=16.5,e.add(l);const c=new rt(new Kt(a*2-3.6,1,3.56),r);c.position.y=16.5,e.add(c);const d=new rt(new Kt(i*1.9,1.5,.45),o);d.position.y=11.4,e.add(d);const h=new rt(new Kt(i*1.92,.25,.55),s);return h.position.y=10.6,e.add(h),e}function Ev(i,t,e,n){const s=new C(0,1,0),r=120,o=[];for(let V=0;V<r;V++)o.push(t.getPointAt(V/r));const a=new ji(540,540,84,84);a.rotateX(-Math.PI/2);const l=a.attributes.position,c=new Float32Array(l.count*3),d=new Nt(12098410),h=new Nt(2977338),f=new Nt(1789230),u=new Nt;for(let V=0;V<l.count;V++){const k=l.getX(V),U=l.getZ(V);let z=1/0;for(let et=0;et<r;et+=2){const ot=Math.hypot(k-o[et].x,U-o[et].z);ot<z&&(z=ot)}let Y=-.35;if(z<e+1.5)Y=-1.1,u.copy(d);else if(z<e+5.5){const et=(z-(e+1.5))/4;Y=-.25+et*.45,u.lerpColors(d,h,et)}else{const et=z-(e+5.5),ot=Math.sin(k*.045)*Math.cos(U*.045)*2.4+Math.sin((k+U)*.022)*3,xt=Math.max(0,Math.hypot(k,U)-145)*.22;Y=.2+Math.min(22,et*.07+Math.max(0,ot)+xt),u.lerpColors(h,f,Math.min(1,Y/10))}l.setY(V,Y),c[V*3]=u.r,c[V*3+1]=u.g,c[V*3+2]=u.b}a.setAttribute("color",new Fe(c,3)),a.computeVertexNormals();const g=new Zt({vertexColors:!0,roughness:.92,metalness:.02});i.add(new rt(a,g));const _=n.id!=="ch1-dawn",m=.045,p=t.getPointAt(m),M=t.getTangentAt(m).normalize(),v=wv(e,_);v.position.copy(p),v.rotation.y=Math.atan2(M.x,M.z),i.add(v);const x=t.getPointAt(0),R=t.getTangentAt(0).normalize(),b=new C().crossVectors(R,s).normalize(),A=new Zt({color:16317180,roughness:.3}),L=new Zt({color:15680580,emissive:8330525,roughness:.35});[-1,1].forEach(V=>{const k=x.clone().addScaledVector(b,V*(e-2)),U=new rt(new Le(.45,.58,1.4,12),L);U.position.set(k.x,.55,k.z),i.add(U);const z=new rt(new Le(.28,.44,.95,12),A);z.position.set(k.x,1.65,k.z),i.add(z)});const w=new Zt({color:7029795,roughness:.85}),y=new Zt({color:2980412,roughness:.72}),D=new Zt({color:2121260,roughness:.85}),B=new Zt({color:7291682,roughness:.78}),G=new Zt({color:9056290,roughness:.72}),K=new Zt({color:16765562,emissive:14251782,emissiveIntensity:_?1.45:.45});for(let V=0;V<46;V++){const k=(V+.5)/46;if(k>.032&&k<.058)continue;const U=t.getPointAt(k),z=t.getTangentAt(k).normalize(),Y=new C().crossVectors(z,s).normalize(),et=V%2===0?1:-1,ot=e+6.5+V*11%9,xt=Mv(w,y,.11+V%3*.04);xt.position.copy(U).addScaledVector(Y,et*ot),xt.position.y=.05,xt.rotation.y=V*1.4%(Math.PI*2),xt.scale.setScalar(.88+V%3*.14),i.add(xt);const Lt=new rt(new qa(1.4+V%3*.4,0),D);Lt.position.copy(U).addScaledVector(Y,-et*(e+4.8)),Lt.position.y=.55,Lt.scale.set(1.2,.75,1.2),i.add(Lt)}[.022,.075,.15,.25,.37,.49,.61,.73,.85,.93].forEach((V,k)=>{const U=t.getPointAt(V),z=t.getTangentAt(V).normalize(),Y=new C().crossVectors(z,s).normalize(),et=k%2===0?1:-1,ot=bv(B,G,K);if(ot.position.copy(U).addScaledVector(Y,et*(e+9.2)),ot.position.y=.15,ot.rotation.y=Math.atan2(-Y.x*et,-Y.z*et),i.add(ot),k%2===0||k===1){const xt=new rt(new Kt(2.2,.24,5.2),B);xt.position.copy(U).addScaledVector(Y,et*(e+1.8)),xt.position.y=.42,xt.rotation.y=Math.atan2(Y.x,Y.z)+Math.PI/2,i.add(xt);const Lt=new rt(new Kt(.28,.36,.28),K);Lt.position.copy(U).addScaledVector(Y,et*(e-.5)),Lt.position.y=.72,i.add(Lt)}})}function Tv(i){i&&i.traverse(t=>{t.geometry&&t.geometry.dispose(),(Array.isArray(t.material)?t.material:[t.material]).forEach(n=>{if(n){for(const s of Object.values(n))s&&s.isTexture&&s.dispose();n.dispose()}})})}const Sc={"kolek-lincang":{maxSpeed:33,accel:22,turnRate:2.45,drag:.962},payang:{maxSpeed:31,accel:20,turnRate:2.1,drag:.962},liberty:{maxSpeed:42,accel:28,turnRate:2.35,drag:.966}};function Av(i,t,e,n,s){const r=new Float32Array((t+1)*2*3),o=new Float32Array((t+1)*2*2),a=[],l=new C(0,1,0);for(let d=0;d<=t;d++){const h=d/t,f=i.getPointAt(h%1),u=i.getTangentAt(h%1).normalize(),g=new C().crossVectors(u,l).normalize(),_=f.clone().addScaledVector(g,-e),m=f.clone().addScaledVector(g,e),p=d*2;r[p*3]=_.x,r[p*3+1]=n,r[p*3+2]=_.z,o[p*2]=0,o[p*2+1]=h*s,r[(p+1)*3]=m.x,r[(p+1)*3+1]=n,r[(p+1)*3+2]=m.z,o[(p+1)*2]=1,o[(p+1)*2+1]=h*s,d<t&&a.push(p,p+1,p+2,p+1,p+3,p+2)}const c=new _e;return c.setAttribute("position",new Fe(r,3)),c.setAttribute("uv",new Fe(o,2)),c.setIndex(a),c.computeVertexNormals(),c}function Cv(i,t,e,n){const s=typeof e=="string"?Do(e):e,{onHudUpdate:r,onCountdown:o,onRadio:a,onFinish:l}=n,c=Sc[t.id]||Sc["kolek-lincang"],d=Math.max(i.clientWidth||640,300),h=Math.max(i.clientHeight||440,300);let f;try{f=new _d({antialias:!0,powerPreference:"high-performance"})}catch{return i.innerHTML='<div class="viewer-fallback"><p>WebGL is unavailable for 3D racing in this browser.</p></div>',{setTouchControl(){},triggerBoost(){},restart(){},dispose(){}}}f.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),f.setSize(d,h),f.toneMapping=Pa,f.toneMappingExposure=1.12,i.innerHTML="",i.appendChild(f.domElement);const u=new Ba;u.fog=new Oa(s.sky.fogColor,s.sky.fogDensity);const g=new Ye(62,d/h,.2,420),_=new C(...s.sky.sunDir).normalize(),m=dv({topColor:s.sky.topColor,midColor:s.sky.midColor,horizonColor:s.sky.horizonColor,sunColor:s.sky.sunColor,sunDir:_,cloudTint:s.sky.cloudTint});u.add(m);const p=new dd(s.sky.hemiSky,s.sky.hemiGround,.95);u.add(p);const M=new ps(s.sky.sunColor,s.sky.sunIntensity);M.position.copy(_).multiplyScalar(140),u.add(M);const v=new ps(9358054,.6);v.position.set(-_.x*90,45,-_.z*90),u.add(v);const x=[new C(0,0,0),new C(52,0,-28),new C(112,0,-10),new C(138,0,42),new C(108,0,98),new C(46,0,118),new C(-12,0,92),new C(-52,0,132),new C(-108,0,114),new C(-126,0,56),new C(-84,0,10),new C(-44,0,-8)],R=new hi(x,!0,"catmullrom",.5),b=14.5,A=240,L=new C(0,1,0),w=[];let y=1/0,D=-1/0,B=1/0,G=-1/0;for(let mt=0;mt<A;mt++){const It=mt/A,Xt=R.getPointAt(It),qt=R.getTangentAt(It).normalize();w.push({t:It,pt:Xt,tan:qt}),Xt.x<y&&(y=Xt.x),Xt.x>D&&(D=Xt.x),Xt.z<B&&(B=Xt.z),Xt.z>G&&(G=Xt.z)}const K=Math.max(D-y,G-B)+28,V=(y+D)/2,k=(B+G)/2,U=mt=>({x:.5+(mt.x-V)/K,y:.5+(mt.z-k)/K}),z=[];for(let mt=0;mt<A;mt+=4)z.push(U(w[mt].pt));Ev(u,R,b,s);const Y=Ed({deepColor:s.water.deepColor,shallowColor:s.water.shallowColor,skyColor:s.water.skyColor,sunColor:s.water.sunColor,sunDir:_,foamEdge:!0}),et=new rt(Av(R,220,b+.8,0,26),Y);u.add(et);const ot=6,xt=[],Lt=new Zt({color:3711953,emissive:667202,roughness:.3}),Q=new Zt({color:16436245,emissive:16096779,emissiveIntensity:1.2,roughness:.2}),st=new ui({color:16436245,transparent:!0,opacity:.22,side:ye,depthWrite:!1});for(let mt=0;mt<ot;mt++){const It=(mt+1)/ot%1,Xt=R.getPointAt(It),qt=R.getTangentAt(It).normalize(),Me=new C().crossVectors(qt,L).normalize(),be=[],xe=[];[-1,1].forEach(we=>{const se=Xt.clone().addScaledVector(Me,we*(b-3.2)),Re=new rt(new Le(.42,.56,1.8,10),mt===0?Q:Lt);Re.position.set(se.x,.75,se.z),u.add(Re),be.push(Re);const yn=new rt(new _n(.32,10,8),mt===0?Q:Lt);yn.position.set(se.x,1.9,se.z),u.add(yn),be.push(yn);const sn=new rt(new Le(.28,.45,7.5,8,1,!0),st);sn.position.set(se.x,4.2,se.z),sn.visible=mt===0,u.add(sn),xe.push(sn)}),xt.push({idx:mt,t:It,pt:Xt,buoys:be,beams:xe})}const vt=[],ct=new ui({color:3718648,transparent:!0,opacity:.85,side:ye}),dt=new ui({color:16436245,transparent:!0,opacity:.9,side:ye});for(let mt=0;mt<s.boostPadCount;mt++){const It=(.12+mt/s.boostPadCount*.78)%1,Xt=R.getPointAt(It),qt=R.getTangentAt(It).normalize(),Me=new C().crossVectors(qt,L).normalize(),be=(mt%2===0?-1:1)*3.8,xe=Xt.clone().addScaledVector(Me,be),we=new pe;we.position.set(xe.x,.14,xe.z),we.rotation.y=Math.atan2(qt.x,qt.z);const se=new rt(new Dr(1.15,1.65,20),dt);se.rotation.x=-Math.PI/2,we.add(se);const Re=new rt(new Yn(.85,1.8,3),ct);Re.rotation.x=Math.PI/2,Re.position.y=.08,we.add(Re),u.add(we),vt.push({mesh:we,pos:xe,cooldown:0})}const Dt=[],yt=new Zt({color:6043160,roughness:.82}),at=new Zt({color:16347926,emissive:8138002,roughness:.35}),Ut=s.obstacleCount||12;for(let mt=0;mt<Ut;mt++){const It=(.07+mt/Ut*.87)%1,Xt=R.getPointAt(It),qt=R.getTangentAt(It).normalize(),Me=new C().crossVectors(qt,L).normalize(),be=[-6.8,.4,6.8,-4.6,5],xe=be[mt%be.length],we=mt%2===0,se=we?new rt(new Le(.42,.48,3.2,8),yt):new rt(new _n(.92,12,10),at);we&&(se.rotation.z=Math.PI/2,se.rotation.y=mt*.7%Math.PI);const Re=Xt.clone().addScaledVector(Me,xe);Re.y=we?.14:.35,se.position.copy(Re),u.add(se),Dt.push({mesh:se,pos:Re,radius:we?1.55:1.25,baseY:Re.y,phase:mt*1.1})}const ft=Ta(t),P=t.id==="liberty"?wa(t,{xray:!1,design:ft}):Ea(t,{mode:"rc",xray:!1,design:ft}),Ft=new pe;P.group.rotation.y=Math.PI/2,P.group.scale.setScalar(.55),Ft.add(P.group),u.add(Ft);const W=s.rivals.map((mt,It)=>{const Xt=Cr(mt.boatId)||t,qt=Xt.id==="liberty"?wa(Xt,{xray:!1,design:mt.design}):Ea(Xt,{mode:"rc",xray:!1,design:mt.design}),Me=new pe;return qt.group.rotation.y=Math.PI/2,qt.group.scale.setScalar(.55),Me.add(qt.group),u.add(Me),{spec:mt,built:qt,root:Me,tProgress:0,totalProgress:0,pos:new C,heading:0,phase:It*1.9}}),tt=54,q=[],pt=new Float32Array(tt*3),$=new _e;$.setAttribute("position",new Fe(pt,3));const T=new Jc({color:15136767,size:.92,transparent:!0,opacity:.82}),S=new _u($,T);u.add(S);for(let mt=0;mt<tt;mt++)q.push({pos:new C(0,-10,0),vel:new C,life:0});let F=0;const j=3,I={pos:new C,heading:0,speed:0,roll:0,hitFlash:0,boostEnergy:65,boostTimer:0};let J=1,Et=0,gt=0,bt=!1,Wt=0,ht=0,St=2.6,Gt=4,kt={start:!1,bridge:!1,lead:!1,finalLap:!1};const Tt=new Set,ee={steer:0,throttle:0};function jt(){const mt=R.getPointAt(0),It=R.getTangentAt(0).normalize(),Xt=new C().crossVectors(It,L).normalize();I.pos.copy(mt).addScaledVector(Xt,1.2),I.pos.y=.06,I.heading=Math.atan2(It.x,It.z),I.speed=0,I.roll=0,I.hitFlash=0,I.boostEnergy=65,I.boostTimer=0,J=1,Et=0,gt=0,bt=!1,Wt=0,ht=0,St=2.6,Gt=4,kt={start:!1,bridge:!1,lead:!1,finalLap:!1},W.forEach((qt,Me)=>{qt.tProgress=(.005+Me*.0035)%1,qt.totalProgress=qt.tProgress;const be=R.getPointAt(qt.tProgress),xe=R.getTangentAt(qt.tProgress).normalize(),we=new C().crossVectors(xe,L).normalize();qt.pos.copy(be).addScaledVector(we,qt.spec.lateralOffset),qt.heading=Math.atan2(xe.x,xe.z),qt.root.position.set(qt.pos.x,.06,qt.pos.z),qt.root.rotation.set(0,qt.heading,0)}),de();for(let qt=0;qt<tt;qt++)q[qt].life=0,pt[qt*3+1]=-10;$.attributes.position.needsUpdate=!0,o&&o("3")}function de(){xt.forEach((mt,It)=>{const Xt=It===Et,qt=Xt?Q:Lt;mt.buoys.forEach(Me=>{Me.material=qt}),mt.beams.forEach(Me=>{Me.visible=Xt})})}function O(mt=1.6,It=!1){bt||St>0||!It&&I.boostEnergy<25||(It||(I.boostEnergy=Math.max(0,I.boostEnergy-32)),I.boostTimer=Math.max(I.boostTimer,mt),Ot.playBoost())}jt(),Ot.startRaceAudio(t.id),g.position.set(I.pos.x-Math.sin(I.heading)*14,6.4,I.pos.z-Math.cos(I.heading)*14);function Ct(mt){["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(mt.code)&&mt.preventDefault(),(mt.code==="ShiftLeft"||mt.code==="ShiftRight"||mt.code==="Space")&&!mt.repeat&&O(1.5,!1),Tt.add(mt.code)}function nt(mt){Tt.delete(mt.code)}window.addEventListener("keydown",Ct,{passive:!1}),window.addEventListener("keyup",nt);const lt=new ResizeObserver(mt=>{for(const It of mt){const Xt=Math.max(It.contentRect.width,280),qt=Math.max(It.contentRect.height,260);g.aspect=Xt/qt,g.updateProjectionMatrix(),f.setSize(Xt,qt)}});lt.observe(i);let Pt=0,Rt=performance.now(),Yt=0;function me(){let mt=1;for(let It=0;It<W.length;It++)W[It].totalProgress>ht&&(mt+=1);return mt}function Ce(mt){Pt=requestAnimationFrame(Ce);const It=Math.min((mt-Rt)/1e3,.05);Rt=mt;const Xt=mt*.001;if(Y.uniforms.uTime.value=Xt,m.material.uniforms.uTime.value=Xt,St>0){St=Math.max(0,St-It);const N=St>1.75?3:St>.9?2:St>.08?1:0;N<Gt&&(Gt=N,N>0?(Ot.playCountdownBeep(!1),o&&o(String(N))):(Ot.playCountdownBeep(!0),o&&o("GO!"),!kt.start&&a&&(kt.start=!0,a(s.radioLines.start)),window.setTimeout(()=>{o&&o("")},650)))}else bt||(gt+=It*1e3);const qt=St<=0&&!bt;let Me=0;(Tt.has("KeyW")||Tt.has("ArrowUp"))&&(Me+=1),(Tt.has("KeyS")||Tt.has("ArrowDown"))&&(Me-=.7);let be=0;(Tt.has("KeyA")||Tt.has("ArrowLeft"))&&(be+=1),(Tt.has("KeyD")||Tt.has("ArrowRight"))&&(be-=1);const xe=qt?Math.max(-.7,Math.min(1,Me+ee.throttle)):0,we=qt?Math.max(-1,Math.min(1,be+ee.steer)):0;I.boostTimer>0?I.boostTimer=Math.max(0,I.boostTimer-It):qt&&(I.boostEnergy=Math.min(100,I.boostEnergy+It*4.5));const se=I.boostTimer>0,Re=se?c.maxSpeed*1.32:c.maxSpeed,yn=se?c.accel*1.45:c.accel;if(xe>0||se){const N=se?Math.max(.85,xe):xe;I.speed+=yn*N*It}else xe<0&&(I.speed+=yn*.75*xe*It);I.speed*=Math.pow(c.drag,It*60),I.speed=Math.max(-8,Math.min(Re,I.speed));const sn=.48+.52*Math.min(1,Math.abs(I.speed)/14),Ps=I.speed>=-.5?1:-1;I.heading+=we*c.turnRate*sn*Ps*It;const fn=Math.sin(I.heading),Sn=Math.cos(I.heading);I.pos.x+=fn*I.speed*It,I.pos.z+=Sn*I.speed*It;let Ls=1/0,Ds=Wt;for(let N=-18;N<=18;N++){const it=(Wt+N+A)%A,ut=I.pos.x-w[it].pt.x,Mt=I.pos.z-w[it].pt.z,wt=ut*ut+Mt*Mt;wt<Ls&&(Ls=wt,Ds=it)}Wt=Ds;const Kn=w[Wt],xi=new C(I.pos.x-Kn.pt.x,0,I.pos.z-Kn.pt.z),Is=xi.length(),E=b-1.75;Is>E&&(xi.multiplyScalar(E/Is),I.pos.x=Kn.pt.x+xi.x,I.pos.z=Kn.pt.z+xi.z,I.speed*=.88);const H=Et/ot;ht=J-1+Math.max(H,Kn.t);for(let N=0;N<vt.length;N++){const it=vt[N];it.mesh.children[1].position.z=Math.sin(Xt*5+N)*.25,it.cooldown>0&&(it.cooldown-=It),qt&&it.cooldown<=0&&Math.hypot(I.pos.x-it.pos.x,I.pos.z-it.pos.z)<2.6&&(it.cooldown=3,I.boostEnergy=Math.min(100,I.boostEnergy+35),O(1.65,!0))}for(let N=0;N<Dt.length;N++){const it=Dt[N];it.mesh.position.y=it.baseY+Math.sin(Xt*3+it.phase)*.14;const ut=I.pos.x-it.pos.x,Mt=I.pos.z-it.pos.z,wt=Math.hypot(ut,Mt),zt=it.radius+.95;if(wt<zt&&wt>.001){const Bt=zt-wt+.2;I.pos.x+=ut/wt*Bt,I.pos.z+=Mt/wt*Bt,I.hitFlash<=.05&&Ot.playSplashHit(),I.speed*=.45,I.hitFlash=.45}}if(I.hitFlash>0&&(I.hitFlash=Math.max(0,I.hitFlash-It)),qt)for(let it=0;it<W.length;it++){const ut=W[it],Mt=1+Math.sin(Xt*.7+ut.phase)*.05,wt=.043*ut.spec.pace*Mt*It;ut.tProgress=(ut.tProgress+wt)%1,ut.totalProgress+=wt;const zt=R.getPointAt(ut.tProgress),Bt=R.getTangentAt(ut.tProgress).normalize(),Ht=new C().crossVectors(Bt,L).normalize(),ie=Math.sin(Xt*.9+ut.phase)*1.4;ut.pos.copy(zt).addScaledVector(Ht,ut.spec.lateralOffset+ie),ut.heading=Math.atan2(Bt.x,Bt.z),ut.root.position.set(ut.pos.x,.06+Math.sin(Xt*5+ut.phase)*.04,ut.pos.z),ut.root.rotation.set(0,ut.heading,0),ut.built.group.rotation.z=-.07,ut.built.animate&&ut.built.animate(It*1.5)}if(qt){const N=xt[Et];if(Math.hypot(I.pos.x-N.pt.x,I.pos.z-N.pt.z)<b-1.2){if(Et+=1,I.boostEnergy=Math.min(100,I.boostEnergy+20),Et===2&&!kt.bridge&&a&&(kt.bridge=!0,a(s.radioLines.drawbridge)),Et>=ot)if(Et=0,J>=j){bt=!0;const Mt=me();Ot.stopRaceAudio(),Ot.playVictory(Mt),l&&l({timeMs:gt,rank:Mt,totalRacers:W.length+1})}else J+=1,Ot.playLapComplete(),J===j&&!kt.finalLap&&a&&(kt.finalLap=!0,a(s.radioLines.finalLap));else Ot.playCheckpoint();de()}me()===1&&!kt.lead&&gt>3e3&&a&&(kt.lead=!0,a(s.radioLines.lead))}const X=-we*.28*Math.min(1,Math.abs(I.speed)/16);I.roll+=(X-I.roll)*Math.min(1,It*8);const Z=I.speed/c.maxSpeed*.12+(se?.05:0);if(Ft.position.set(I.pos.x,.06+Math.sin(Xt*6)*.04,I.pos.z),Ft.rotation.set(0,I.heading,0),P.group.rotation.x=I.roll,P.group.rotation.z=-Z,P.animate&&P.animate(It*Math.max(.25,Math.abs(I.speed)/12)),Ot.updateRaceAudio({speedRatio:Math.abs(I.speed)/c.maxSpeed,throttle:Math.abs(xe),steerAbs:Math.abs(we),boosting:se}),Math.abs(I.speed)>2.2){const N=Sn,it=-fn,ut=se?3:2;for(let Mt=0;Mt<ut;Mt++){const wt=q[F];F=(F+1)%tt;const zt=Mt===2?0:Mt===0?-1:1,Bt=zt*(.45+Math.random()*.25);wt.pos.set(I.pos.x-fn*2.35+N*Bt,se&&Mt===2?.28:.14,I.pos.z-Sn*2.35+it*Bt),wt.vel.set(N*zt*(1.2+Math.random()*.6)-fn*.5,se?1.15+Math.random()*.9:.45+Math.random()*.45,it*zt*(1.2+Math.random()*.6)-Sn*.5),wt.life=1}}for(let N=0;N<tt;N++){const it=q[N];it.life>0?(it.life-=It*1.7,it.pos.addScaledVector(it.vel,It),it.vel.y-=It*1.9,pt[N*3]=it.pos.x,pt[N*3+1]=Math.max(.03,it.pos.y),pt[N*3+2]=it.pos.z):pt[N*3+1]=-10}if($.attributes.position.needsUpdate=!0,St>0){const N=I.heading+Math.sin(St*1.1)*.45,it=new C(I.pos.x-Math.sin(N)*12.2,5.2+St*.35,I.pos.z-Math.cos(N)*12.2);g.position.lerp(it,Math.min(1,It*4.5)),g.lookAt(I.pos.x+fn*4,1,I.pos.z+Sn*4)}else{const N=new C(I.pos.x-fn*(se?11.4:10.2),4.6,I.pos.z-Sn*(se?11.4:10.2));g.position.lerp(N,Math.min(1,It*6.8)),g.lookAt(I.pos.x+fn*6,.85,I.pos.z+Sn*6)}if(g.fov=60+Math.max(0,I.speed/c.maxSpeed)*10+(se?5:0),g.updateProjectionMatrix(),f.render(u,g),Yt+=It,Yt>=.065&&r){Yt=0;const N=xt[Et].pt,ut=Math.atan2(N.x-I.pos.x,N.z-I.pos.z)-I.heading;r({speedKmh:Math.round(Math.abs(I.speed)*1.45),lap:J,totalLaps:j,cpIndex:Et+1,totalCps:ot,elapsedMs:gt,rank:me(),totalRacers:W.length+1,boostEnergy:Math.round(I.boostEnergy),isBoosting:se,arrowDeg:Math.round(-ut*180/Math.PI),hitFlash:I.hitFlash>0,minimap:{track:z,player:U(I.pos),heading:I.heading,cp:U(N),rivals:W.map(Mt=>U(Mt.pos))}})}}return Pt=requestAnimationFrame(Ce),{setTouchControl(mt){typeof mt.steer=="number"&&(ee.steer=mt.steer),typeof mt.throttle=="number"&&(ee.throttle=mt.throttle)},triggerBoost(){O(1.5,!1)},restart(){jt()},dispose(){cancelAnimationFrame(Pt),lt.disconnect(),Ot.stopRaceAudio(),window.removeEventListener("keydown",Ct),window.removeEventListener("keyup",nt),Tv(u),f.dispose()}}}const Rv={"kolek-lincang":{speedBar:76,handlingBar:95,note:"Sharpest slalom turn radius"},payang:{speedBar:72,handlingBar:84,note:"Balanced deep-water handling"},liberty:{speedBar:98,handlingBar:88,note:"Highest F1 tunnel top speed"}};function si(i){if(typeof i!="number"||i<=0)return"--:--.--";const t=i/1e3,e=Math.floor(t/60),n=Math.floor(t%60),s=Math.floor(i%1e3/10);return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}.${String(s).padStart(2,"0")}`}function dr(i){return i===1?"1st":i===2?"2nd":i===3?"3rd":`${i}th`}function Pv(i,t){if(!i||!t)return;const e=i.getContext("2d"),n=i.width,s=i.height;e.clearRect(0,0,n,s),e.strokeStyle="rgba(56, 163, 209, 0.55)",e.lineWidth=6,e.lineJoin="round",e.beginPath(),t.track.forEach((r,o)=>{const a=r.x*n,l=r.y*s;o===0?e.moveTo(a,l):e.lineTo(a,l)}),e.closePath(),e.stroke(),e.fillStyle="#facc15",e.beginPath(),e.arc(t.cp.x*n,t.cp.y*s,4.5,0,Math.PI*2),e.fill(),t.rivals.forEach(r=>{e.fillStyle="#fb7185",e.beginPath(),e.arc(r.x*n,r.y*s,3.6,0,Math.PI*2),e.fill()}),e.fillStyle="#34c789",e.beginPath(),e.arc(t.player.x*n,t.player.y*s,4.8,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=1.5,e.stroke()}function Lv(i){const t=document.createElement("div");t.className="play-page container";let e=Do(qd()),n=Cr($d())||Ln[0],s=null,r=null;function o(){var d;return r!==null?r:((d=window.matchMedia)==null?void 0:d.call(window,"(pointer: coarse)").matches)||window.innerWidth<=900}function a(){s&&(s.dispose(),s=null)}function l(){var d;a(),t.innerHTML=`
      <div class="play-header">
        <div>
          <span class="hero-kicker">3-Chapter Story Campaign · Sungai Terengganu Cup</span>
          <h1>Sungai Terengganu Race</h1>
          <p class="play-sub">Pick a Story Chapter and choose your customised boat. Dodge logs, hit boost wakes, and beat the Muara rivals.</p>
        </div>
        <button type="button" class="btn btn-ghost" id="playBackHomeBtn">&larr; Back to Workshop</button>
      </div>

      <!-- STEP 1: STORY CHAPTERS -->
      <div class="play-section-label">1. Select Story Chapter</div>
      <div class="chapter-grid">
        ${vs.map(h=>{const f=e.id===h.id,u=Ca(h.id),g=u?`<span class="badge ${u.rank===1?"badge-unlocked":"badge-locked"}">${dr(u.rank)} · ${si(u.bestMs)}</span>`:`<span class="badge badge-dark">${h.timeOfDay}</span>`;return`
            <article class="chapter-card ${f?"selected":""}" data-pick-chapter="${h.id}" id="chapter-${h.id}">
              <div class="chapter-card-top">
                <span class="step-num-tag">Chapter ${h.chapterNum}</span>
                ${g}
              </div>
              <h3>${h.title}</h3>
              <p class="chapter-story">${h.storyIntro}</p>
              <div class="chapter-meta">
                <span class="mono">${h.rivals.length} AI ${h.rivals.length===1?"Rival":"Rivals"} &middot; 3 Laps</span>
                <span class="mono">${h.timeOfDay}</span>
              </div>
            </article>
          `}).join("")}
      </div>

      <!-- STEP 2: BOAT PICKER -->
      <div class="play-section-label" style="margin-top:20px;">2. Choose Your Boat (Uses Saved Custom Livery)</div>
      <div class="play-select-grid">
        ${Ln.map(h=>{const f=Rv[h.id],u=Po(h.id),g=n.id===h.id,_=e.recommendedBoatId===h.id,m=Ec(h.id);return`
            <article class="play-boat-card ${g?"selected":""}" data-pick-boat="${h.id}" id="pick-${h.id}">
              <div class="play-boat-media">
                <img src="${h.photo}" alt="${h.fullName}" />
                <div class="boat-media-scrim"></div>
                <span class="badge badge-dark play-best-badge mono">Best: ${si(u)}</span>
                ${_?'<span class="badge badge-unlocked play-rec-badge">Chapter Pick</span>':""}
              </div>
              <div class="play-boat-body">
                <div class="play-boat-title-row">
                  <h3>${h.name}</h3>
                  <span class="badge ${m?"badge-mode":"badge-dark"}">${m?"Custom Livery":h.collection}</span>
                </div>
                <p class="play-boat-note">${f.note}</p>
                <div class="play-stat-bars">
                  <div class="stat-bar-row">
                    <span>Speed</span>
                    <div class="progress-track"><div class="progress-fill" style="width:${f.speedBar}%"></div></div>
                  </div>
                  <div class="stat-bar-row">
                    <span>Handling</span>
                    <div class="progress-track"><div class="progress-fill" style="width:${f.handlingBar}%;background:var(--marine);"></div></div>
                  </div>
                </div>
                <button type="button" class="btn ${g?"btn-primary":"btn-ghost"} cust-big-btn" data-launch-boat="${h.id}" id="launch-${h.id}">
                  Race ${h.name} &rarr;
                </button>
              </div>
            </article>
          `}).join("")}
      </div>
    `,(d=t.querySelector("#playBackHomeBtn"))==null||d.addEventListener("click",()=>{Ot.playClick(),i&&i()}),t.querySelectorAll("[data-pick-chapter]").forEach(h=>{h.addEventListener("click",()=>{Ot.playClick();const f=Do(h.getAttribute("data-pick-chapter"));e=f,Lo(f.id),l()})}),t.querySelectorAll("[data-pick-boat]").forEach(h=>{h.addEventListener("click",f=>{Ot.unlock();const u=h.getAttribute("data-pick-boat"),g=Ln.find(_=>_.id===u);g&&(n=g,Aa(g.id),f.target.closest("[data-launch-boat]")?(Ot.playClick(),c(g,e)):(Ot.playClick(),l()))})})}function c(d,h){var Q,st,vt,ct,dt,Dt,yt;a(),Ot.unlock();const f=Po(d.id),u=o();t.innerHTML=`
      <div class="race-topbar">
        <div class="race-title-meta">
          <button type="button" class="btn btn-sm btn-ghost" id="raceSwitchBoatBtn">&larr; Chapters &amp; Boats</button>
          <strong>Ch ${h.chapterNum}: ${h.title}</strong>
          <span class="badge badge-mode">${d.name}</span>
        </div>
        <div class="race-actions-top">
          <button type="button" class="btn btn-sm btn-ghost" id="raceSoundBtn">${Ot.isMuted()?"Sound Off":"Sound On"}</button>
          <button type="button" class="btn btn-sm btn-ghost" id="raceTouchToggleBtn">${u?"Hide Pad":"Touch Pad"}</button>
          <button type="button" class="btn btn-sm btn-ghost" id="raceRestartBtn">Restart</button>
        </div>
      </div>

      <div class="race-stage" id="raceStage">
        <div class="race-canvas-host" id="raceCanvasHost"></div>

        <!-- Top Telemetry HUD -->
        <div class="race-hud-bar">
          <div class="race-hud-pill race-pos-pill">
            <span>POS</span>
            <strong id="hudRank">1st/${h.rivals.length+1}</strong>
          </div>
          <div class="race-hud-pill">
            <span>SPEED</span>
            <strong id="hudSpeed">0 km/h</strong>
          </div>
          <div class="race-hud-pill">
            <span>LAP</span>
            <strong id="hudLap">1 / 3</strong>
          </div>
          <div class="race-hud-pill">
            <span>TIME</span>
            <strong id="hudTime">00:00.00</strong>
          </div>
          <div class="race-hud-pill">
            <span>BEST</span>
            <strong id="hudBest">${si(f)}</strong>
          </div>
          <div class="race-hud-pill race-boost-pill">
            <span>BOOST</span>
            <div class="boost-track"><div class="boost-fill" id="hudBoostFill" style="width:65%"></div></div>
          </div>
          <div class="race-arrow-pill" title="Next gate direction">
            <span id="hudArrow" class="race-arrow-icon">&uarr;</span>
          </div>
        </div>

        <!-- Compact 2D Minimap -->
        <canvas id="raceMinimap" class="race-minimap" width="112" height="112" aria-label="Course minimap"></canvas>

        <!-- Tukang Wan Radio Callout Banner -->
        <div class="race-radio-banner" id="raceRadioBanner" hidden></div>

        <!-- Center 3-2-1-GO! Countdown -->
        <div class="race-countdown-pop" id="raceCountdown" hidden>3</div>

        <div class="race-hit-flash" id="raceHitFlash"></div>

        <!-- Desktop Hint -->
        <div class="race-kb-hint">WASD / Arrows to drive &middot; Shift / Space for Nitro Boost</div>

        <!-- Touch Controls Layer (visible on phone or toggled via Touch Pad button) -->
        <div class="touch-controls-layer ${u?"":"hidden-desktop"}" id="touchControlsLayer" aria-label="Touch steering and throttle">
          <div class="touch-joystick-zone" id="touchJoystickZone">
            <div class="touch-joystick-knob" id="touchJoystickKnob"></div>
            <span class="touch-pad-label">STEER</span>
          </div>

          <div class="touch-pedals-col">
            <div style="display:flex;gap:8px;align-items:center;">
              <button type="button" class="touch-brake-btn" id="touchBrakeBtn">BRAKE</button>
              <button type="button" class="touch-boost-btn" id="touchBoostBtn">BOOST</button>
            </div>
            <button type="button" class="touch-throttle-btn" id="touchThrottleBtn">GO</button>
          </div>
        </div>

        <!-- Finish Trophy Overlay -->
        <div class="race-finish-overlay" id="raceFinishOverlay" hidden>
          <div class="race-finish-card">
            <img src="${d.photo}" alt="${d.fullName}" class="race-finish-img" />
            <span class="badge badge-unlocked" id="finishRecordBadge">PODIUM FINISH</span>
            <h2 id="finishHeading">Finished!</h2>
            <p class="finish-story-quote" id="finishEpilogue"></p>
            <div class="finish-times-grid">
              <div>
                <div class="spec-tile-k">Your Time</div>
                <div class="estimate-big" id="finishTimeVal">00:00.00</div>
              </div>
              <div>
                <div class="spec-tile-k">Best Time</div>
                <div class="estimate-big" style="color:var(--brass);" id="finishBestVal">00:00.00</div>
              </div>
            </div>
            <div class="finish-actions">
              <button type="button" class="btn btn-primary cust-big-btn" id="finishNextChapterBtn" hidden>
                Next Chapter &rarr;
              </button>
              <button type="button" class="btn btn-marine cust-big-btn" id="finishBuildBtn">
                Build this boat in the Workshop &rarr;
              </button>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                <button type="button" class="btn btn-ghost cust-big-btn" id="finishAgainBtn">Race Again</button>
                <button type="button" class="btn btn-ghost cust-big-btn" id="finishSwitchBtn">Chapters</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;const g=t.querySelector("#raceCanvasHost"),_=t.querySelector("#hudRank"),m=t.querySelector("#hudSpeed"),p=t.querySelector("#hudLap"),M=t.querySelector("#hudTime"),v=t.querySelector("#hudBest"),x=t.querySelector("#hudBoostFill"),R=t.querySelector("#hudArrow"),b=t.querySelector("#raceMinimap"),A=t.querySelector("#raceRadioBanner"),L=t.querySelector("#raceCountdown"),w=t.querySelector("#raceHitFlash"),y=t.querySelector("#raceFinishOverlay");let D=0;s=Cv(g,d,h,{onCountdown(at){L&&(at?(L.textContent=at,L.hidden=!1):L.hidden=!0)},onRadio(at){!A||!at||(A.textContent=at,A.hidden=!1,window.clearTimeout(D),D=window.setTimeout(()=>{A.hidden=!0},4200))},onHudUpdate(at){_&&(_.textContent=`${dr(at.rank)}/${at.totalRacers}`),m&&(m.textContent=`${at.speedKmh} km/h`),p&&(p.textContent=`${at.lap} / ${at.totalLaps}`),M&&(M.textContent=si(at.elapsedMs)),R&&(R.style.transform=`rotate(${at.arrowDeg}deg)`),x&&(x.style.width=`${at.boostEnergy}%`,x.classList.toggle("boosting",at.isBoosting)),w&&w.classList.toggle("active",at.hitFlash),Pv(b,at.minimap)},onFinish({timeMs:at,rank:Ut,totalRacers:ft}){const P=Wd(d.id,at);Xd(h.id,Ut,at);const Ft=t.querySelector("#finishTimeVal"),W=t.querySelector("#finishBestVal"),tt=t.querySelector("#finishRecordBadge"),q=t.querySelector("#finishHeading"),pt=t.querySelector("#finishEpilogue"),$=t.querySelector("#finishNextChapterBtn");Ft&&(Ft.textContent=si(at)),W&&(W.textContent=si(P.bestMs)),v&&(v.textContent=si(P.bestMs)),tt&&(tt.textContent=Ut===1?"1ST PLACE GOLD TROPHY!":`${dr(Ut)} OF ${ft} · ${P.isNewRecord?"NEW BEST!":"FINISHED"}`),q&&(q.textContent=Ut===1?`${d.name} Wins ${h.title}!`:`${d.name} Finished ${dr(Ut)}!`),pt&&(pt.textContent=Ut===1?h.epilogueWin:h.epiloguePlace);const T=vs.find(S=>S.chapterNum===h.chapterNum+1);$&&(T?($.hidden=!1,$.textContent=`Next: Chapter ${T.chapterNum} (${T.timeOfDay}) →`,$.onclick=()=>{Ot.playClick(),e=T,Lo(T.id),c(d,T)}):$.hidden=!0),y&&(y.hidden=!1)}}),(Q=t.querySelector("#raceSoundBtn"))==null||Q.addEventListener("click",at=>{const Ut=Ot.toggleMuted();at.currentTarget.textContent=Ut?"Sound Off":"Sound On"}),(st=t.querySelector("#raceTouchToggleBtn"))==null||st.addEventListener("click",at=>{var ft;const Ut=!o();r=Ut,(ft=t.querySelector("#touchControlsLayer"))==null||ft.classList.toggle("hidden-desktop",!Ut),at.currentTarget.textContent=Ut?"Hide Pad":"Touch Pad"});const B=t.querySelector("#touchJoystickZone"),G=t.querySelector("#touchJoystickKnob");let K=null;function V(at,Ut){if(!B||!G||!s)return;const ft=B.getBoundingClientRect(),P=ft.left+ft.width/2,Ft=ft.top+ft.height/2,W=ft.width*.36;let tt=at-P,q=Ut-Ft;const pt=Math.hypot(tt,q);pt>W&&(tt=tt/pt*W,q=q/pt*W),G.style.transform=`translate(${tt}px, ${q}px)`,s.setTouchControl({steer:Math.max(-1,Math.min(1,-(tt/W)))})}function k(){K=null,G&&(G.style.transform="translate(0px, 0px)"),s&&s.setTouchControl({steer:0})}B==null||B.addEventListener("pointerdown",at=>{at.preventDefault(),Ot.unlock(),K=at.pointerId,B.setPointerCapture(at.pointerId),V(at.clientX,at.clientY)}),B==null||B.addEventListener("pointermove",at=>{at.pointerId===K&&(at.preventDefault(),V(at.clientX,at.clientY))}),B==null||B.addEventListener("pointerup",at=>{at.pointerId===K&&k()}),B==null||B.addEventListener("pointercancel",at=>{at.pointerId===K&&k()});const U=t.querySelector("#touchThrottleBtn"),z=t.querySelector("#touchBrakeBtn"),Y=t.querySelector("#touchBoostBtn");let et=null,ot=null;U==null||U.addEventListener("pointerdown",at=>{at.preventDefault(),Ot.unlock(),et=at.pointerId,U.setPointerCapture(at.pointerId),U.classList.add("pressed"),s==null||s.setTouchControl({throttle:1})});const xt=at=>{at.pointerId===et&&(et=null,U.classList.remove("pressed"),s==null||s.setTouchControl({throttle:0}))};U==null||U.addEventListener("pointerup",xt),U==null||U.addEventListener("pointercancel",xt),z==null||z.addEventListener("pointerdown",at=>{at.preventDefault(),ot=at.pointerId,z.setPointerCapture(at.pointerId),z.classList.add("pressed"),s==null||s.setTouchControl({throttle:-.7})});const Lt=at=>{at.pointerId===ot&&(ot=null,z.classList.remove("pressed"),s==null||s.setTouchControl({throttle:0}))};z==null||z.addEventListener("pointerup",Lt),z==null||z.addEventListener("pointercancel",Lt),Y==null||Y.addEventListener("pointerdown",at=>{at.preventDefault(),Ot.unlock(),s==null||s.triggerBoost()}),(vt=t.querySelector("#raceSwitchBoatBtn"))==null||vt.addEventListener("click",()=>{Ot.playClick(),l()}),(ct=t.querySelector("#raceRestartBtn"))==null||ct.addEventListener("click",()=>{Ot.playClick(),y&&(y.hidden=!0),s==null||s.restart()}),(dt=t.querySelector("#finishAgainBtn"))==null||dt.addEventListener("click",()=>{Ot.playClick(),y&&(y.hidden=!0),s==null||s.restart()}),(Dt=t.querySelector("#finishSwitchBtn"))==null||Dt.addEventListener("click",()=>{Ot.playClick(),l()}),(yt=t.querySelector("#finishBuildBtn"))==null||yt.addEventListener("click",()=>{Ot.playClick(),window.location.hash=`#/boat/${d.id}`})}return l(),{element:t,destroy(){a()}}}const Vn=document.getElementById("app"),Dv={collection:"all",search:""};let cs=null;function Iv(){const i=window.location.hash||"#/";if(i==="#/play")return{view:"play"};if(i.startsWith("#/boat/")){const t=i.replace("#/boat/","").trim(),[e,n]=t.split("/"),s=Cr(e);if(s){const r=["guide","customise","parts","templates","downloads"].includes(n)?n:"guide";return{view:"detail",boat:s,initialTab:r}}}return i==="#/shop"?{view:"home",scrollTarget:"shop"}:i==="#/tracker"?{view:"home",scrollTarget:"tracker"}:{view:"home",scrollTarget:null}}function Nv(i){const t=Vn.querySelector("header.navbar"),e=Tc(i);t?t.replaceWith(e):Vn.prepend(e)}function Ja(){cs&&(cs(),cs=null);const i=Iv();Vn.innerHTML="";const t=i.view==="play"?"play":i.view==="detail"?"home":i.scrollTarget==="shop"?"shop":i.scrollTarget==="tracker"?"tracker":"home";Vn.appendChild(Tc(t));const e=document.createElement("main");if(i.view==="play"){const s=Lv(()=>{window.location.hash="#/"});e.appendChild(s.element),cs=s.destroy,Vn.appendChild(e),window.scrollTo({top:0,behavior:"auto"})}else if(i.view==="detail"){const s=Sv(i.boat,()=>{window.location.hash="#/"},()=>{Nv("home")},i.initialTab);e.appendChild(s.element),cs=s.destroy,Vn.appendChild(e),window.scrollTo({top:0,behavior:"auto"})}else e.appendChild(Zd(Dv,Ja)),Vn.appendChild(e),i.scrollTarget&&requestAnimationFrame(()=>{var s;(s=document.getElementById(i.scrollTarget))==null||s.scrollIntoView({behavior:"smooth"})});const n=document.createElement("footer");n.className="workshop-footer",n.innerHTML=`
    <div class="container workshop-footer-inner">
      <span>SYRZY RC Boat Workshop &middot; 3-Boat Interactive Prototype (80cm &middot; 4mm Plywood)</span>
      <span class="mono">Terengganu Warisan &middot; F1 Amerika &middot; Workshop 23</span>
    </div>
  `,Vn.appendChild(n)}window.addEventListener("hashchange",Ja);Ja();
