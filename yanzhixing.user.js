// ==UserScript==
// @name         燕知行 · 学习概览
// @namespace    yzx.local.overview
// @version      0.17.5
// @license      MIT
// @description  在北大教学网首页汇总课程作业、资料和录播，可随时切回原版。
// @match        https://course.pku.edu.cn/*
// @run-at       document-start
// @noframes
// @grant        none
// ==/UserScript==
(()=>{
'use strict';
if(top!==self||location.origin!=='https://course.pku.edu.cn')return;
const pref='yzx.home.mode.v1';
let mount,openHome,leaveHome,linkButton,started=false;
function remember(v){try{localStorage.setItem(pref,v)}catch{}}
function eligible(){return document.body&&location.pathname.startsWith('/webapps/')&& !document.querySelector('input[type=password]')}
function homeList(){if(!eligible()||!location.pathname.startsWith('/webapps/portal/')||!['','_1_1'].includes(new URLSearchParams(location.search).get('tab_tab_group_id')||''))return null;
 return document.querySelector('ul[class~="courseListing" i] > li > a[href]')?.closest('ul')}
function enter(){if(!eligible())return;
 try{if(!mount){if(document.getElementById('yan05'))return;startYan()}
 if(!mount.isConnected)document.documentElement.append(mount);
 if(!mount.shadowRoot.querySelector('dialog').open)openHome();
 }catch(e){fallback(e)}}
function fallback(e){console.error('燕知行启动失败',e);mount?.shadowRoot?.querySelector('dialog')?.close();mount?.remove();mount=null}
function init(){const list=homeList();if(!list)return;
 if(!linkButton){linkButton=document.createElement('button');linkButton.type='button';linkButton.textContent='回到燕知行';linkButton.title='Alt + Shift + Y';linkButton.style.cssText='all:initial!important;position:fixed!important;top:12px!important;left:12px!important;z-index:2147483647!important;padding:8px 14px!important;font:600 14px/20px system-ui!important;border-radius:20px!important;color:white!important;background:#8c1d2c!important;box-shadow:0 3px 12px #52112340!important;cursor:pointer!important';linkButton.onclick=enter}
 if(!linkButton.isConnected)document.body.append(linkButton);linkButton.style.setProperty('display',mount?.shadowRoot?.querySelector('dialog')?.open?'none':'block','important');
 if(started)return;started=true;try{if(localStorage.getItem(pref)==='native')return}catch{}enter()}
window.addEventListener('keydown',e=>{if(!e.altKey||!e.shiftKey||e.code!=='KeyY'||e.repeat||!eligible())return;e.preventDefault();if(mount?.shadowRoot.querySelector('dialog')?.open)leaveHome();else enter()});
function boot(){if(!location.pathname.startsWith('/webapps/portal/'))return;init();new MutationObserver(()=>{if(!started||!linkButton?.isConnected)init()}).observe(document.body,{childList:true,subtree:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
function startYan(){
const host=mount=document.createElement('div');host.id='yan05';host.style.cssText='all:initial!important;display:block!important;position:fixed!important;right:0!important;bottom:0!important;width:0!important;height:0!important;overflow:visible!important;visibility:visible!important;z-index:2147483647!important';document.documentElement.appendChild(host);const root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>:host{all:initial}*{box-sizing:border-box}button,input,a{font:inherit;color:inherit}button,a{cursor:pointer;border:0;text-decoration:none;background:none}button{border-radius:20px;padding:8px 13px}button:hover,a:hover{background:#fbf2f4;color:#8c1d2c}.wine,button.active{background:#8c1d2c;color:white}dialog{border:0;margin:0;padding:0;width:100%;height:100%;max-width:none;max-height:none;background:#f5f0f1;color:#30292c;font:15px/1.55 system-ui;overscroll-behavior:contain}header{background:white;border-bottom:1px solid #e4dadc;position:sticky;top:0;z-index:1}nav,main{max-width:1080px;margin:auto;padding:0 20px}nav,.line{display:flex;align-items:center;gap:8px;flex-wrap:wrap}nav{min-height:72px}strong{display:flex;align-items:center;gap:10px;margin-right:auto;color:#8c1d2c;font-size:25px}svg{width:46px}h1{font-size:26px;margin:26px 0 2px}h2{font-size:18px;margin:20px 0 10px}.muted,small{color:#776a70;font-size:13px;display:block}.two,.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}.cards{grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:12px;padding-bottom:30px}.box{border:1px solid #e4dadc;border-radius:14px;background:white;overflow:hidden}.box a,.empty{display:block;padding:15px 18px;overflow-wrap:anywhere}.box a{font-weight:600}.box a+a{border-top:1px solid #efe8e9}small{font-weight:400;margin-top:4px}.box button{color:#8c1d2c;margin:0 8px 8px;font-size:13px;background:#fbf2f4}.box button:disabled{opacity:.6}input{min-width:0;max-width:100%;padding:8px 13px;background:white;border:1px solid #e4dadc;border-radius:10px}.line{margin:18px 0 12px}.line b{margin-right:auto}#msg{color:#8c1d2c;margin-top:8px} @media(max-width:720px){.two{grid-template-columns:1fr;gap:0}nav,main{padding:0 14px}nav{min-height:58px}strong{font-size:20px}svg{width:32px}button{padding:6px 9px}}.box .state{padding:0 18px 12px}.box a{font-size:16px}.cards .box{display:flex;flex-direction:column}.cards a{flex:1}.cards button{align-self:flex-start}.muted{line-height:1.7}.tabs{display:flex;gap:4px;flex-wrap:wrap}.tabs button.active{background:#8c1d2c;color:white}#refresh{font-size:13px;color:#776a70}.hd{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin:22px 0 10px}.hd h2{margin:0}.more{font-size:13px;color:#8c1d2c;padding:2px 8px;border-radius:8px;white-space:nowrap}.box a.row{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:12px}.row .t,.row small{grid-column:1}.row .due{grid-column:2;grid-row:1/3;align-self:center;font-size:12px;font-weight:500;padding:2px 9px;border-radius:10px;white-space:nowrap}.due.warn{background:#fdeee3;color:#b4540f}.due.gray{background:#f3eeef;color:#776a70}.grp summary{cursor:pointer;font-weight:600;margin:18px 0 10px}.grp .n{color:#776a70;font-weight:400;font-size:13px}.card .state{padding:0 18px 12px}@media(max-width:720px){.tabs{position:fixed;left:0;right:0;bottom:0;z-index:2;flex-wrap:nowrap;justify-content:space-around;background:white;border-top:1px solid #e4dadc;padding:6px 4px calc(6px + env(safe-area-inset-bottom))}.tabs button{border-radius:10px;font-size:13px;padding:6px 8px}main{padding-bottom:84px}}select{font:inherit;padding:8px 10px;background:white;border:1px solid #e4dadc;border-radius:10px;max-width:100%}.cwrap{display:grid;grid-template-columns:190px minmax(0,1fr);gap:28px;align-items:start;padding-bottom:30px}.side{position:sticky;top:96px;margin-top:26px;display:flex;flex-direction:column;gap:2px;background:white;border:1px solid #e4dadc;border-radius:14px;padding:14px 10px}.side b{padding:4px 10px 10px;font-size:15px;color:#30292c}.side button,.side a{text-align:left;border-radius:10px;padding:8px 10px;font-size:14px}.side button.on{background:#fbf2f4;color:#8c1d2c;font-weight:600}.side a{color:#776a70;font-size:13px}@media(max-width:720px){.cwrap{grid-template-columns:1fr;gap:0}.side{position:static;flex-direction:row;overflow-x:auto;flex-wrap:nowrap;margin-top:14px;padding:6px;border-radius:12px}.side b{display:none}.side button,.side a{white-space:nowrap;flex:none}}dialog{overflow-y:auto;scrollbar-gutter:stable}.tabs button{font-size:16px;font-weight:600;padding:8px 14px;border-radius:8px;color:#5b5f68}.tabs button.active{background:#8c1d2c;color:white}.pill{font-size:13px!important;padding:5px 12px!important;border:1px solid #e4dadc!important;border-radius:999px!important;color:#776a70}.ph{border-left:4px solid #8c1d2c;padding-left:14px;margin:30px 0 22px}.ph h1{margin:0 0 2px}.box a.row,.box div.row{display:flex;align-items:center;gap:14px;padding:14px 18px}.box .row+.row{border-top:1px solid #efe8e9}.tx{flex:1;min-width:0;display:flex;flex-direction:column}.tx b,.tx .ti{font-weight:600;font-size:15px;color:#30292c;overflow-wrap:anywhere}.tx small{margin-top:3px}.kind{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;flex:none;min-width:40px;min-height:46px;padding:4px;border-radius:9px;font-size:11px;font-weight:600;line-height:1.3}.k-task{color:#17694f;background:#def3e9}.k-notice{color:#245ba8;background:#e4eeff}.k-file{color:#7450a5;background:#f0e9fc}.k-video{color:#176b80;background:#def2f7}.box .dl{font-size:13px!important}.dlbtn:hover{background:#6f1622!important;color:white!important}.cside .ctabs{margin-left:auto}.box .tx a{display:inline;padding:0}.kind.blank,.dl.blank{visibility:hidden;min-height:0}.chip{flex:none;font-size:12px;font-weight:600;padding:3px 8px;border-radius:7px;color:#536174;background:#eef1f5;white-space:nowrap}.chip.soon{color:#935500;background:#fff1d8}.date{flex:none;font-size:12px;color:#776a70}.ck{flex:none;display:flex;padding:4px}.ck input{width:17px;height:17px;accent-color:#8c1d2c;margin:0}.fmt{flex:none;width:72px;font-size:13px;color:#5b5f68}.dl{flex:none;font-size:13px;font-weight:600;color:#8c1d2c!important;border:1px solid #8c1d2c;border-radius:8px;padding:5px 14px!important}.dl:hover{background:#fbf2f4}.row.lh{padding:10px 18px!important;font-size:12px;font-weight:600;color:#776a70}.row.lh .tx{font-size:12px}.tools{display:flex;gap:10px;flex-wrap:wrap;padding:14px}.tools input{flex:1 1 220px}.dlbtn{background:#8c1d2c;color:white;border-radius:8px;font-size:13px;font-weight:600}.dlbtn:disabled{background:#d9cfd1;cursor:default}#dlmsg{margin:-4px 0 8px}.info{padding:18px 22px}.info h3{margin:0 0 12px;font-size:15px}.info .grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.info small{display:block}.info b{font-size:14px}.info .link{display:inline;padding:0;font-size:14px;color:#8c1d2c}.cside{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;border-bottom:1px solid #e4dadc;margin:28px 0 0}.cside-h{padding-bottom:12px}.cside-h b{display:block;font-size:18px}.cside-h span{display:block;font-size:12px;color:#776a70;margin-top:2px}.ctabs{display:flex;gap:2px;overflow-x:auto}.ctabs a{display:flex!important;align-items:center;gap:6px;min-height:44px;padding:0 14px!important;color:#5b5f68;font-weight:600;white-space:nowrap;border-bottom:3px solid transparent;margin-bottom:-1px;border-radius:0}.ctabs a.on{color:#8c1d2c;border-bottom-color:#8c1d2c}.ctabs em{font-style:normal;font-size:11px;font-weight:700;min-width:20px;padding:0 6px;border-radius:999px;background:#f1e9eb;color:#776a70;text-align:center}.ctabs a.on em{background:#8c1d2c;color:white}@media(min-width:1500px){.cside{position:fixed;top:73px;left:0;bottom:0;width:calc(50% - 552px);display:block;background:white;border-right:1px solid #e4dadc;border-bottom:0;padding:32px 0 0;margin:0;z-index:1}.cside-h,.cside .ctabs{max-width:248px;margin-left:auto;width:100%;box-sizing:border-box}.cside-h{padding:0 24px;margin-bottom:24px}.cside-h b{font-size:19px}.cside-h span{font-size:14px}.ctabs{flex-direction:column;gap:0}.ctabs a{justify-content:space-between;padding:0 24px!important;font-size:15px;font-weight:500;border:0;margin:0}.ctabs a:hover{background:#fbf6f7}.ctabs a.on{background:#fbf6f7;font-weight:700}.ctabs a.on em{background:#f1e9eb;color:#776a70}}@media(max-width:720px){.tabs button{font-size:13px;padding:6px 8px}.pill{padding:4px 9px!important}.fmt{display:none}.info .grid{grid-template-columns:repeat(2,minmax(0,1fr))}.cside{display:block}.ctabs{margin:0 -4px}.ctabs a{padding:0 10px!important}.box a.row,.box div.row{gap:10px;padding:12px 14px}}.audit{margin:0 0 16px;border-left:3px solid #8c1d2c;background:white;padding:10px 13px;line-height:1.65;overflow-wrap:anywhere}.audit button,.audit summary,.audit a,.checkNote{color:#8c1d2c;cursor:pointer}.audit summary{padding:4px 0}.audit a,.audit small{display:block;padding:3px 0}.audit small{color:#725f64}.checkNote{font-size:13px;padding:8px 0}.hw{max-width:900px;margin:0 auto;padding:20px 0 80px;overflow-wrap:anywhere}.hw h1{margin:8px 0}.hw .hback,.hw .hlink,.hw .hfile{color:#8c1d2c;font-weight:600;padding:7px 0}.hw .steps,.hActions{display:flex;flex-wrap:wrap;gap:7px;align-items:center;margin:14px 0}.hw .steps{border-bottom:1px solid #ddced1;padding-bottom:12px}.hw .hblock{padding:18px 20px;margin:14px 0}.hw .htext{white-space:pre-wrap;line-height:1.8;margin-top:8px}.hfile{display:block;margin:6px 0}.native11{width:100%;height:72vh;border:1px solid #e4dadc;border-radius:14px;background:white}.hwNote{font-size:14px;color:#734147;line-height:1.7;margin:10px 0}.hw .wine{padding:11px 18px;margin-right:14px}.hw [hidden],#resume11[hidden]{display:none!important}@media(max-width:600px){.hw .steps button{font-size:13px;padding:8px}.hw .steps{gap:3px}.hw h1{font-size:21px}.hw .hblock{padding:14px}} .hw .steps{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.hw .steps .stage12{display:block!important;width:100%!important;height:auto!important;white-space:nowrap!important;overflow:visible!important;letter-spacing:normal!important;text-indent:0!important;font:600 clamp(13px,1.4vw,16px)/1.6 system-ui!important;padding:9px 0!important;border-radius:9px!important}.stage12:not(.active){background:#eadfe1}.rich12{line-height:1.8;margin-top:10px;white-space:pre-line}.rich12 p{margin:6px 0}.table12{overflow:auto;max-width:100%;margin:12px 0}.table12 table{border-collapse:collapse;font-size:14px;white-space:normal}.table12 td,.table12 th{padding:7px 14px;border:1px solid #ddd;white-space:nowrap}.table12 tr:first-child,.table12 th{background:#f6edef;font-weight:600;color:#782133}.guide12{background:white;padding:18px;border:1px solid #e6d9dc;border-radius:15px;margin-bottom:12px}.summary12{font-weight:bold;font-size:18px}.ops12{margin:12px 0}.fileList12>div{margin-top:7px}.hwNote:empty{display:none}.hw .hActions{margin:6px 0}.hw .hActions small{color:#746870}.hw .native11{display:block}</style><dialog><header><nav><strong><svg xmlns="http://www.w3.org/2000/svg" viewBox="52.9 24.9 45.7 27.8"><path fill="#8C1D2C" fill-rule="evenodd" d="M93.116 41.878L93.116 41.610L92.047 41.610L92.047 41.343L90.174 41.343L90.174 41.076L86.430 41.076L86.430 41.343L84.558 41.343L84.558 41.610L83.221 41.610L83.221 41.878L82.419 41.878L82.419 42.145L81.349 42.145L81.349 42.413L80.814 42.413L80.814 42.680L80.012 42.680L80.012 42.948L79.477 42.948L79.477 43.215L78.942 43.215L78.942 43.483L78.407 43.483L78.407 43.750L77.872 43.750L77.872 44.017L77.337 44.017L77.337 44.285L77.070 44.285L77.070 44.552L76.535 44.552L76.535 44.820L76.267 44.820L76.267 45.087L76.000 45.087L76.000 45.355L75.733 45.355L75.733 45.622L75.465 45.622L75.465 45.890L75.198 45.890L75.198 46.157L74.930 46.157L74.930 46.424L74.663 46.424L74.663 46.692L74.395 46.692L74.395 46.959L74.128 46.959L74.128 47.227L73.860 47.227L73.860 47.494L73.593 47.494L73.593 47.762L73.326 47.762L73.326 48.029L73.058 48.029L73.058 48.296L72.791 48.296L72.791 48.831L72.523 48.831L72.523 49.099L72.256 49.099L72.256 49.366L71.988 49.366L71.988 49.634L71.721 49.634L71.721 50.169L71.453 50.169L71.453 50.436L71.186 50.436L71.186 50.703L70.919 50.703L70.919 51.238L70.651 51.238L70.651 51.506L70.384 51.506L70.384 51.773L70.116 51.773L70.116 52.041L69.849 52.041L69.849 52.576L69.581 52.576L69.581 51.773L69.849 51.773L69.849 51.238L70.116 51.238L70.116 50.703L70.384 50.703L70.384 49.901L70.651 49.901L70.651 49.099L70.919 49.099L70.919 48.029L71.186 48.029L71.186 47.227L70.116 47.227L70.116 47.494L69.314 47.494L69.314 47.762L68.512 47.762L68.512 48.029L67.709 48.029L67.709 48.296L67.174 48.296L67.174 48.564L66.640 48.564L66.640 48.831L65.837 48.831L65.837 49.099L65.302 49.099L65.302 49.366L64.767 49.366L64.767 49.634L63.965 49.634L63.965 49.901L63.430 49.901L63.430 49.634L63.698 49.634L63.698 49.366L64.233 49.366L64.233 49.099L64.767 49.099L64.767 48.831L65.035 48.831L65.035 48.564L65.570 48.564L65.570 48.296L65.837 48.296L65.837 48.029L66.372 48.029L66.372 47.762L66.640 47.762L66.640 47.494L67.174 47.494L67.174 47.227L67.442 47.227L67.442 46.959L67.977 46.959L67.977 46.692L68.244 46.692L68.244 46.424L68.779 46.424L68.779 46.157L69.047 46.157L69.047 45.890L69.314 45.890L69.314 45.622L69.849 45.622L69.849 45.355L70.116 45.355L70.116 45.087L70.384 45.087L70.384 44.820L70.651 44.820L70.651 44.552L70.919 44.552L70.919 44.285L71.186 44.285L71.186 44.017L71.453 44.017L71.453 43.750L73.326 43.750L73.326 43.483L74.395 43.483L74.395 43.215L74.930 43.215L74.930 42.948L75.465 42.948L75.465 42.680L75.733 42.680L75.733 42.413L76.267 42.413L76.267 42.145L76.535 42.145L76.535 41.878L76.802 41.878L76.802 41.610L77.070 41.610L77.070 41.343L77.337 41.343L77.337 41.076L77.605 41.076L77.605 40.541L77.872 40.541L77.872 40.273L78.140 40.273L78.140 40.006L78.407 40.006L78.407 39.738L78.674 39.738L78.674 39.203L78.942 39.203L78.942 38.936L79.209 38.936L79.209 38.401L79.477 38.401L79.477 38.134L79.744 38.134L79.744 37.599L80.012 37.599L80.012 37.331L80.279 37.331L80.279 36.796L80.547 36.796L80.547 36.262L80.814 36.262L80.814 35.727L81.081 35.727L81.081 35.459L81.349 35.459L81.349 34.924L81.884 34.924L81.884 35.192L82.151 35.192L82.151 35.459L82.419 35.459L82.419 35.727L82.686 35.727L82.686 33.320L82.953 33.320L82.953 31.180L82.419 31.180L82.419 31.448L82.151 31.448L82.151 31.715L81.616 31.715L81.616 31.983L81.081 31.983L81.081 32.250L80.814 32.250L80.814 32.517L80.279 32.517L80.279 32.785L79.744 32.785L79.744 33.052L79.477 33.052L79.477 33.320L78.942 33.320L78.942 33.587L78.407 33.587L78.407 33.855L78.140 33.855L78.140 34.122L79.744 34.122L79.744 34.657L79.477 34.657L79.477 35.192L79.209 35.192L79.209 35.459L78.942 35.459L78.942 35.727L78.674 35.727L78.674 36.262L78.407 36.262L78.407 36.529L78.140 36.529L78.140 37.064L77.872 37.064L77.872 37.331L77.605 37.331L77.605 37.599L77.337 37.599L77.337 38.134L77.070 38.134L77.070 38.401L76.802 38.401L76.802 38.669L76.535 38.669L76.535 38.936L76.267 38.936L76.267 39.203L76.000 39.203L76.000 39.471L75.733 39.471L75.733 39.738L75.465 39.738L75.465 40.006L75.198 40.006L75.198 40.273L74.930 40.273L74.930 40.541L74.663 40.541L74.663 40.808L74.395 40.808L74.395 41.076L74.128 41.076L74.128 41.343L73.860 41.343L73.860 41.610L73.593 41.610L73.593 41.878L73.326 41.878L73.326 42.145L73.058 42.145L73.058 42.413L72.791 42.413L72.791 42.680L72.523 42.680L72.523 42.948L72.256 42.948L72.256 43.215L71.721 43.215L71.721 42.948L71.453 42.948L71.453 42.413L70.651 42.413L70.651 42.145L70.116 42.145L70.116 41.878L69.314 41.878L69.314 41.610L68.512 41.610L68.512 41.343L67.442 41.343L67.442 41.076L66.105 41.076L66.105 40.808L60.221 40.808L60.221 41.076L58.616 41.076L58.616 41.343L57.547 41.343L57.547 41.610L56.477 41.610L56.477 41.878L55.674 41.878L55.674 42.145L54.872 42.145L54.872 42.413L54.070 42.413L54.070 42.145L54.337 42.145L54.337 41.610L54.605 41.610L54.605 40.808L54.872 40.808L54.872 40.273L55.140 40.273L55.140 40.006L55.407 40.006L55.407 39.738L55.674 39.738L55.674 39.471L56.477 39.471L56.477 39.203L57.814 39.203L57.814 38.936L59.419 38.936L59.419 38.669L63.163 38.669L63.163 38.936L64.767 38.936L64.767 39.203L65.837 39.203L65.837 39.471L66.907 39.471L66.907 39.738L67.442 39.738L67.442 40.006L68.244 40.006L68.244 40.273L68.779 40.273L68.779 40.541L69.314 40.541L69.314 40.808L69.581 40.808L69.581 41.076L70.116 41.076L70.116 41.343L70.384 41.343L70.384 41.610L70.651 41.610L70.651 41.878L70.919 41.878L70.919 42.145L71.186 42.145L71.186 41.610L70.919 41.610L70.919 41.343L70.651 41.343L70.651 41.076L70.384 41.076L70.384 40.808L70.116 40.808L70.116 40.541L69.849 40.541L69.849 40.273L69.581 40.273L69.581 40.006L69.314 40.006L69.314 39.738L68.779 39.738L68.779 39.471L68.512 39.471L68.512 39.203L67.977 39.203L67.977 38.936L67.442 38.936L67.442 38.669L66.907 38.669L66.907 38.401L66.372 38.401L66.372 38.134L65.570 38.134L65.570 37.866L64.500 37.866L64.500 37.599L63.430 37.599L63.430 37.331L57.814 37.331L57.814 37.599L56.477 37.599L56.477 37.866L55.407 37.866L55.407 38.134L54.872 38.134L54.872 38.401L54.337 38.401L54.337 38.669L53.802 38.669L53.802 38.936L53.267 38.936L53.267 39.203L53.000 39.203L53.000 38.669L53.267 38.669L53.267 38.134L53.535 38.134L53.535 37.599L53.802 37.599L53.802 37.064L54.070 37.064L54.070 36.529L54.337 36.529L54.337 35.994L54.605 35.994L54.605 35.459L54.872 35.459L54.872 34.924L55.140 34.924L55.140 34.390L55.407 34.390L55.407 33.855L55.674 33.855L55.674 33.320L55.942 33.320L55.942 32.785L56.209 32.785L56.209 32.250L56.477 32.250L56.477 31.715L56.744 31.715L56.744 31.180L57.012 31.180L57.012 30.645L57.279 30.645L57.279 30.110L57.547 30.110L57.547 29.576L57.814 29.576L57.814 29.308L58.349 29.308L58.349 29.041L59.419 29.041L59.419 28.773L61.023 28.773L61.023 28.506L64.233 28.506L64.233 28.773L65.837 28.773L65.837 29.041L66.907 29.041L66.907 29.308L67.709 29.308L67.709 29.576L68.512 29.576L68.512 29.843L69.047 29.843L69.047 30.110L69.581 30.110L69.581 30.378L70.116 30.378L70.116 30.645L70.651 30.645L70.651 30.913L71.186 30.913L71.186 31.180L71.453 31.180L71.453 31.448L71.988 31.448L71.988 31.715L72.256 31.715L72.256 31.983L72.791 31.983L72.791 32.250L73.058 32.250L73.058 32.517L73.326 32.517L73.326 32.785L73.593 32.785L73.593 33.052L73.860 33.052L73.860 33.320L74.930 33.320L74.930 33.052L75.465 33.052L75.465 32.785L75.733 32.785L75.733 32.517L76.267 32.517L76.267 32.250L76.802 32.250L76.802 31.983L77.070 31.983L77.070 31.715L77.337 31.715L77.337 31.448L77.872 31.448L77.872 31.180L78.140 31.180L78.140 30.913L78.407 30.913L78.407 30.645L78.674 30.645L78.674 30.378L78.942 30.378L78.942 30.110L79.209 30.110L79.209 29.843L79.477 29.843L79.477 29.576L79.744 29.576L79.744 29.308L80.012 29.308L80.012 29.041L80.279 29.041L80.279 28.773L80.547 28.773L80.547 28.238L80.814 28.238L80.814 27.971L81.081 27.971L81.081 27.703L81.349 27.703L81.349 27.436L81.616 27.436L81.616 27.169L81.884 27.169L81.884 26.901L82.151 26.901L82.151 26.634L82.419 26.634L82.419 26.366L82.686 26.366L82.686 26.099L83.221 26.099L83.221 25.831L83.756 25.831L83.756 25.564L84.023 25.564L84.023 25.296L84.826 25.296L84.826 25.029L87.233 25.029L87.233 25.296L88.302 25.296L88.302 25.564L88.570 25.564L88.570 25.296L89.907 25.296L89.907 25.831L89.372 25.831L89.372 26.099L89.105 26.099L89.105 26.366L88.837 26.366L88.837 26.634L88.302 26.634L88.302 26.901L88.035 26.901L88.035 27.169L87.767 27.169L87.767 27.436L87.500 27.436L87.500 27.703L87.233 27.703L87.233 27.971L86.965 27.971L86.965 28.238L86.698 28.238L86.698 28.773L86.430 28.773L86.430 29.308L86.163 29.308L86.163 30.110L85.895 30.110L85.895 30.913L85.628 30.913L85.628 31.715L85.360 31.715L85.360 31.983L85.895 31.983L85.895 31.715L86.430 31.715L86.430 31.448L87.233 31.448L87.233 31.180L87.767 31.180L87.767 30.913L88.837 30.913L88.837 30.645L92.314 30.645L92.314 30.913L93.384 30.913L93.384 31.180L93.919 31.180L93.919 31.715L94.186 31.715L94.186 31.983L94.453 31.983L94.453 32.517L94.721 32.517L94.721 33.052L94.988 33.052L94.988 33.587L95.256 33.587L95.256 34.122L95.523 34.122L95.523 34.657L95.791 34.657L95.791 35.192L96.058 35.192L96.058 35.727L96.326 35.727L96.326 35.994L96.593 35.994L96.593 36.529L96.860 36.529L96.860 37.064L97.128 37.064L97.128 37.599L97.395 37.599L97.395 38.134L97.663 38.134L97.663 38.669L97.930 38.669L97.930 39.203L98.198 39.203L98.198 39.738L98.465 39.738L98.465 40.006L97.930 40.006L97.930 39.738L97.663 39.738L97.663 39.471L97.128 39.471L97.128 39.203L96.593 39.203L96.593 38.936L95.791 38.936L95.791 38.669L95.256 38.669L95.256 38.401L94.186 38.401L94.186 38.134L92.581 38.134L92.581 37.866L89.640 37.866L89.640 38.134L87.767 38.134L87.767 38.401L86.698 38.401L86.698 38.669L85.895 38.669L85.895 38.936L85.093 38.936L85.093 39.203L84.558 39.203L84.558 39.471L84.023 39.471L84.023 39.738L83.488 39.738L83.488 40.006L82.953 40.006L82.953 40.273L82.419 40.273L82.419 40.541L81.884 40.541L81.884 40.808L81.616 40.808L81.616 41.076L81.349 41.076L81.349 41.343L81.884 41.343L81.884 41.076L82.419 41.076L82.419 40.808L82.953 40.808L82.953 40.541L83.756 40.541L83.756 40.273L84.291 40.273L84.291 40.006L85.093 40.006L85.093 39.738L86.163 39.738L86.163 39.471L87.767 39.471L87.767 39.203L92.047 39.203L92.047 39.471L93.651 39.471L93.651 39.738L94.453 39.738L94.453 40.006L95.256 40.006L95.256 40.273L96.058 40.273L96.058 40.541L96.326 40.541L96.326 41.076L96.593 41.076L96.593 41.878L96.860 41.878L96.860 42.413L97.128 42.413L97.128 42.948L96.593 42.948L96.593 42.680L95.791 42.680L95.791 42.413L94.988 42.413L94.988 42.145L94.186 42.145L94.186 41.878L93.116 41.878"/></svg>燕知行</strong><div class="tabs"><button data-go="home" class="active">学习概览</button><button data-go="courses">我的课程</button><button data-go="files">资料库</button><button data-go="tasks">作业与待办</button><button data-go="replays">课程录播</button></div><button id="refresh" class="pill" title="重新读取教学网数据">↻ 刷新</button><button id="back" class="pill">切换到原版</button></nav></header><main><section data-view="home"><div class="ph"><h1>学习概览</h1><div class="muted" id="info"></div></div><div style="font-size:13px" id="msg" role="status"></div><div class="two"><section><div class="hd"><h2>本周待办</h2><a href="#" class="more" id="moreTasks"></a></div><div class="box" id="due"></div></section><section><div class="hd"><h2>课程更新</h2><a href="#" class="more" id="moreNews"></a></div><div class="box" id="news"></div></section></div><div class="hd"><h2>本学期课程</h2><a href="#" class="more" id="moreCourses"></a></div><div class="cards" id="homeCards"></div></section><section data-view="courses" hidden><div class="ph"><h1>我的课程</h1><div class="muted">点课程进入课程主页</div></div><div class="line"><b id="section">本学期课程</b><input id="cq" type="search" aria-label="搜索课程" placeholder="搜索当前列表"><button id="more"></button></div><div class="cards" id="cards"></div></section><section data-view="files" hidden><div class="ph"><h1>资料库</h1><div class="muted">本学期各门课的课件和资料，可勾选批量下载</div></div><div class="box tools"><input id="fq" type="search" placeholder="搜索资料名称"><select id="fc" aria-label="课程"></select><select id="ft" aria-label="格式"></select></div><div class="hd"><span class="muted" id="fcount"></span><button id="dlsel" class="dlbtn" disabled>下载选中</button></div><div class="muted" id="dlmsg" role="status"></div><div class="box" id="fileList"></div></section><section data-view="tasks" hidden><div class="ph"><h1>作业与待办</h1><div class="muted">点作业查看要求、原生提交区与原站回执</div></div><div id="taskGroups"></div></section><section data-view="news" hidden><div class="ph"><h1>课程更新</h1><div class="muted">按日期倒序 · 录播按上课日期，发现指本机首次读到，未知时间排在末尾</div></div><div id="newsGroups"></div></section><section data-view="replays" hidden><div class="ph"><h1>课程录播</h1><div class="muted">按月份查看课堂录播，观看进度保存在本机。</div></div><div id="replayList"></div></section><section data-view="course" hidden><aside class="cside"><div class="cside-h"><b id="cname"></b><span id="csub"></span></div><div class="ctabs" id="ctabs"></div></aside><div id="cbody"></div></section></main></dialog>`;
const $=s=>root.querySelector(s),q=(d,s)=>Array.from(d.querySelectorAll(s)),text=e=>e?.textContent.replace(/\s+/g,' ').trim()||'',dialog=$('dialog');
function link(a,base){try{const u=new URL(a.getAttribute('href'),base);if(u.origin===location.origin&&!u.username&&!u.password&&/^\/webapps\/(blackboard|assignment)\//i.test(u.pathname))return u.href}catch{}return ''}
function split(raw){
 const m=raw.match(/[（(]\s*(?:20)?(\d\d)\s*[-–—/]\s*(?:20)?\d\d\s*学年\s*第\s*([一二三123])\s*学期\s*[)）]\s*$/),code=raw.match(/^(\d\d)\d\d([123])-/);
 const name=raw.replace(/^\s*\d{5}[-\d*\sA-Za-z_]+[:：]\s*/,'').replace(m?.[0]||'','').trim();
 return {name:name||raw,term:m?m[1]+('一二三'.includes(m[2])?'一二三'.indexOf(m[2])+1:m[2]):code?code[1]+code[2]:''}}
function courses(){let map=new Map;for(const a of q(document,'ul[class~="courseListing" i] > li > a[href]')){let href=link(a,location.href),raw=text(a);if(!href||!raw)continue;let u=new URL(href),id=u.searchParams.get('id')||u.searchParams.get('course_id')||href;map.set(id,{...split(raw),href})}
 let now=new Date(),y=now.getFullYear()%100,m=now.getMonth()+1,term=String(m===1?y-1:y-(m<8?1:0)).padStart(2,'0')+(m>=8||m===1?1:2);
 return [...map.values()].map(c=>({...c,current:c.term===term}))}
function date(s){const m=s.match(/(?:截止(?:提交)?(?:日期|时间)?|到期(?:日期|时间)?|due(?: date)?)[\s:：]*(20\d\d)[年./-](\d{1,2})[月./-](\d{1,2})日?(?:\s*(?:星期|周)[一二三四五六日天])?(?:\s*(上午|中午|下午|晚上|AM|PM)?\s*(\d{1,2})[:：](\d{2}))?/i);if(!m)return '';let [,y,n,d,ap,h,t]=m,dt=new Date(+y,n-1,+d);if(dt.getMonth()!==n-1||dt.getDate()!==+d)return '';if(h&&/下午|晚上|PM/i.test(ap||'')&&+h<12)h=String(+h+12);if(h&&/上午|AM/i.test(ap||'')&&+h===12)h='0';return [y,n.padStart(2,'0'),d.padStart(2,'0')].join('-')+(h?` ${h.padStart(2,'0')}:${t}`:'')}
function parse(doc,url,name){let tasks=[],news=[];for(let a of q(doc,'ul[class~="contentList" i] > li > div.item > h3 a[href]')){let href=link(a,url);if(!href||!new URL(href).pathname.startsWith('/webapps/assignment/'))continue;tasks.push({title:text(a),href,name,due:date(text(a.closest('li')))})}for(let h of q(doc,'ul[id="announcementList" i] > li > h3.item,ul[class~="announcementList" i] > li > h3.item')){let u=new URL(url);if(h.parentElement.id)u.hash=h.parentElement.id;let pm=text(h.parentElement).match(/发布[^0-9]{0,16}(20\d\d)[年./-](\d{1,2})[月./-](\d{1,2})/);news.push({title:text(h),name,href:u.href,when:posted175(h.parentElement)||(pm?[pm[1],pm[2].padStart(2,'0'),pm[3].padStart(2,'0')].join('-'):'')})}let files=[],folders=[];for(let li of q(doc,'ul[class~="contentList" i] > li')){let h=li.querySelector('div.item h3'),ha=h&&h.querySelector('a[href]'),item=text(h);if(ha&&/\/webapps\/assignment\//.test(ha.getAttribute('href')))continue;let fl=q(li,'a[href*="/bbcswebdav/"]');for(let a of fl){let u;try{u=new URL(a.getAttribute('href'),url)}catch{continue}if(u.origin!==location.origin)continue;let t=text(a)||item;files.push({when:posted175(li),title:t,href:u.href,name,item,type:ftype(t+' '+u.pathname)})}if(!fl.length&&ha&&/listContent/i.test(ha.getAttribute('href')))folders.push(ha.getAttribute('href'))}return {tasks,news,files,folders}}
let cur=null,ctab='home';
const FT=[[/\.pdf\b/i,'PDF'],[/\.pptx?\b/i,'PPT'],[/\.docx?\b/i,'Word'],[/\.xlsx?\b/i,'Excel'],[/\.(zip|rar|7z)\b/i,'压缩包'],[/\.(mp4|mov|avi|mkv)\b/i,'视频'],[/\.(png|jpe?g|gif)\b/i,'图片']];
function ftype(s){try{s=decodeURIComponent(s)}catch{}for(let [r,t] of FT)if(r.test(s))return t;return '其他'}
function allFiles(){return [...store.values()].flatMap(x=>x.files||[])}
function openCourse(c,tab='home'){cur=c;ctab=tab;show('course');if(!store.get(c.href)&&!c.busy)load(c,epoch)}
let list=[],more=false,store=new Map,epoch=0,view='home';
const LIMIT=5,CARD_LIMIT=6;
function add(p,t,c,v){let e=document.createElement(t);e.className=c;e.textContent=v;p.append(e);return e}
function today(){let d=new Date();d.setHours(0,0,0,0);return d}
function days(due){if(!due)return null;return Math.round((new Date(due.slice(0,10)+'T00:00')-today())/864e5)}
function moreLink(sel,label,n,go){let a=$(sel);a.textContent=n?`${label} ${n} →`:'';a.hidden=!n;a.onclick=e=>{e.preventDefault();show(go)}}
function allTasks(){return [...store.values()].flatMap(x=>x.tasks)}
let feedType='',feedCourse='';
function posted175(node){
 const m=text(node).match(/(?:发布|上传|添加|更新|创建)(?:于|日期|时间)?[\s:：]*(20\d\d)[年./-](\d{1,2})[月./-](\d{1,2})日?(?:\s*(上午|下午|晚上)?\s*(\d{1,2}):(\d\d))?/);
 if(!m)return '';let [,y,n,d,ap,h,t]=m,dt=new Date(+y,n-1,+d);if(dt.getMonth()!==n-1||dt.getDate()!==+d)return '';
 let hour=ap?+h%12+(ap==='上午'?0:12):+h;
 return [y,n.padStart(2,'0'),d.padStart(2,'0')].join('-')+(h&&hour<24&&+t<60?' '+String(hour).padStart(2,'0')+':'+t:'')
}
function baseline175(c,items){
 const id=v=>key16({id:v}).split(':').pop(),key='yzx-feed1:'+id(c.href);
 try{let prev=JSON.parse(localStorage.getItem(key)||'null'),seen=prev||{},now=new Date(),stamp=new Date(+now-now.getTimezoneOffset()*60000).toISOString().slice(0,16).replace('T',' ');
 for(let x of [...items.news,...items.tasks,...items.files]){let k=id(x.href+'|'+x.title);if(!Object.prototype.hasOwnProperty.call(seen,k))seen[k]=prev?stamp:'';if(!x.when)x.found=seen[k]}
 localStorage.setItem(key,JSON.stringify(seen))}catch{}
}
function allNews(){let out=[];
 for(let [course,s] of store){let c=list.find(a=>a.href===course);if(c&&!c.current)continue;
 for(let [type,rows] of [['通知',s.news],['作业',s.tasks],['资料',s.files],['录播',rp16.get(course)?.rows]])for(let x of rows||[]){let date=x.when||x.found||x.date||'';out.push({type,x,course,date,name:x.name||c?.name||'',label:x.found?'发现':type==='录播'?'上课':''})}}
 return out.sort((a,b)=>b.date.localeCompare(a.date))}
function feedRow(box,r){let {x,name,type,date,label}=r,a=add(box,'a','row','');a.href=x.href||x.h;
 if(type==='作业'||type==='录播')a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();if(type==='作业')openWork(x);else{show('replays');play16(x)}};
 else{a.target='_blank';a.rel='noopener'}kind(a,type);let tx=add(a,'div','tx','');add(tx,'b','',x.title);add(tx,'small','',name+(type==='作业'&&x.due?' · 截止 '+x.due:''));add(a,'span','date',date?label+md(date):'时间未知').title=date}
function feedHome(news){fill('#news',news.slice(0,LIMIT),feedRow,store.size?'暂无可显示的更新，请核对原站':'正在读取…');moreLink('#moreNews','全部更新',news.length,'news')}
function pump175(){if(!dialog.open)return;for(let c of list){if([...rp16.values()].filter(o=>o.busy).length>=2)break;if(c.current&&store.has(c.href)&&!c.busy&&!rp16.has(c.href)&&liveOf(c))read16(c,liveOf(c).href)}}
function drawNews(){if(view!=='news')return;let box=$('#newsGroups');box.replaceChildren();let rows=allNews(),bar=add(box,'div','','');bar.style='display:flex;gap:8px;flex-wrap:wrap;margin:12px 0';
 function select(label,opts,val,fn){let s=add(bar,'select','','');s.style='min-width:0;max-width:100%;padding:8px;border-radius:12px';s.ariaLabel=label;s.add(new Option(label,''));for(let [k,v] of opts)s.add(new Option(v,k));s.value=val;s.onchange=()=>{fn(s.value);drawNews()}}
 select('全部类型',['通知','作业','资料','录播'].map(k=>[k,k]),feedType,v=>feedType=v);select('全部课程',list.filter(c=>c.current).map(c=>[c.href,c.name]),feedCourse,v=>feedCourse=v);
 let pending=list.some(c=>c.current&&(c.busy||!store.has(c.href)||liveOf(c)&&(!rp16.has(c.href)||rp16.get(c.href).busy)));
 if(pending||list.some(c=>c.current&&(c.note||rp16.get(c.href)?.msg)))add(box,'p','muted',pending?'正在读取课程更新…':'部分栏目可能未读全，请核对原站。');
 let group=add(box,'div','box','');for(let r of rows)if((!feedType||feedType===r.type)&&(!feedCourse||feedCourse===r.course))feedRow(group,r);
 if(!group.childElementCount)add(group,'div','empty muted','当前条件下暂无更新')}

function upcoming(t){return t.filter(x=>!x.reason&&days(x.due)!==null&&days(x.due)>=0).sort((a,b)=>a.due.localeCompare(b.due))}
function fill(sel,items,row,empty){let box=$(sel);box.replaceChildren();if(!items.length)add(box,'div','empty muted',empty);for(let x of items)row(box,x)}
function draw(){let tasks=allTasks(),news=allNews(),up=upcoming(tasks),cur=list.filter(c=>c.current);
 $('#info').textContent=`本学期 ${cur.length} 门课 · 数据来自北大教学网 · 不判断提交状态`;
 audit();fill('#due',up.slice(0,LIMIT),taskRow, tasks.some(t=>!t.due||t.reason)?'有截止时间待核对，请查看全部作业':list.some(c=>c.current&&(c.busy||!store.has(c.href)))?'正在读取…':'暂未识别到近期截止项，请以原站为准');
 moreLink('#moreTasks','全部作业',tasks.length,'tasks');
 feedHome(news);pump175();
 let hc=$('#homeCards');hc.replaceChildren();for(let c of cur.slice(0,CARD_LIMIT))courseCard(hc,c,false);
 moreLink('#moreCourses','全部课程',cur.length,'courses');
 drawTasks();drawNews();drawFiles();drawCourse();drawReplays()}
function group(box,title,items,row,open=true){if(!items.length)return;let d=add(box,'details','grp','');d.open=open;let s=add(d,'summary','',`${title} `);add(s,'span','n',items.length);let b=add(d,'div','box','');for(let x of items)row(b,x)}
function drawTasks(){let box=$('#taskGroups'),t=allTasks();box.replaceChildren();if(list.some(c=>c.current&&(c.note||c.busy||!store.has(c.href))))add(box,'div','checkNote','部分课程读取中或需核对，详见学习概览');if(!t.length){add(box,'div','box empty muted',store.size?'没有读到作业':'正在读取…');return}
 let up=upcoming(t),past=t.filter(x=>!x.reason&&days(x.due)!==null&&days(x.due)<0).sort((a,b)=>b.due.localeCompare(a.due)),unk=t.filter(x=>!x.due||x.reason);
 group(box,'截止时间需到原站核对',unk,taskRow,true);group(box,'今天及以后',up,taskRow);group(box,'已截止',past,taskRow,false)}
function courseCard(box,c,full){let row=add(box,'div','box card',''),a=add(row,'a','',c.name);a.href=c.href;if(c.current)a.onclick=e=>{if(e.ctrlKey||e.metaKey)return;e.preventDefault();openCourse(c)};if(more&&c.term)add(a,'small','',`20${c.term.slice(0,2)} 学年 · 第${c.term.slice(-1)}学期`);
 let s=store.get(c.href);add(row,'small','state',s?`作业 ${s.tasks.length} · 公告 ${s.news.length} · 资料 ${(s.files||[]).length}`:(c.state||(more?'仅打开原站':'等待读取')));
 if(c.note&&/失败|中断|未找到课程菜单|截止待核对|任务线索|未识别|其他作业/.test(c.note))add(a,'small','risk16',/截止|作业|任务/.test(c.note)?'作业待核对':'部分内容未读')}
function checks16(p,cs){let xs=cs.filter(c=>c.note);if(!xs.length)return;let det=add(p,'details','ck16','');add(det,'summary','',`统计仅含已读内容 · ${xs.length} 门有未核对项`);for(let c of xs){let d=add(det,'div','line','');let a=add(d,'a','',c.name+' · '+c.note+' ↗');a.href=c.href;a.target='_blank';a.rel='noopener';let b=add(d,'button','pill','重新读取');b.onclick=()=>load(c,epoch)}}
function cards(){let box=$('#cards');box.replaceChildren();let term=$('#cq').value.trim().toLowerCase(),v=list.filter(c=>c.current!==more&&c.name.toLowerCase().includes(term));$('#section').textContent=more?'历史及未分类':'本学期课程';$('#more').hidden=!list.length;$('#more').textContent=more?'返回本学期':`历史及未分类 ${list.filter(c=>!c.current).length}`;
 let ck=$('#ck16')||add(box.parentNode,'div','','');ck.id='ck16';box.before(ck);let keep=ck.querySelector('details[open]');ck.replaceChildren();checks16(ck,v);if(keep&&ck.firstChild)ck.firstChild.open=true;for(let c of v)courseCard(box,c,true);
 if(!v.length)add(box,'div','muted',term?'未找到匹配课程':list.length?'此分组无课程':'当前只读本页，全部课程请从教学网首页打开。');
 if(view==='home')draw()}
function show(v){if(view==='replays')stop16();view=v;for(let s of root.querySelectorAll('[data-view]'))s.hidden=s.dataset.view!==v;for(let b of root.querySelectorAll('[data-go]'))if(b.tagName==='BUTTON')b.classList.toggle('active',b.dataset.go===(v==='course'?'courses':v==='work'?'tasks':v));root.querySelector('dialog').scrollTop=0;if(v==='courses')cards();else draw()}
async function page(url){let res=await fetch(url,{mode:'same-origin',credentials:'same-origin',cache:'no-store',signal:AbortSignal.any([controller.signal,AbortSignal.timeout(10000)])});if(!res.ok||!res.headers.get('content-type')?.includes('text/html')||!res.url.startsWith(location.origin+'/webapps/'))throw Error();let t=document.createElement('template');t.innerHTML=(await res.text()).replace(/<frame\s/gi,'<iframe ').replace(/(<iframe\s[^>]*>)(?!\s*<\/iframe>)/gi,'$1</iframe>');if(!t.content.firstElementChild||t.content.querySelector('input[type=password],#loginForm,#errorPage,.errorPage')||/\/login/i.test(res.url))throw Error();return [t.content,res.url]}
let controller,done=0;
// Read only known listing / navigation targets, never follow arbitrary activity links.
function safeURL(raw,base,detail=false){try{
 if(!raw||/^(?:#|javascript:)/i.test(raw.trim()))return '';
 const u=new URL(raw,base);if(u.origin!==location.origin||u.username||u.password)return '';
 if(!(detail?/^\/webapps\/assignment\/(?:uploadAssignment|viewAssignment|reviewAssignment)(?:\.jsp)?\/?$/i:/^\/webapps\/blackboard\/(?:content\/(?:listContent|courseMenu|courseMain|courseEntry|courseContent|coursePage)|execute\/(?:announcement|courseMain|courseLauncher|coursePage|launcher|courseMenu|courseEntry))(?:\.jsp)?\/?$/i).test(u.pathname))return '';
 for(const [k,v] of u.searchParams){if(/^(method|action|cmd|operation)$/i.test(k)&&!/^(?:view|list|show|search|display|read|viewAll|listAll|listContent|viewAnnouncements|showAll|browse|launch|showList|)$/i.test(v))return '';if(/^(?:submit|start|delete|remove|save|create|begin|newAttempt|resume|markRead|doSubmit|confirm)$/i.test(k))return ''}
 u.hash='';return u.href
 }catch{return ''}}
function dueInfo(scope){
 const found=new Set();let bad=false;
 const s=(scope.textContent||'').replace(/\s+/g,' ');
 for(const m of s.matchAll(/(?:截止(?:提交)?(?:日期|时间)?|到期(?:日期|时间)?|提交期限|deadline|due(?: date)?)\s*[:：]?\s*(?:为|至)?\s*20\d\d[年./-]\d{1,2}[月./-]\d{1,2}日?(?:\s*(?:星期|周)[一二三四五六日天])?(?:\s*(?:上午|中午|下午|晚上|AM|PM)?\s*\d{1,2}[:：]\d{2}(?:\s*(?:AM|PM)\b)?)?/gi)){
 let raw=m[0].replace(/提交期限|deadline/i,'截止').replace(/[为至]/g,'').replace(/(\d{1,2}[:：]\d\d)\s*(AM|PM)\b/i,'$2 $1');let v=date(raw);if(!v||v.slice(11,13)>'23'||v.slice(14)>'59'||/中午\s*[1-9][:：]/.test(raw))bad=true;else found.add(v)}
 const a=[...found];if(bad||a.length>1)return {due:'',reason:'日期冲突或格式异常'};return {due:a[0]||'',reason:''}
}
function harvest(d,url,c,warn){let x=parse(d,url,c.name);x.tasks=[];
 const rows=q(d,'ul[class~="contentList" i]>li,ol.contentList>li,#content_listContainer>li,.contentListPlain>li');
 for(const row of new Set(rows)){
 const links=q(row,'a[href]'),title=text(row.querySelector('h3,h2,.item'));let known=false;
 for(const a of links){const h=link(a,url);if(!h)continue;let path=new URL(h).pathname;
 if(/^\/webapps\/assignment\//i.test(path)){
 known=true;const href=safeURL(h,url,true);if(!href){warn.add('特殊作业入口需原站查看');continue}
 x.tasks.push({href,title:text(a)||title||'未命名作业',name:c.name,when:posted175(row),...dueInfo(row)});
 }else if(/\/listContent(?:\.jsp)?$/i.test(path)){known=true;x.folders.push(h)} }
 if(links.some(a=>/\/bbcswebdav\//i.test(a.getAttribute('href'))))known=true;
 if(!known&&/作业|练习|测验|提交|截止|到期|assignment|quiz|deadline/i.test(text(row)))warn.add('有任务线索未归类');
 if(!known&&links.length)warn.add('有其他链接需核对');
 }
 if(q(d,'ul#announcementList>li,ul.announcementList>li').length>x.news.length)warn.add('公告格式需核对');
 if(q(d,'a[href*="/webapps/assignment/"]').length>x.tasks.length)warn.add('有其他作业链接');
 if(!rows.length&&/listContent/i.test(url)&&!d.querySelector('.contentList,#content_listContainer,.contentListPlain'))warn.add('列表结构未识别');
 return x}
function audit(){let cs=list.filter(c=>c.current),issues=cs.filter(c=>c.note),unknown=allTasks().filter(t=>!t.due||t.reason),left=cs.filter(c=>c.busy||!store.has(c.href)).length;
 const msg=$('#msg');msg.replaceChildren();let mark=add(msg,'div','audit','');
 add(mark,'span','',(!cs.length?'仅检查当前页，请从教学网首页打开':left?`读取中 ${cs.length-left}/${cs.length} 门`:`已检查 ${cs.length} 门的可读入口`)+(issues.length?` · ${issues.length} 门需核对`:'')+(list.some(c=>!c.term)?' · 有课程学期待核对':'')+(unknown.length?` · ${unknown.length} 项截止待核对`:''));
 if(unknown.length)add(mark,'button','',`查看待核对作业 →`).onclick=()=>show('tasks');
 if(issues.length){const det=add(mark,'details','','');det.open=!!keepOpen;let summary=add(det,'summary','','查看核对项与原站入口');summary.onclick=()=>keepOpen=!det.open;let groups=new Map;for(let c of issues)for(let reason of c.note.split('、')){if(!groups.has(reason))groups.set(reason,[]);groups.get(reason).push(c)}for(let [reason,arr] of groups){let g=add(det,'details','','');add(g,'summary','',reason+' · '+arr.length+' 门');g.open=arr.length===1;for(let c of arr)ext16(g,c.href,c.name)}}
 add(mark,'small','','统计只含已识别项目，未核对日历、附件正文和提交状态。以教学网为准。')}
let keepOpen=false;
async function load(c,e){if(c.busy||epoch!==e)return;c.menu=[];c.busy=true;c.state='读取中…';c.note='';cards();let queue=[],visited=new Set,items={tasks:[],news:[],files:[]},menus=0,failed=0,warn=new Set;
 function push(raw,base){const h=safeURL(raw,base);if(!h)return false;const u=new URL(h);u.searchParams.sort();let k=u.href;if(!visited.has(k)){visited.add(k);queue.push(h)}return true}
 if(!push(c.href,location.href))warn.add('课程入口未识别');
 try{let n=0;while(queue.length&&epoch===e&&n++<60){let h=queue.shift();try{
 let [d,url]=await page(h);if(epoch!==e)return;
 let x=harvest(d,url,c,warn);for(const k of ['tasks','news','files'])items[k].push(...x[k]);
 for(let f of x.folders)if(!push(f,url))warn.add('子目录未读');
 let menu=q(d,'[id="courseMenuPalette_contents" i] a[href],[id="courseMenuPalette" i] a[href]');menus+=menu.length;
 for(let a of menu){const raw=a.getAttribute('href'),label=text(a);if(!push(raw,url)&&/作业|公告|通知|资料|讲义|课件|练习|assignment|announcement|listContent/i.test(label+' '+raw)){let hint='';try{let z=new URL(raw,url);if(z.origin===location.origin&&z.pathname.startsWith('/webapps/'))hint=' · '+path161(z.href).split('/').pop()}catch{}warn.add('栏目未读：'+(label||'未命名').slice(0,30)+hint)}try{const u=new URL(raw,url);if(/^https?:$/.test(u.protocol)&&label){c.menu??=[];if(!c.menu.some(m=>m.href===u.href))c.menu.push({label,href:u.href})}}catch{}}
 for(let a of q(d,'frame[src],iframe[src]'))if(!/^(?:\s*|about:blank|#)$/i.test(a.getAttribute('src').trim())&&!push(a.getAttribute('src'),url))warn.add('内嵌页未核对');
 for(let a of q(d,'a,button')){let raw=a.getAttribute('href');if(a.rel==='next'||/^(下一页|下页|查看更多|显示全部|加载更多|next|more)$/i.test(text(a)||a.title||a.getAttribute('aria-label')||'')){if(!push(raw,url))warn.add('分页需手动查看')}else if(!menu.length&&/courseMain|execute\/announcement/i.test(raw||''))push(raw,url)}
 if(h===c.href&&!menus){const raw=new URL(h).searchParams.get('url');if(raw)push(raw,h)}
 }catch{if(epoch!==e)return;failed++}}
 if(epoch!==e)return;if(queue.length)warn.add(`仍有 ${queue.length} 页未查`);if(!menus)warn.add('未找到课程菜单');if(failed)warn.add(`${failed} 页读取失败`);
 for(const k of ['news','files'])items[k]=[...new Map(items[k].map(x=>[x.href+' '+x.title,x])).values()];
 const merged=new Map;for(const t of items.tasks){const key=new URL(t.href);key.searchParams.sort();const id=key.href,old=merged.get(id);if(old&&old.due!==t.due&&old.due&&t.due){old.due='';old.reason='列表日期不一致'}else if(!old||(!old.reason&&!old.due))merged.set(id,t)}items.tasks=[...merged.values()];baseline175(c,items);
 c.state='核对作业详情…';store.set(c.href,items);for(const t of items.tasks)if(!t.due||t.due.length===10)t.reason=t.reason||'详情待核对';draw();
 let checks=0;for(const t of items.tasks){if(epoch!==e)return;const needDue=!(t.due?.length>10&&!t.reason);
 if(++checks>80){warn.add('部分详情未读');break}
 try{const [d]=await page(t.href);if(epoch!==e)return;try{subState(d,t)}catch{t.sub='unknown'}if(!needDue)continue;const r=dueInfo(d);
 if(r.reason||t.reason==='列表日期不一致'||t.reason==='日期冲突或格式异常'||(r.due&&t.due&&r.due.slice(0,10)!==t.due.slice(0,10))){t.due='';t.reason='日期冲突，请核对原站'}else {t.due=r.due||t.due;t.reason=!t.due?'未识别截止时间':t.due.length===10?'具体时刻待核对':''}
 }catch{if(epoch!==e)return;t.sub='unknown';if(needDue)t.reason='详情读取失败'}}
 }catch{warn.add('解析中断')}finally{c.busy=false;if(epoch===e){if(items.tasks.some(t=>!t.due||t.reason))warn.add('截止待核对');c.note=[...warn].join('、');c.state='已检查可读入口';store.set(c.href,items);cards();if(view!=='home')draw()}}}
async function scan(){stop16();rp16.clear();feedCourse=feedType='';controller?.abort();controller=new AbortController;let e=++epoch;store.clear();sel.clear();list=courses();more=false;$('#cq').value='';let batch=list.filter(c=>c.current);if(cur){cur=batch.find(c=>c.href===cur.href)||null;if(!cur&&view==='course')show('home')}
 if(!batch.length)store.set(location.href,harvest(document,location.href,{name:'当前页面'},new Set));draw();cards();let pending=[...batch];async function worker(){while(pending.length&&epoch===e)await load(pending.shift(),e)}await Promise.all([worker(),worker()]);if(epoch===e)draw()}

function internal(raw,base){try{let u=new URL(raw,base);if(u.origin===location.origin&&!u.username&&!u.password&&/^\/webapps\/blackboard\/(?:content\/|execute\/(?:announcement|courseMain|courseLauncher|coursePage)\b)/i.test(u.pathname))return u.href}catch{}return ''}
for(let b of root.querySelectorAll('.tabs [data-go]'))b.onclick=()=>show(b.dataset.go);openHome=()=>{dialog.showModal();linkButton?.style.setProperty('display','none','important');show('home');remember('yan');scan().catch(err=>{if(dialog.open&&!work)fallback(err)})};function mayClose(){return !work||confirm('关闭将丢失表单中未保存的内容。确认已保存草稿或核对回执？')}dialog.oncancel=e=>{e.preventDefault();leaveHome()};$('#back').onclick=leaveHome=()=>{if(mayClose()){remember('native');dialog.close()}};$('#refresh').onclick=scan;$('#more').onclick=()=>{more=!more;$('#cq').value='';cards()};$('#cq').oninput=cards;for(let i of ['#fq','#fc','#ft'])$(i).oninput=drawFiles;for(let b of root.querySelectorAll('[data-ct]'))b.onclick=()=>{ctab=b.dataset.ct;drawCourse()};$('#dlsel').onclick=batch;dialog.onclose=()=>{if(!dialog.open)linkButton?.style.setProperty('display','block','important');stop16();if(work){work.observer?.disconnect();clearTimeout(work.timer);clearTimeout(work.delay);work=null;hw.replaceChildren();resume11.hidden=true}cur=null;epoch++;controller?.abort();store.clear()};
const KINDS={作业:['task','M9 5H5v16h14V5h-4M9 3h6v4H9zM8 14l3 3 5-6'],通知:['notice','M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zM10 20q2 2 4 0'],资料:['file','M3 6h7l2 2h9v11H3zM3 11h18'],录播:['video','M3 5h18v14H3zM10 9l5 3-5 3z']};
function kind(p,k){let [t,d]=KINDS[k],s=add(p,'span','kind k-'+t,'');s.innerHTML=`<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${d}"/></svg>`;add(s,'span','',k);return s}
function badge(due){let n=days(due);if(n===null)return ['截止见原站',''];if(n<0)return ['已截止',''];if(n===0)return ['今天截止','soon'];if(n===1)return ['明天截止','soon'];return [n+' 天后截止','']}
function md(s){return s?`${+s.slice(5,7)}月${+s.slice(8,10)}日`:''}
function taskRow(box,x){let a=add(box,'a','row','');a.href=x.href;a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();openWork(x)};kind(a,'作业');let t=add(a,'div','tx','');add(t,'b','',x.title);add(t,'small','',(view==='course'?'':x.name+' · ')+(x.due?'截止 '+md(x.due)+(x.due.length>10?' '+x.due.slice(11):''):'截止时间见原站'));if(x.reason){add(t,'small','checkNote',x.reason);add(a,'span','chip soon','待核对');return}let [w,c]=badge(x.due);add(a,'span','chip '+c,w)}
function newsRow(box,x){let a=add(box,'a','row','');a.href=x.href;kind(a,'通知');let t=add(a,'div','tx','');add(t,'b','',x.title);if(view!=='course')add(t,'small','',x.name);add(a,'span','date',md(x.when))}
let sel=new Set;
function fileRow(box,x,ck){let r=add(box,'div','row'+(ck?' ckrow':''),'');if(ck){let l=add(r,'label','ck',''),i=add(l,'input','','');i.type='checkbox';i.checked=sel.has(x.href);i.onchange=()=>{i.checked?sel.add(x.href):sel.delete(x.href);selBar()}}
 kind(r,'资料');let t=add(r,'div','tx',''),a=add(t,'a','ti',x.title);a.href=x.href;a.target='_blank';a.rel='noopener';add(t,'small','',(view==='course'?'':x.name+' · ')+(x.item&&x.item!==x.title?x.item:x.type));
 add(r,'span','fmt',x.type);let d=add(r,'a','dl','下载');d.href=x.href;d.target='_blank';d.rel='noopener'}
let shownFiles=[];
function selBar(){let n=[...sel].filter(h=>shownFiles.some(f=>f.href===h)).length;$('#dlsel').textContent=n?`下载选中 ${n} 份`:'下载选中';$('#dlsel').disabled=!n;let all=$('#ckall');if(all){all.checked=!!shownFiles.length&&n===shownFiles.length;all.indeterminate=n>0&&n<shownFiles.length}}
function drawFiles(){let box=$('#fileList');if(!box)return;let f=allFiles(),qq=$('#fq').value.trim().toLowerCase(),fc=$('#fc'),ft=$('#ft');
 let names=[...new Set(f.map(x=>x.name))],keep=fc.dataset.want||fc.value;fc.replaceChildren();add(fc,'option','','全部课程').value='';for(let n of names)add(fc,'option','',n).value=n;fc.value=names.includes(keep)?keep:'';if(names.includes(keep))delete fc.dataset.want;
 let types=[...new Set(f.map(x=>x.type))],kt=ft.value;ft.replaceChildren();add(ft,'option','','全部格式').value='';for(let t of types)add(ft,'option','',t).value=t;ft.value=types.includes(kt)?kt:'';
 shownFiles=f.filter(x=>(!fc.value||x.name===fc.value)&&(!ft.value||x.type===ft.value)&&(x.title+' '+x.item).toLowerCase().includes(qq));
 $('#fcount').textContent=`共 ${shownFiles.length} 份资料`+(shownFiles.length!==f.length?`（全部 ${f.length}）`:'');
 box.replaceChildren();let h=add(box,'div','row lh',''),l=add(h,'label','ck',''),i=add(l,'input','','');i.type='checkbox';i.id='ckall';i.onchange=()=>{for(let x of shownFiles)i.checked?sel.add(x.href):sel.delete(x.href);drawFiles()};add(h,'span','kind blank','');add(h,'span','tx','资料 / 课程');add(h,'span','fmt','格式');add(h,'span','dl blank','');
 if(!shownFiles.length)add(box,'div','empty muted',store.size?(f.length?'没有符合条件的资料':'没有读到课件，可能这门课的资料栏目名不常见'):'正在读取…');for(let x of shownFiles)fileRow(box,x,true);selBar()}
async function batch(){let list=shownFiles.filter(x=>sel.has(x.href)),ok=0,manual=[];$('#dlsel').disabled=true;
 for(let [k,x] of list.entries()){$('#dlmsg').textContent=`正在下载 ${k+1}/${list.length}…`;
  try{let r=await fetch(x.href,{credentials:'include'});if(!r.ok||/text\/html/i.test(r.headers.get("content-type")||""))throw 0;let b=await r.blob(),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=x.title;root.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);ok++}catch{manual.push(x)}
  await new Promise(r=>setTimeout(r,350))}
 $('#dlmsg').textContent=`已发起下载 ${ok} 份`+(manual.length?`，${manual.length} 份要单独点「下载」：${manual.map(x=>x.title).join('、')}`:'');selBar()}
const rp16=new Map, watch16=new Map;let filter16={}, playing16=null,clean16=()=>{};
add(root,'style','',`.ck16{color:#776a70;font-size:13px;margin:14px 0}.ck16 summary{cursor:pointer}.ck16 .line{margin:6px 0}.ck16 a{flex:1}.card a{position:relative;padding-right:96px}.card .risk16{position:absolute;right:14px;top:14px;color:#885710;background:#fff4dc;border-radius:7px;padding:2px 6px;font-size:11px}#msg .audit{color:#665e62;border:1px solid #e4dadc;border-radius:12px}.audit details details{padding-left:14px}.audit details details summary,.audit details a{color:#605962}.audit details a{display:inline-block;margin-right:12px;text-decoration:underline;text-underline-offset:3px}#replayList{padding-bottom:36px}#replayList .row{cursor:pointer}#replayList .row:hover,.resume16,.rpOn{background:#fbf6f7}#replayList .row button{margin:0}#replayList .row .wine{background:#8c1d2c;color:white}#replayList progress{accent-color:#8c1d2c;height:6px;width:100%}.watch16{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:24px;align-items:start}.watch16>div{min-width:0}.screen16{display:block;width:100%;border:0;aspect-ratio:16/9;background:#1e1a1b;border-radius:14px}.wl16{max-height:66vh;overflow:auto;position:sticky;top:85px}.wl16 .row,.resume16 .hd{padding:12px 14px!important;margin:0}.wl16 .row b{font-size:13px}.wl16 em{background:#def2f7;color:#176b80;font:600 12px system-ui;padding:6px;border-radius:7px}.nav16{display:grid;grid-template-columns:1fr 1fr;gap:10px}.nav16 button{text-align:left;font-size:13px;overflow-wrap:anywhere}.nav16 button+button{text-align:right}.nav16 button:disabled{opacity:.55}#replayList .rp16tools{margin:15px 0;display:grid;grid-template-columns:1.5fr 1.1fr 1.6fr 1.1fr 1fr}#replayList .rp16tools>*{width:100%;min-width:0;text-overflow:ellipsis}#replayList>.line{gap:12px}@media(max-width:920px){#replayList .rp16tools{grid-template-columns:repeat(2,minmax(0,1fr))}#rpq16{grid-column:1/-1}}.rp16tools select{min-width:0;flex:1 1 auto}#replayList .line{font-size:13px}#replayList .line a{color:#8c1d2c;margin-left:auto}@media(max-width:860px){.watch16{grid-template-columns:1fr}.wl16{position:static;max-height:none}#replayList .row{gap:8px;padding:12px}.rp16tools input{flex-basis:100%}.screen16:is(iframe){min-height:300px}}`);
function liveOf(c){return (c.menu||[]).filter(m=>/录播|回放|视频|直播|实录|recording|replay/i.test(m.label)).sort((a,b)=>Number(/录播|回放/.test(b.label))-Number(/录播|回放/.test(a.label)))[0]}
function rpURL(raw,base,listing=false){try{if(!raw||/^\s*(#|javascript:)/i.test(raw))return '';let u=new URL(raw,base);if(u.origin!==location.origin||u.username||u.password||!/^\/(webapps|bbcswebdav)\//i.test(u.pathname)||/delete|remove|submit|update|create|logout|save|edit|manage|publish|cancel|markread|download|modify/i.test(u.href))return '';if(listing&&!safeURL(u.href,base)&&!/(?:replay|video|recording|playback|vod)/i.test(u.pathname))return '';return u.href}catch{return ''}}
function extract16(d,url,c,o){let next='';const scope=d.querySelector('#listContainer,#content_listContainer,main,#contentPanel')||d;
for(let a of q(scope,'a[href],video[src],video source[src]')){if(a.closest('#courseMenuPalette,header,nav,#courseMenuPalette_contents'))continue;let h=rpURL(a.getAttribute('href')||a.getAttribute('src'),url),t=text(a)||a.title||'';if(!h&&a.tagName==='A'){let raw=(a.getAttribute('onclick')||a.getAttribute('href')||'').match(/(?:window\.open\s*\(|(?:window\.)?location(?:\.href)?\s*=)\s*['"]([^'"]+)['"]/i);if(raw)h=rpURL(raw[1],url)}if(!h||h===url)continue;
if(/^(下一页|下页|next|›|»)/i.test(t)||a.rel==='next'){if(new URL(h).pathname===new URL(url).pathname)next=entry161(h)?'':rpURL(h,url,true);continue}
if(/^(首页|尾页|上一页|上页|末页|返回|共\d+页|\d+)$/.test(t)||a.closest('.pagination,.paging,.pageNav'))continue;
let row=a.closest('tr,li,.item,.record,.video-item')||a.parentElement,desc=text(row),media=/\.(mp4|webm|m4v)(\?|$)/i.test(h)||a.tagName!=='A';if(!media&&!(/播放|观看|回看|回放|点播|play|watch|viewvideo/i.test(t+' '+h)||(/video|recording|replay/i.test(h)&&/20\d\d|第.+讲/.test(desc))))continue;
let m=desc.match(/(20\d\d)[年./-](\d{1,2})[月./-](\d{1,2})/),date=m?[m[1],m[2].padStart(2,'0'),m[3].padStart(2,'0')].join('-'):'';
let title=text(row.querySelector('.title,h3,h4,strong,[data-title]'))||(/^(点击|在线|立即)?(播放|观看|回放|查看|play|watch)(视频|录播)?$/i.test(t)||!t?desc.replace(/(点击)?播放|立即观看/g,'').trim():t)||'课堂录播';let id=c.href+'|'+h;if(!o.rows.some(r=>r.id===id))o.rows.push({c,id,h,title:title.slice(0,100),date,media,n:o.rows.length+1})}return next}
function launch162(u){return u.origin===location.origin&&u.pathname==='/webapps/blackboard/content/launchLink.jsp'}
function entry161(h){let u=new URL(h),p=u.pathname;if(u.origin!==location.origin)return '站外入口，需在原站打开';if(!p.startsWith('/webapps/'))return '非教学网应用路径';if(!rpURL(h,location.href))return '非只读链接';if(launch162(u)){for(let [k,v] of u.searchParams){if(/^(submit|start|delete|remove|save|create|begin|newAttempt|resume|markRead|doSubmit|confirm|reset|upload)$/i.test(k))return '含操作参数，请从原站打开';if(!/^(method|action|cmd|operation|mode)$/i.test(k))continue;if(/^(?:|cpview|view|read|list|display|show|launch|launchLink|browse|viewContent|viewLink|viewAnnouncements|listContent|listAnnouncements|student|preview|course|content|viewCourse|viewList|listAll|viewAll|open|access|default|normal|viewGrades|viewAttempts|listAttempts|viewGradebook|viewRecordings|listRecordings)$/i.test(v))continue;let hit=v.match(/delete|remove|save|edit|modify|post|submit|grade|write|add|publish|reset|begin|attempt|enroll|confirm|upload|create|update|cancel|markread/i);return '需原站确认 · '+k+' / '+(hit?hit[0]+(v.length===hit[0].length?'（完整）':'（部分匹配）'):'其他模式')}return ''}if([...u.searchParams].some(([k,v])=>/^(method|action|cmd|operation|mode)$/i.test(k)&&!/^(list\w*|view\w*|display|show\w*|read|browse|launch|search|index|)$/i.test(v)))return '入口操作待确认';if(rpURL(h,location.href,true)||/\/(?:list\w*|index|view|showList|browse|courseList|recordList|vod|replay|playback|record|recordings?|lecture|kclb|lub[o0])(?:\.do|\.jsp|\.action|\.html?)?\/?$/i.test(p))return '';return '入口路径未适配'}
function path161(h){let u=new URL(h);return (u.origin===location.origin?'本站':'站外')+u.pathname.split('/').map(x=>/^[a-zA-Z][a-zA-Z_.-]{0,34}$/.test(x)?x:x?'…':'').join('/')}
function check161(d,u){let scope=d.querySelector('#listContainer,#content_listContainer')||d,as=q(scope,'a');return `${path161(u)} · 行 ${q(scope,'tr').length} / 链接 ${as.length} / 脚本 ${as.filter(a=>a.hasAttribute('onclick')||/^javascript:/i.test(a.getAttribute('href'))).length} / 内嵌 ${q(d,'iframe').length}`}
function jump162(d,u,o,seen){let targets=q(d,'iframe[src],frame[src],meta[http-equiv="refresh" i],a[href]').filter(e=>e.tagName!=='A'||/点击进入|进入录播|点击这里|click here|打开录播|继续访问/i.test(text(e)));for(let e of targets){let raw=e.getAttribute('src')||e.getAttribute('href')||e.content?.match(/url\s*=\s*['"]?([^'";]+)/i)?.[1];if(!raw||/^(about:|javascript:|#)/i.test(raw))continue;try{let v=new URL(raw,u);if(!/^https?:$/.test(v.protocol)||seen.has(v.href))continue;if(v.origin!==location.origin){if(v.hostname.endsWith('.pku.edu.cn'))o.tip='录播在 '+v.hostname+'，请打开原站';else o.tip='录播页跨站，请打开原站';continue}if(!entry161(v.href))return v.href;o.info+=' · 内页 '+path161(v.href)}catch{}}if(d.querySelector('form[method="post" i]'))o.tip||='需原站完成跳转';return ''}
// 0.16.5 录播：教学网「课堂实录」真实列表页是同站的 bb-streammedia-hqy-BBLEARN/videoList.action，
// 表格由页面脚本渲染，所以放进隐藏 iframe 让它自己跑完，再从渲染好的表格读课次。
const RP165='/webapps/bb-streammedia-hqy-BBLEARN/videoList.action';
function cid165(c,href){for(let h of [href,c.href]){try{let u=new URL(h,location.href);for(let k of ['course_id','id','key'])if(/^_\d+_\d+$/.test(u.searchParams.get(k)||''))return u.searchParams.get(k);let m=decodeURIComponent(u.href).match(/course_id=(_\d+_\d+)/);if(m)return m[1]}catch{}}return ''}
function listURL165(c,href){let u;try{u=new URL(href,location.href)}catch{}if(u&&u.origin===location.origin&&u.pathname===RP165)return u.href;let id=cid165(c,href);return id?location.origin+RP165+'?course_id='+encodeURIComponent(id)+'&mode=view':''}
function frame165(url,ms=20000){return new Promise((ok,no)=>{let f=document.createElement('iframe');f.style.cssText='position:fixed;left:-9999px;top:0;width:1200px;height:900px;visibility:hidden';f.setAttribute('aria-hidden','true');let t0=Date.now(),iv;const end=(e,v)=>{clearInterval(iv);if(e){f.remove();no(e)}else ok([v,f])};f.onload=()=>{clearInterval(iv);iv=setInterval(()=>{let d;try{d=f.contentDocument}catch{return end(Error('cross'))}if(!d)return;if(!f.contentWindow.location.pathname.startsWith('/webapps/'))return end(Error('cross'));let rows=rows165(d);let info=text(d.querySelector('.dataTables_info,[id$=_info]'));if(rows.length&&Date.now()-t0>800||/没有|无数据|no data|0 项/i.test(info)||Date.now()-t0>ms)end(null,d)},300)};setTimeout(()=>{if(!f.contentDocument?.body)end(Error('timeout'))},ms+2000);f.src=url;document.body.append(f)})}
function rows165(d){let out=[];for(let tr of q(d,'tr')){let a=q(tr,'a').find(x=>/^\s*(观看|播放|回看|play|watch)\s*$/i.test(text(x)));if(!a)continue;let tds=q(tr,'td');if(tds.length<2)continue;out.push({tr,a,cells:tds.map(text)})}return out}
async function read16(c,href){let o={rows:[],msg:'正在读取…',busy:true};rp16.set(c.href,o);await Promise.resolve();let f;try{let url=listURL165(c,href);if(!url){o.msg='没找到课程编号，请从原站打开';return}o.info=path161(url);let d,stage='fetch';try{let [fd]=await page(url);if(rows165(fd).length){f={remove(){},contentWindow:{location:{href:url}},contentDocument:fd};d=fd}}catch(e){o.err='直接读取：'+(e.name||'')+' '+(e.message||'')}if(!d){stage='iframe';try{[d,f]=await frame165(url)}catch(e){let L;try{L=new URL(href,location.href)}catch{}if(!L||!launch162(L))throw e;stage='launch';[d,f]=await frame165(L.href)}}if(rp16.get(c.href)!==o)return;if(!rows165(d).length&&stage!=='fetch'){let L;try{L=new URL(href,location.href)}catch{}if(L&&launch162(L)){f.remove();[d,f]=await frame165(L.href)}}url=f.contentWindow.location.href;if(stage!=='fetch')try{let w=f.contentWindow,$j=w.jQuery;if($j&&$j.fn.dataTable){$j('table').each(function(){try{let t=$j(this).DataTable();t.page.len(-1).draw()}catch{}})}}catch{}if(stage!=='fetch')await new Promise(r=>setTimeout(r,500));let rs=rows165(f.contentDocument);for(let i=0;i<rs.length;i++){let x=rs[i];let raw=x.a.getAttribute('href')||'',h='';try{if(raw&&!/^\s*(#|javascript:)/i.test(raw)){let u=new URL(raw,url);if(u.origin===location.origin)h=u.href}}catch{}let m=x.cells.join(' ').match(/(20\d\d)[年./-](\d{1,2})[月./-](\d{1,2})/),date=m?[m[1],m[2].padStart(2,'0'),m[3].padStart(2,'0')].join('-'):'';let lab=v=>{v=String(v||'').trim();if(/^\s*(教师|主讲|老师|地点|教室|操作|时长)\s*[:：]/.test(v))return '';return v.replace(/^\s*(名称|标题|课次|主题|时间|日期)\s*[:：]\s*/,'').trim()},title=x.cells.slice(0,-1).map(lab).find(v=>v&&v.length>1&&!/^20\d\d[-年./]\d{1,2}[-月./]\d{1,2}[日]?(\s+\d{1,2}:\d\d(:\d\d)?)?$/.test(v)&&!/^(观看|播放)$/.test(v))||(date?date+' 课堂录播':'课堂录播 '+(i+1));let id=c.href+'|'+(h||title+'|'+date);if(!o.rows.some(r=>r.id===id))o.rows.push({c,id,h:h||url,list:url,click:!h,key:x.cells.join('|'),title:title.slice(0,100),teacher:x.cells[2]||'',date,media:/\.(mp4|webm|m4v)(\?|$)/i.test(h),n:o.rows.length+1})}let info=text(f.contentDocument.querySelector('.dataTables_info,[id$=_info]')),tot=info.match(/(\d+)\s*项/);o.msg=o.rows.length?(tot&&+tot[1]>o.rows.length?'分页未读完（原站共 '+tot[1]+' 项）':''):'这门课的课堂实录里还没有课次';o.info=path161(url)+' · '+o.rows.length+' 讲 · '+(typeof stage==='string'?stage:'')}catch(err){o.info=(o.info||'')+' · 出错：'+(err.name||'')+' '+String(err.message||err).slice(0,80)+(o.err?' · '+o.err:'');o.msg=err.message==='cross'?'录播页跳到了站外，请在原站打开':err.message==='timeout'?'读取超时，可点重试':'未取得录播列表（'+(err.name||'')+' '+String(err.message||err).slice(0,60)+(o.err?' / '+o.err.slice(0,60):'')+'）'}finally{f?.remove();o.busy=false;if(rp16.get(c.href)===o){pump175();feedHome(allNews());drawNews();drawReplays()}}}
function state16(r){if(watch16.has(r.id))return watch16.get(r.id);try{return JSON.parse(localStorage.getItem(key16(r)))||{}}catch{return {}}}
function key16(r){let n=17;for(let ch of r.id)n=(Math.imul(n,31)+ch.charCodeAt(0))>>>0;return 'yzx16-progress:'+n}
function status16(r){let s=state16(r);return s.done?'已看完':s.pos?'看了一半':'没看过'}
function stamp16(x){return Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0')}
function ext16(p,h,t){let a=add(p,'a','',t+' ↗');a.href=h;a.target='_blank';a.rel='noopener';return a}
function row16(p,r,resume=false,index=0){let d=add(p,'div','row'+(playing16===r?' rpOn':''),'');if(index)add(d,'em','',index);else kind(d,'录播');let tx=add(d,'div','tx',''),w=state16(r);add(tx,'b','',r.title);add(tx,'small','',[!index&&r.c.name,r.date,w.pos&&!w.done&&'看到 '+stamp16(w.pos)].filter(Boolean).join(' · '));if(w.pos&&w.len&&!w.done){let b=add(tx,'progress','','');b.max=w.len;b.value=w.pos}add(d,'span',resume?'wine chip':'chip',resume?'继续观看':playing16===r?'正在看':status16(r));d.tabIndex=0;d.role='button';d.onclick=()=>play16(r);d.onkeydown=e=>{if(e.key==='Enter')d.click()}}
function drawReplays(){if(view!=='replays'||playing16)return;let p=$('#replayList'),focus=root.activeElement?.id==='rpq16',caret=focus?root.activeElement.selectionStart:0;p.replaceChildren();let f=filter16,cs=list.filter(c=>c.current||rp16.has(c.href)||c.href===f.course),sources=cs.filter(c=>liveOf(c));
for(let c of sources){if([...rp16.values()].filter(x=>x.busy).length>=2)break;if(!rp16.has(c.href)&&!c.busy)read16(c,liveOf(c).href)}
let rows=cs.flatMap(c=>rp16.get(c.href)?.rows||[]),latest=rows.filter(r=>status16(r)==='看了一半'&&(!f.course||r.c.href===f.course)).sort((a,b)=>state16(b).at-state16(a).at)[0];if(latest){let d=add(p,'div','box resume16','');add(d,'b','hd','继续观看');row16(d,latest,true)}
let tools=add(p,'div','box tools rp16tools',''),input=add(tools,'input','','');input.type='search';input.placeholder='搜索课次主题或课程名';input.id='rpq16';input.value=f.q||'';input.oninput=()=>{f.q=input.value;drawReplays()};if(focus){input.focus({preventScroll:true});input.setSelectionRange(caret,caret)}
function sel16(k,label,opts){let s=add(tools,'select','','');s.ariaLabel=label;for(let [id,l] of [['',label],...opts])s.add(new Option(l,id));s.value=f[k]||'';s.onchange=()=>{f[k]=s.value;if(k==='term')f.course='';if(k==='course'&&f.course){let c=list.find(x=>x.href===f.course);if(c&&!c.current&&!c.busy&&!store.has(c.href))load(c,epoch)}drawReplays()}}
sel16('term','全部学期',[...new Set(list.map(c=>c.term).filter(Boolean))].sort().reverse().map(t=>[t,'20'+t.slice(0,2)+' 学年第'+t.slice(-1)+'学期']));sel16('course','全部课程',list.filter(c=>!f.term||c.term===f.term).map(c=>[c.href,c.name]));sel16('st','全部观看状态',['没看过','看了一半','已看完'].map(x=>[x,x]));sel16('sort','最新在上',[['asc','最早在上']]);
let out=rows.filter(r=>(!f.term||r.c.term===f.term)&&(!f.course||r.c.href===f.course)&&(!f.st||f.st===status16(r))&&(r.title+r.c.name).toLowerCase().includes((f.q||'').toLowerCase())).sort((a,b)=>(f.sort?1:-1)*a.date.localeCompare(b.date));let line=add(p,'div','line muted','');add(line,'b','',`已识别 ${out.length} 讲 · 仅统计已读课次`);add(line,'button','pill','清空筛选').onclick=()=>{filter16={};drawReplays()};let month,box;for(let r of out){let m=r.date.slice(0,7)||'日期待核对';if(m!==month){month=m;add(p,'h2','',m);box=add(p,'div','box','')}row16(box,r)}
if(!out.length)add(p,'div','box empty muted',!list.length?'请从教学网首页打开燕知行':cs.some(c=>c.busy||rp16.get(c.href)?.busy)?'正在读取录播…':f.term&&!f.course&&!cs.some(c=>c.term===f.term)?'选择一门历史课程后读取录播。':rows.length?'没有符合筛选条件的课次。':'尚未读到课次，不代表没有录播。可从下方打开原站查看。');let det=add(p,'details','ck16','');det.open=!out.length;add(det,'summary','','读取情况与原站入口');let sample=cs.find(c=>(!f.course||c.href===f.course)&&rp16.get(c.href)?.info&&!rp16.get(c.href).rows.length);if(sample){let o=rp16.get(sample.href);add(det,'small','',sample.name+' · '+o.info)}let visible=cs.filter(c=>(!f.course||f.course===c.href)&&(!f.term||c.term===f.term));let same=visible.length>1&&visible.every(c=>rp16.get(c.href)?.msg&&rp16.get(c.href).msg===rp16.get(visible[0].href).msg&&!rp16.get(c.href).busy);if(same)add(det,'small','',visible.length+' 门课 · '+rp16.get(visible[0].href).msg);for(let c of visible){let li=add(det,'div','line',''),o=rp16.get(c.href),lv=liveOf(c);add(li,'span','',same?c.name:c.name+' · '+(o?o.msg||o.rows.length+' 讲':c.busy||!c.state?'正在读取…':lv?'等待读取':'未识别录播入口'));if(o?.msg&&!o.busy&&lv)add(li,'button','pill','重试').onclick=()=>{rp16.delete(c.href);drawReplays()};ext16(li,lv?.href||c.href,lv?'原站录播':'原课程页')}}
function stop16(){clean16();clean16=()=>{};playing16=null;$('#replayList').replaceChildren();$('[data-view=replays] .ph').hidden=false}
function play16(r,autoStart=false){stop16();playing16=r;dialog.scrollTop=0;$('[data-view=replays] .ph').hidden=true;let p=$('#replayList'),all=[...rp16.get(r.c.href).rows].sort((a,b)=>a.date.localeCompare(b.date)||a.n-b.n),i=all.indexOf(r),next=all[i+1];add(p,'button','more','← 课程录播').onclick=()=>{stop16();drawReplays()};ph(p,r.title,[r.c.name,r.date].filter(Boolean).join(' · '));let grid=add(p,'div','watch16',''),main=add(grid,'div','',''),screen=add(main,r.media?'video':'iframe','screen16',''),msg=add(main,'small','','正在打开录播…'),bar=add(main,'div','line',''),label=add(bar,'label','',''),auto=add(label,'input','','');auto.type='checkbox';auto.checked=true;try{auto.checked=localStorage.getItem('yzx16-auto')!=='0'}catch{}label.append(' 自动连播');let speed=add(bar,'select','','');speed.ariaLabel='倍速';for(let v of [1,1.25,1.5,2])speed.add(new Option(v+'×',v));let mark=add(bar,'button','pill',''),nav=add(main,'div','nav16',''),side=add(grid,'div','box wl16',''),v=null,w=state16(r),timer,interval,last=0;ext16(bar,r.h,'教学网打开');for(let [x,title] of [[all[i-1],'← 上一讲'],[next,'下一讲 →']]){let b=add(nav,'button','box',title);b.disabled=!x;if(x){add(b,'small','',x.title);b.onclick=()=>play16(x)}}
function paint(){mark.textContent=w.done?'标为未看完':'标为看完';side.replaceChildren();add(side,'b','row',`本课课次 · ${all.length} 讲 · 已看完 ${all.filter(x=>status16(x)==='已看完').length}`);all.forEach((x,j)=>row16(side,x,false,j+1))}
function save(){w.at=Date.now();watch16.set(r.id,w);try{localStorage.setItem(key16(r),JSON.stringify(w))}catch{msg.textContent='无法写入本机，进度只保留至本页关闭'}}
function progress(){if(v&&v.currentTime>0&&Number.isFinite(v.duration)&&!w.done){w.pos=v.currentTime;w.len=v.duration;save()}}
mark.onclick=()=>{w.done=!w.done;if(!w.done)w.pos=0;save();paint()};auto.onchange=()=>{try{localStorage.setItem('yzx16-auto',auto.checked?'1':'0')}catch{}if(!auto.checked){clearTimeout(timer);msg.textContent='已关闭自动连播'}};speed.disabled=auto.disabled=true;speed.onchange=()=>{if(v)v.playbackRate=Number(speed.value)};paint();
function bind(video){if(v===video)return;v=video;clearInterval(interval);speed.disabled=auto.disabled=false;msg.textContent='进度保存在本机，不代表教学网考勤。';function init(){if(playing16!==r)return;if(!w.done&&w.pos&&w.pos<v.duration){v.currentTime=w.pos;let target=w.pos;setTimeout(()=>{if(playing16===r&&v.currentTime+1<target)msg.textContent='当前视频未能自动定位，上次看到 '+stamp16(target)},1200)}if(autoStart)v.play().catch(()=>msg.textContent='浏览器未允许自动播放，请点播放。')}
if(v.readyState)init();else v.addEventListener('loadedmetadata',init,{once:true});v.addEventListener('timeupdate',()=>{if(playing16===r&&Date.now()-last>3000){last=Date.now();progress()}});v.addEventListener('pause',()=>{if(playing16===r)progress()});v.addEventListener('play',()=>clearTimeout(timer));v.addEventListener('error',()=>msg.textContent='视频未能加载，请在教学网打开。');v.addEventListener('ended',()=>{if(playing16!==r)return;w.done=true;save();paint();if(next&&auto.checked){msg.textContent='3 秒后播放下一讲，关闭自动连播可取消。';timer=setTimeout(()=>{if(playing16===r&&auto.checked)play16(next,true)},3000)}})}
clean16=()=>{clearTimeout(timer);clearInterval(interval);progress();v?.pause();screen.remove()};if(r.media){screen.controls=true;screen.playsInline=true;bind(screen)}else{screen.allowFullscreen=true;screen.title=r.title;let tries=0;interval=setInterval(()=>{if(++tries===20)msg.textContent='未连接到视频控件，若画面空白请在教学网打开。';if(tries>100)clearInterval(interval);try{let d=screen.contentDocument,video=d?.querySelector('video');if(!video&&d)for(let f of d.querySelectorAll('iframe')){video=f.contentDocument?.querySelector('video');if(video)break}if(video)bind(video)}catch{}},350)}if(r.click&&!r.media){screen.addEventListener('load',function go(){let w,d;try{w=screen.contentWindow;d=screen.contentDocument}catch{return}if(!d||w.location.href.split('#')[0]!==r.list.split('#')[0])return;screen.removeEventListener('load',go);try{w.open=(u)=>{if(u)w.location.href=new URL(u,w.location.href).href;return w}}catch{}let n=0,iv=setInterval(()=>{let x=rows165(d).find(x=>x.cells.join('|')===r.key);if(x){clearInterval(iv);x.a.removeAttribute('target');x.a.click()}else if(++n>40){clearInterval(iv);msg.textContent='没在原站列表里找到这一讲，请点「教学网打开」。'}},300)});screen.src=r.list}else screen.src=r.h;
const FIT='position:fixed!important;inset:0!important;left:0!important;top:0!important;width:100vw!important;height:100vh!important;max-width:none!important;max-height:none!important;min-width:0!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;transform:none!important;z-index:2147483647!important;background:#000!important;object-fit:contain!important';
function fill(d,el){try{if(el.dataset.yzxFit)return;el.dataset.yzxFit=1;el.style.cssText+=';'+FIT;d.documentElement.style.cssText+=';overflow:hidden!important';d.body.style.cssText+=';overflow:hidden!important;background:#000!important'}catch{}}
function deep(d,lv){if(!d||lv>5)return null;let vid=[...d.querySelectorAll('video')].sort((a,b)=>b.clientWidth*b.clientHeight-a.clientWidth*a.clientHeight)[0];if(vid){fill(d,vid);return vid}let fr=[...d.querySelectorAll('iframe,frame,embed,object')].filter(e=>e.clientWidth>200&&e.clientHeight>120).sort((a,b)=>b.clientWidth*b.clientHeight-a.clientWidth*a.clientHeight)[0];if(!fr)return null;let inner=null;try{inner=fr.contentDocument}catch{}let found=inner&&inner.body?deep(inner,lv+1):null;if(found||!inner||lv>0||fr.clientWidth*fr.clientHeight>d.documentElement.clientWidth*d.documentElement.clientHeight*.3)fill(d,fr);return found}
let fitN=0,fitIv=setInterval(()=>{if(playing16!==r||++fitN>80){clearInterval(fitIv);return}let d;try{d=screen.contentDocument}catch{return}if(!d||!d.body)return;try{if(r.click&&screen.contentWindow.location.href.split('#')[0]===r.list.split('#')[0])return}catch{return}let vid=deep(d,0);if(vid){bind(vid);if(fitN>6)clearInterval(fitIv)}else if(fitN>=8){clearInterval(fitIv);shrink()}},400);
function shrink(){if(screen.dataset.shrunk)return;screen.dataset.shrunk=1;const VW=1280,VH=800;let host=screen.parentElement,box=document.createElement('div');box.style.cssText='width:100%;aspect-ratio:16/10;border-radius:14px;background:#000';host.style.position='relative';screen.after(box);screen.style.cssText='position:absolute;left:0;top:0;width:'+VW+'px;height:'+VH+'px;border:0;border-radius:0;aspect-ratio:auto;transform-origin:0 0;max-width:none;background:#000';const fit=()=>{let k=box.clientWidth/VW;screen.style.top=box.offsetTop+'px';screen.style.left=box.offsetLeft+'px';screen.style.transform='scale('+k+')'};fit();let ro=new ResizeObserver(fit);ro.observe(box);let c0=clean16;clean16=()=>{ro.disconnect();box.remove();c0()};msg.textContent='这一讲用的是教学网自带的播放器，倍速请用播放器里的按钮；观看进度由教学网记录。'}let oldClean=clean16;clean16=()=>{clearInterval(fitIv);oldClean()}}
// On a native recording page offer a local, content-free structure check.
if(/replay|recording|video|playback/i.test(location.pathname)||document.querySelector('video,#listContainer a[href*="video" i],#listContainer a[href*="replay" i]')){
 const btn=add(root,'button','pill','录播结构检查');btn.style.cssText='position:fixed;bottom:78px;right:16px;background:white;z-index:2147483644;font:13px system-ui;box-shadow:0 2px 10px #0002';btn.onclick=()=>{let info={rows:[]};extract16(document,location.href,{href:'test'},info);const cats={};for(let a of q(document,'#listContainer a,a[href*="video" i],a[href*="replay" i],a[href*="recording" i]')){let raw=a.getAttribute('href')||'',path='';try{path=new URL(raw,location.href).pathname}catch{}let key=[a.closest('tr')?'tr':a.closest('li')?'li':'other',/^javascript:|^#|^$/i.test(raw)?'script':rpURL(raw,location.href)?'local':'other',/play|watch/i.test(path)?'play':/list/i.test(path)?'list':'other',/播放|回看|观看/.test(text(a))?'播放':'其他',a.hasAttribute('onclick')?'click':''].join('/');cats[key]=(cats[key]||0)+1}alert('录播结构检查（仅统计，不上传）\n'+[...location.pathname.matchAll(/video|replay|recording|playback|list|watch|play/ig)].map(m=>m[0]).join('/')+'\n识别 '+info.rows.length+' 项，视频 '+q(document,'video').length+'，内嵌页 '+q(document,'iframe').length+'，表格行 '+q(document,'#listContainer tr').length+'\n'+Object.entries(cats).map(x=>x.join('：')).join('\n'))}}

function ph(p,h,s){let d=add(p,'div','ph','');add(d,'h1','',h);if(s)add(d,'div','muted',s)}
function drawCourse(){if(!cur||view!=='course')return;let c=cur,s=store.get(c.href)||{tasks:[],news:[],files:[]},body=$('#cbody'),fl=s.files||[],lv=liveOf(c);
 $('#cname').textContent=c.name;$('#csub').textContent=c.term?`20${c.term.slice(0,2)}-${+c.term.slice(0,2)+1} 学年第${c.term.slice(-1)}学期`:'';
 let nav=$('#ctabs');nav.replaceChildren();for(let [k,l,n] of [['home','课程主页'],['files','本课资料',fl.length],['tasks','本课作业',s.tasks.length]]){let a=add(nav,'a',ctab===k?'on':'',l);a.href='#';if(n!==undefined)add(a,'em','',n);a.onclick=e=>{e.preventDefault();ctab=k;drawCourse();$('dialog').scrollTop=0}}
 let r=add(nav,'a','','本课录播');r.href='#';r.onclick=e=>{e.preventDefault();filter16={course:c.href,term:c.term};show('replays')};
 body.replaceChildren();let wait=c.busy||!store.get(c.href)?'正在读取…':'';
 checks16(body,[c]);if(ctab==='home'){ph(body,'课程主页','课程信息和老师发布的通知');let info=add(body,'div','box info','');add(info,'h3','','课程信息');let g=add(info,'div','grid','');
  for(let [k,v] of [['学期',$('#csub').textContent||'—'],['作业',s.tasks.length+' 项'],['资料',fl.length+' 份'],['原课程页',null]]){let d=add(g,'div','',''),sm=add(d,'small','',k);if(v===null){let a=add(d,'a','link','在教学网打开 ↗');a.href=c.href}else add(d,'b','',v)}
  let up=upcoming(s.tasks)[0];if(up){let h=add(body,'div','hd','');add(h,'h2','','最近截止');taskRow(add(body,'div','box',''),up)}
  let h=add(body,'div','hd','');add(h,'h2','','课程通知');let b=add(body,'div','box','');if(!s.news.length)add(b,'div','empty muted',wait||'未识别到公告，请核对原站');for(let x of s.news)newsRow(b,x);return}
 if(ctab==='files'){ph(body,'本课资料','老师上传的课件、阅读材料和模板');let h=add(body,'div','hd','');add(h,'span','muted',`共 ${fl.length} 份资料`);let m=add(h,'a','more','在资料库中查看 →');m.href='#';m.onclick=e=>{e.preventDefault();$('#fc').dataset.want=c.name;show('files')};
  let b=add(body,'div','box','');if(!fl.length)add(b,'div','empty muted',wait||'没有读到课件');for(let x of fl)fileRow(b,x,false);return}
 ph(body,'本课作业','点作业查看要求与提交区');let b=add(body,'div','box',''),t=[...s.tasks].sort((a,b)=>(a.due||'z').localeCompare(b.due||'z'));if(!t.length)add(b,'div','empty muted',wait||'没有读到作业');for(let x of t)taskRow(b,x)}
// One live native frame per active assignment. Never clone a form, send a submission or click a native button.
const hw=add($('main'),'section','hw','');hw.dataset.view='work';hw.hidden=true;
let work=null;
function openWork(t){
 if(work&&work.task.href===t.href){show('work');return}
 if(work&&!confirm('换到另一份作业将关闭当前表单。请先在教学网保存草稿，确认切换？'))return;
 work?.observer?.disconnect();clearTimeout(work?.timer);clearTimeout(work?.delay);const before=view,offset=dialog.scrollTop;hw.replaceChildren();const w=work={task:t,step:0,dirty:false};
 const back=add(hw,'button','hback','← 返回'+({course:'本课作业',home:'学习概览',tasks:'作业与待办'}[before]||'作业列表'));
 back.onclick=()=>{show(before);dialog.scrollTop=offset};
 const resume=$('#resume11');resume.hidden=false;resume.onclick=()=>show('work');
 add(hw,'h1','',t.title);add(hw,'div','muted',t.name);
 const tabs=add(hw,'div','steps',''),panels=[];
 const note=add(hw,'div','hwNote','正在打开教学网…');note.setAttribute('role','status');
 const actions=add(hw,'div','hActions','');const external=add(actions,'a','hlink','新标签打开原站 ↗');external.href=t.href;external.target='_blank';external.rel='noopener';
 add(actions,'small','','切换到新标签前请保存草稿。');
 function step(i){w.step=i;if(i===1&&adapter)adapter.update(adapter.mode);panels.forEach((p,k)=>{p.hidden=i!==k;tabs.children[k].classList.toggle('active',k===i)});dialog.scrollTop=0}
 for(let i=0;i<3;i++){const label=['1 看要求','2 交作业','3 查回执'][i];add(tabs,'button','stage12',label).onclick=()=>step(i);const el=add(hw,'div','hpanel','');panels.push(el)}
 const [detail,edit,result]=panels;
 function card(parent,name,body){const box=add(parent,'div','box hblock','');add(box,'b','',name);if(body)add(box,'div','htext',body);return box}
 const deadline=card(detail,'截止时间','正在核对…').lastChild;
 const req=card(detail,'作业要求','正在读取…');const files=card(detail,'作业附件','正在读取…');
 add(detail,'button','wine','下一步：准备作业 →').onclick=()=>step(1);
 
 const frame=add(edit,'iframe','native11','');frame.title='教学网原生作业表单';
 function rich(parent,src){
  const dest=add(parent,'div','rich12','');function copy(p,n){if(n.nodeType===3){p.append(n.data);return}if(n.nodeType!==1||n.matches('script,style,iframe,object,svg,template,button,input,textarea,select,[hidden],[aria-hidden=true],[contenteditable]'))return;
  let tag=n.localName;if(tag==='img'){add(p,'span','muted','[图片请查看原文]');return}
  if(tag==='table')p=add(p,'div','table12','');const block='table thead tbody tr tfoot th td caption ul ol li br hr p div h3 h4 b em i pre code sub sup'.split(' ');let el=add(p,tag==='strong'?'b':block.includes(tag)?tag:'span','','');if(tag==='td'||tag==='th'){el.colSpan=n.colSpan;el.rowSpan=n.rowSpan}for(const child of n.childNodes)copy(el,child)
  }copy(dest,src)
 }
 const guide=add(edit,'div','guide12','');edit.insertBefore(guide,frame);
 const summary12=add(guide,'div','summary12','正在识别表单…');summary12.setAttribute('role','status');
 const fileList12=add(guide,'div','fileList12','');const ops=add(guide,'div','ops12','');
 const next12=add(ops,'button','wine','核对并继续 →');const full12=add(ops,'button','hlink','查看完整原页');
 const help12=add(guide,'small','muted','');let adapter=null;
 function applyForm(d){
  if(adapter?.doc===d)return;adapter=null;frame.hidden=false;frame.style.height='';fileList12.replaceChildren();
  const label=e=>(e.tagName==='INPUT'?e.value:text(e))||e.title||e.getAttribute('aria-label')||'';
  const controls=q(d,'input[type=submit],input[type=button],button,a[role=button],a.button-1,a.button-2').filter(e=>!e.closest('[hidden],.vtbegenerated,#contentDetails,[aria-hidden=true]'));
  const submit=controls.filter(e=>/^(提交|正式提交|提交作业|submit)$/i.test(label(e).trim()));
  const draft=controls.filter(e=>/^(保存草稿|另存为草稿|保存为草稿|save draft|save as draft)$/i.test(label(e).trim()));
  const inputs=q(d,'input[type=file]:not([disabled])');const browse=controls.concat(q(d,'a,label')).filter(e=>/浏览(本地|我的|计算机|电脑)|选择文件|上传文件|附加文件|browse (local|my)|choose file/i.test(label(e))&&label(e).length<45);
  const start=inputs[0]||browse[0];const form=start?.closest('form');const accepts=submit.filter(e=>e.form===form||form?.contains(e));
  if(!form||!accepts.length||!start||!form.contains(start)){
    summary12.textContent='未识别到标准上传表单，请核对下方原页或提交历史。';next12.hidden=full12.hidden=true;help12.textContent='如已提交，请先查看记录，不要重新提交。';return}
  const style=d.createElement('style');d.head.append(style);
  const data={doc:d,mode:'pick'};adapter=data;
  function names(){return q(form,'input[type=file]').flatMap(e=>Array.from(e.files||[]).map(f=>f.name+' · '+(f.size/1024/1024).toFixed(2)+' MB'))}
  function update(mode){if(adapter!==data)return;data.mode=mode;style.textContent='';frame.hidden=false;next12.hidden=full12.hidden=false;
   const files=names();fileList12.replaceChildren();for(const name of files)add(fileList12,'div','',name);
   const review=mode==='review',full=mode==='full';
   summary12.textContent=full?'完整教学网原页':review?'提交前核对 · 尚未正式提交':files.length?'已选 '+files.length+' 个文件 · 尚未提交':'添加文件或填写正文';
   next12.textContent=review?'← 返回修改':full?'返回分步模式':'核对并继续 →';full12.hidden=full;
   help12.textContent=full?'在原页操作前请核对作业和文件。':review?'请核对课程、截止时间及原表单附件。保存草稿不算交作业；点击下方「提交」才会发给教学网。':'选择文件后，核对下方附件列表。需要时可保存草稿；下一步不会发送作业。';
   if(review){add(fileList12,'div','',t.name+' · '+t.title);add(fileList12,'div','',deadline.textContent);if(!files.length)add(fileList12,'div','checkNote','无法从选择框确认文件，请在下方核对原站附件列表或正文。')}
   if(full){frame.style.height='72vh';return}
   const css=[];function mark(n,rule){if(!n)return;const key='data-yzx-'+css.length;n.setAttribute(key,'');css.push('['+key+']{'+rule+'}')}
   const hide='display:none!important';for(const n of q(d,'#globalNavPageNavArea,#globalNavBar,#breadcrumbs,#courseMenuPalette,#courseMenuPalette_contents,#navigationPane,#pageTitleDiv,#pageTitleBar,#orientationBar,#topFrame,#contentPanelToggle,.breadcrumbs'))if(!n.contains(form)&&!n.contains(start)&&!accepts.some(b=>n.contains(b)))mark(n,hide);
   for(const n of q(form,'#contentDetails,#assignmentInstructions,.assignmentInstructions,.instructions,.field .vtbegenerated'))if(!n.querySelector('input,button,textarea,select,iframe,[contenteditable],a[href],img,video,svg')&&!n.contains(start)&&!n.closest('[role=alert]')&&text(n).length>0&&req.textContent.includes(text(n).slice(0,12)))mark(n,hide);
   for(const n of q(d,'.submitStep,#bottom_submitButtonRow,#top_submitButtonRow,.taskbuttondiv,.taskButtons,.actionBar,#contentPanel,#contentArea,#containerdiv,.container,.contentBox'))if(n.contains(start)||accepts.some(b=>n.contains(b)))mark(n,'position:static!important;inset:auto!important;float:none!important;margin:0!important;width:auto!important;max-width:100%!important;box-shadow:none!important');
   for(let n of accepts)mark(n,review?'background:#8c1d2c!important;color:white!important;font:bold 16px system-ui!important;padding:12px 28px!important;border:0!important;border-radius:10px!important;position:static!important':hide);
   for(let n of draft)mark(n,'background:#f7edef!important;color:#831b2a!important;padding:11px 18px!important;border-radius:10px!important;border:1px solid #ddc7cb!important;position:static!important');
   for(let n of browse)if(form.contains(n))mark(n,'border-radius:10px!important;color:#871d2d!important;font-weight:600!important');
   style.textContent='html,body{margin:0!important;padding:0!important;background:white!important}body{font:15px/1.65 system-ui!important}form{max-width:100%!important;margin:0!important;padding:10px!important;box-sizing:border-box}input[type=file]{max-width:100%!important}input::file-selector-button{background:#8c1d2c;color:white;border:0;border-radius:8px;padding:10px 18px;margin:8px}'+css.join('\n');
   if(!style.sheet){style.textContent='';update('full');return}
   frame.style.height='55vh';requestAnimationFrame(()=>{if(!frame.isConnected||adapter!==data||data.mode!==mode||w.step!==1)return;const anchor=review?accepts.at(-1):[...browse,...inputs].find(n=>n.getClientRects().length);if(anchor)d.defaultView.scrollTo(0,Math.max(0,anchor.getBoundingClientRect().top+d.defaultView.scrollY-(review?frame.clientHeight-100:90)))})
  }
  data.update=update;next12.onclick=()=>update(data.mode==='pick'?'review':'pick');full12.onclick=()=>update('full');
  d.addEventListener('change',e=>{if(e.target.type==='file'&&adapter===data)update('pick')},true);
  form.addEventListener('click',e=>{if(adapter===data&&data.mode==='pick'&&accepts.some(n=>n===e.target||n.contains(e.target))){e.preventDefault();e.stopImmediatePropagation();update('review')}},true);
  form.addEventListener('submit',e=>{if(adapter===data&&data.mode==='pick'&&!draft.includes(e.submitter)){e.preventDefault();e.stopImmediatePropagation();update('review')}},true);
  update('pick')
 }

 const receipt=card(result,'提交结果','');const reports=add(result,'div','','');
 add(result,'button','wine','返回教学网原页核实').onclick=()=>step(1);
 const refresh=add(result,'button','hlink','重新检查当前回执');refresh.onclick=()=>read(false);
 function report(head,body,lines=[]){receipt.replaceChildren();add(receipt,'b','',head);add(receipt,'div','htext',body);reports.replaceChildren();if(lines.length)card(reports,'原站记录',lines.join('\n'))}
 const pending=()=>report('尚未确认提交','没有读到可验证的成功回执。选择文件、保存草稿或点过提交都不代表提交成功。请查看原站提交历史。');pending();
 function fallback(msg){note.textContent=msg;deadline.textContent=t.due?'列表显示 '+t.due+' · 详情待核对':'请查看原站';req.replaceChildren();add(req,'b','','作业要求');add(req,'div','htext','无法可靠提取，请用上方原站入口查看完整要求。');files.hidden=true;pending()}
 function read(auto){if(work!==w)return;let d,u;
 try{d=frame.contentDocument;u=frame.contentWindow.location.href;if(!d||u==='about:blank'||!d.body||!text(d.body)||d.querySelector('input[type=password],#loginForm'))throw Error();const url=new URL(u);if(url.origin!==location.origin||!/^\/webapps\/(assignment\/|blackboard\/execute\/(?:reviewAssignment|viewAssignment))/i.test(url.pathname))throw Error();for(const k of ['course_id','content_id','assignment_id']){let from=new URL(t.href).searchParams.get(k),to=url.searchParams.get(k);if(from&&to&&from!==to)throw Error()}}
 catch{fallback('原页未能嵌入、已跳转或登录失效，请在新标签打开原站核实。');return}
 const clean=el=>{const c=el.cloneNode(true);q(c,'script,style,noscript,textarea,input,select,button,[contenteditable],.vtbegenerated iframe,[hidden],[aria-hidden="true"]').forEach(n=>n.remove());q(c,'br,p,li,div,tr,h2,h3').forEach(n=>n.append('\n'));return c.textContent.replace(/[ \t]+/g,' ').replace(/\n\s*\n/g,'\n').trim()};
 const visible=n=>{if(n.closest('[hidden],[aria-hidden=true],script,template,#contentDetails,#assignmentInstructions,#instructions,.instructions,.vtbegenerated'))return false;for(let e=n;e;e=e.parentElement){const css=d.defaultView.getComputedStyle(e);if(css.display==='none'||css.visibility==='hidden'||css.opacity==='0')return false}return true};
 const scope=d.querySelector('#contentPanel,#contentArea,main')||d.body;
 const bodies=q(scope,'#contentDetails,#assignmentInstructions,#instructions,.assignmentInstructions,.instructions,.field .vtbegenerated,.field .instructions').filter(el=>!el.closest('[contenteditable],.submissionHistory,#submissionText,#studentSubmission,.submissionText,.feedback'));
 const only=bodies.filter(el=>!bodies.some(b=>b!==el&&b.contains(el)));
 if(!w.details||only.length){w.details=true;const dates=dueInfo({textContent:clean(scope)});const mismatch=dates.reason||t.reason?.includes('冲突')||(t.due&&dates.due&&t.due.slice(0,Math.min(t.due.length,dates.due.length))!==dates.due.slice(0,Math.min(t.due.length,dates.due.length)));
 deadline.textContent=mismatch?'日期不一致，请核对教学网原文':dates.due?dates.due+(dates.due.length===10?' · 具体时刻待核对':''):(t.due?'列表显示 '+t.due+' · 详情待核对':'截止时间请核对原站');
 req.replaceChildren();add(req,'b','','作业要求 · 原文摘录');if(only.length){for(const o of only)rich(req,o)}else add(req,'div','htext','未定位到要求，请在交作业页打开完整原页。');
 files.hidden=false;files.replaceChildren();add(files,'b','','详情页附件');const seen=new Set();for(const a of q(scope,'a[href]')){try{let h=new URL(a.getAttribute('href'),u);if(h.origin!==location.origin||!h.pathname.startsWith('/bbcswebdav/')||seen.has(h.href))continue;seen.add(h.href);let link=add(files,'a','hfile',(text(a)||'查看附件')+' ↗');link.href=h.href;link.target='_blank';link.rel='noopener'}catch{}}if(!seen.size)add(files,'div','htext','未提取到附件链接，仍请核对原文。');
 }note.textContent='';
 const alerts=q(d,'#goodMsg1,#badMsg1,.receipt,.receiptBar,.good,.bad,[role=alert],[role=status],.submissionReceipt,#submissionReceipt').filter(visible).map(clean).filter(Boolean);
 const error=alerts.find(s=>/提交失败|未能提交|提交出错|无法提交|错误|failed|error|not submitted/i.test(s));
 const draft=alerts.find(s=>/草稿|draft/i.test(s));
 const ok=!w.dirty&&alerts.find(s=>/^(?:成功[:：!！\s]*)?(?:您(?:的)?(?:作业)?(?:已)?成功提交|作业(?:已)?提交成功|提交成功|作业已成功提交|assignment submitted successfully|your assignment has been submitted successfully)/i.test(s)&&!/失败|未提交|未成功|草稿|如果|示例|not submitted|draft/i.test(s));
 const lines=q(scope,'#submissionHistory tr,.submissionHistory tr,#attemptInfo,.attemptInfo,.submissionDetails,.submissionReceipt,#submissionReceipt').filter(visible).map(clean).filter(s=>/提交时间|提交日期|提交编号|确认号|确认编号|提交于|submitted on|confirmation number|date submitted/i.test(s)&&/\d/.test(s));
 if(error)report('原站提示异常 · 请核对',error,lines);else if(draft)report('草稿不是正式提交',draft,lines);else if(ok)report('原站显示提交成功',ok,lines);else if(lines.length)report('原站有提交记录','可能是以前的尝试。请核对本次提交的时间、文件名及回执。',lines);else pending();
 if(auto&&(ok||error||draft)&&view==='work'&&w.step===1)step(2);
 }
 frame.addEventListener('load',()=>{if(w!==work)return;clearTimeout(w.timer);w.dirty=false;w.observer?.disconnect();read(true);try{let doc=frame.contentDocument;if(!doc?.body)return;if(/^\/webapps\/assignment\//i.test(doc.location.pathname))applyForm(doc);
 doc.addEventListener('submit',()=>{w.dirty=true;pending();note.textContent='等待教学网返回结果，请勿重复操作。'},true);
 doc.addEventListener('change',()=>{pending();w.dirty=true},true);
 w.observer=new MutationObserver(()=>{clearTimeout(w.delay);w.delay=setTimeout(()=>read(false),400)});w.observer.observe(doc.body,{subtree:true,childList:true,characterData:true})}catch{}});
 step(0);show('work');w.timer=setTimeout(()=>{if(work===w)fallback('原站加载较慢，请在新标签核对。')},12000);frame.src=t.href;
}
const resume11=add($('#refresh').parentElement,'button','pill','返回作业');resume11.id='resume11';resume11.hidden=true;

// ===== 0.16.4 作业页：照网站 tasks.js —— 一页看要求 + 状态卡 + 同页提交卡 + 提交结果 =====
// 原生表单放在隐藏的 iframe 里，只在用户点「保存草稿 / 正式提交」时替用户点原表单的同名按钮。
hw.className='hw2';for(const m of root.querySelectorAll('[data-view=tasks] .muted,[data-view=course] .muted'))if(/原生提交区/.test(m.textContent))m.textContent='点作业查看要求，在本页提交';function mayClose(){return !(work&&(work.busy||(work.mode==='edit'&&work.picked)))||confirm('作业还没保存或还在等教学网回应，确定关闭燕知行？')}
resume11.hidden=true;resume11.style.display='none';
// 教学网「复查提交历史记录」页（uploadAssignment?mode=view）：右侧「作业详细信息」栏 —— 成绩 / 尝试（日期 + 分数）/ 提交（文件）
function snap20(d,p){const s=text(d.body),f=d.querySelector('input[type=file]:not([disabled])');return {upload:!!f,inside:p?!!f&&p.box.contains(f):null,continue:hasContinue(d),attempt:/尝试|attempt/i.test(s),late:/逾期/.test(s),grade:/成绩/.test(s),ratio:/\d+(?:\.\d+)?\s*\/\s*\d+/.test(s),draft:/进行中|未提交|草稿保存于/.test(s),nested:q(d,'iframe,frame').length,parsed:!!p,scored:p?.atts.map(a=>!!a.score),drafts:p?.drafts.length,files:p?.panelFiles.length,dates:p?.dates.length,reviewed:p?.reviewed,selectedLatest:p?.selectedLatest,selectors:q(d,'select').map(e=>[e.options.length,e.selectedIndex])}}
function reviewPanel(d,scope){
 const DT=/(\d{2,4})-(\d{1,2})-(\d{1,2})\s*(上午|下午|AM|PM)?\s*(\d{1,2}):(\d{2})/gi;
 const skip=e=>e.closest('#contentDetails,#assignmentInstructions,.vtbegenerated');
 let best=null;for(const e of q(d,'div,section,aside,td')){if(skip(e))continue;const s=text(e);if(s.length>3000||!/尝试|attempt/i.test(s)||!/提交|submission/i.test(s))continue;DT.lastIndex=0;if(!DT.test(s))continue;if(!best||s.length<text(best).length)best=e}
 if(!best)return null;
 // 不扩展到作业说明所在的上层
 let box=best;
 const allText=Array.from((function* walk(n){if(n.nodeType===3)yield n.nodeValue;else if(!n.matches?.('script,style,textarea,button'))for(const c of n.childNodes)yield* walk(c)})(box)).join(' ').replace(/\s+/g,' ').trim();
 // 注释里的时间、状态字样并非尝试记录。只分析提交区之前的尝试，附件另读。
 const bodyText=allText.split(/(?:^|\s)(?:注释|评语|评论|comments?|feedback)(?=\s|[:：]|$)/i)[0];
 const split=bodyText.search(/(?:^|\s)(?:提交|submission)(?=\s|[:：]|$)/i);
 const s=split>0&&/尝试|attempt/i.test(bodyText.slice(0,split))&&new RegExp(DT.source,'i').test(bodyText.slice(0,split))?bodyText.slice(0,split)+' 提交':bodyText;
 const toISO=m=>{let [,y,mo,dd,ap,h,mi]=m;y=+y<100?2000+ +y:+y;h=+h;if(/下午|PM/i.test(ap||'')&&h<12)h+=12;if(/上午|AM/i.test(ap||'')&&h===12)h=0;return `${y}-${String(mo).padStart(2,'0')}-${String(dd).padStart(2,'0')} ${String(h).padStart(2,'0')}:${mi}`};
 const grade=(s.match(/成绩[^\d]{0,30}?(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/)||[]).slice(1,3).join('/');
 const atts=[];const DR=/草稿|进行中|未提交|in progress|draft|not submitted/i;const ms=[];DT.lastIndex=0;let m0;while((m0=DT.exec(s)))ms.push(m0);DT.lastIndex=0;let m,k=0;while((m=DT.exec(s))){const prevEnd=k?ms[k-1].index+ms[k-1][0].length:0,nextStart=k+1<ms.length?ms[k+1].index:s.length;const near=s.slice(Math.max(prevEnd,m.index-24),Math.min(nextStart,m.index+m[0].length+40));k++;const after=s.slice(m.index+m[0].length,m.index+m[0].length+30);const sc=after.match(/^\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);const at=toISO(m);
  atts.push({at,draft:DR.test(near),when:(DR.test(near)?'草稿保存于 ':'提交于 ')+(+at.slice(5,7))+'月'+(+at.slice(8,10))+'日 '+at.slice(11),score:sc?sc[1]+'/'+sc[2]:''})}
 if(!atts.length)return null;
 const due=work?.due||work?.task?.due||'';for(const a of atts)if(due&&due.length>10)a.late=a.at<=due?'按时':'迟交';
 const files=[];const seen=new Set();for(const a of q(box,'a[href]')){const n=text(a);if(!n||seen.has(n)||/^(确定|开始新的|下载|收起|展开)$/.test(n)||a.closest('#contentDetails,.vtbegenerated'))continue;if(!/\.(pdf|docx?|pptx?|xlsx?|zip|rar|7z|txt|png|jpe?g|mp4)\b/i.test(n)&&!/提交文本/.test(n))continue;seen.add(n);let h='';try{const u=new URL(a.getAttribute('href'),d.defaultView?.location.href||location.origin);if(u.origin===location.origin&&!u.username&&!u.password&&u.pathname.startsWith('/bbcswebdav/'))h=u.href}catch{}files.push({name:n,href:h})}
 atts.sort((a,b)=>b.at.localeCompare(a.at));
 const continuing=hasContinue(d),real=[],drafts=[];
 if(atts.length===1&&!atts[0].draft&&!DR.test(s)&&files.length){const g=s.match(/尝试\s*[（(]\s*逾期\s*[）)]([\s\S]{0,100}?)提交/);const pair=g?.[1].match(/(\d+\.\d+)\s*\/\s*(\d+(?:\.\d+)?)/);if(pair&&!atts[0].score)atts[0].score=pair[1]+'/'+pair[2]}
 const newAttempt=workActions(d).some(e=>/^(开始新的提交|开始新的尝试|开始新尝试|开始新的|重新提交|再次提交|start new submission|start new attempt|start new|resubmit)$/i.test(actionName(e)));
 // 多次提交时，附件只属于当前选中的尝试，不能拿旧版本当新回执。
 const picks=q(box,'select').filter(el=>Array.from(el.options).some(o=>new RegExp(DT.source,'i').test(text(o))));
 const chosen=picks.length===1?picks[0].selectedOptions[0]:null;
 const chosenDate=chosen&&new RegExp(DT.source,'i').exec(text(chosen));
 const selectedLatest=!picks.length||!!(chosenDate&&toISO(chosenDate)===atts[0].at);
 const distinct=new Set(atts.map(a=>a.at)).size===atts.length;
 // 只允许交一次的作业交完后没有「开始新的」：只有一条尝试、没有上传框、没有「继续」、没有草稿字样，也算正式提交
 // 没有上传框、没有「继续」、没有草稿字样：交完的复查页（包括只能交一次、或次数用完没有「开始新的」）
 const noForm=!q(d,'input[type=file]:not([disabled])').length;
 const reviewed=distinct&&selectedLatest&&(atts.length===1||!picks.length||picks.length===1&&atts.length===picks[0].options.length)&&(newAttempt||noForm)&&!continuing&&!DR.test(s)&&files.some(f=>f.name!=='提交文本')&&/尝试/.test(s)&&/提交/.test(s);
 for(const a of atts){
   if(a.score&&!a.draft){real.push(a);continue}
   if(a.draft){a.when=a.when.replace('提交于','草稿保存于');drafts.push(a);continue}
   if((reviewed&&(a===atts[0]||picks.length===1&&Array.from(picks[0].options).some(o=>{const m=new RegExp(DT.source,'i').exec(text(o));return m&&toISO(m)===a.at})))||a.score||(atts.length===1&&/提交成功|已成功提交|确认编号[:：]\s*\w+|submitted successfully|提交于\s*\d/i.test(s)))real.push(a);
 }
 return {box,reviewed,flat:!picks.length&&distinct&&newAttempt&&!continuing&&!DR.test(s)&&atts.length>1&&/尝试/.test(s)&&/提交/.test(s)?atts[0]:null,dates:atts.map(a=>a.at),selectedLatest,panelFiles:files,raw:s.slice(0,600),drafts,atts:real.map((a,i)=>({...a,title:'第 '+(real.length-i)+' 次提交',score:a.score||(i===0?grade:''),files:i===0&&a===atts[0]&&!drafts.length?files:[]}))}}

// 作业列表：「提交状态」和「截止/时效」是两个维度，各一个 chip（照网站 tasks.js 作业表）
// 详情页分类：复查提交历史页 → 已提交（按最后一次尝试算按时/迟交）；有上传表单 → 未提交 / 草稿；都没有 → 未同步
function workActions(d){return q(d,'input[type=button],input[type=submit],button,a,[role=button]').filter(e=>{
 if(e.disabled||e.closest('[hidden],[aria-hidden=true],[aria-disabled=true],#contentDetails,#assignmentInstructions,.vtbegenerated,.feedback'))return false;
 for(let n=e;n&&d.defaultView;n=n.parentElement){const c=d.defaultView.getComputedStyle(n);if(c.display==='none'||c.visibility==='hidden')return false}return true})}
function actionName(e){return ((e.tagName==='INPUT'?e.value:text(e))||e.title||e.getAttribute('aria-label')||'').trim().replace(/\s+/g,' ')}
function continued(e){return /^(继续|继续编辑|继续编辑草稿|继续尝试|继续提交|continue|resume draft)$/i.test(actionName(e))}
function hasContinue(d){return workActions(d).some(continued)}
function readReview(d,scope,file){const p=reviewPanel(d,scope);if(!file)return p;
 if(p?.atts.some(a=>a.score)&&p.panelFiles.length&&/尝试/.test(p.raw)&&!p.box.contains(file))return p;
 return null}
function subState(d,t){const file=d.querySelector('input[type=file]:not([disabled])');const P=readReview(d,d.body,file);t.subAt='';t.grade='';
 if(P?.atts.length){const last=P.atts[0];t.sub='done';t.subAt=last.at;t.grade=last.score||'';return}
 if(P?.drafts.length||hasContinue(d)||file&&(/草稿|draft/i.test(text(d.querySelector('#attemptInfo,.attemptInfo,#currentAttempt')))||/已保存草稿|草稿已保存|draft saved|删除标记/.test(text(file.form)))){t.sub='draft';return}
 t.sub=P?'unknown':file?'todo':'unknown'}
const SUB={todo:'未提交',draft:'草稿 · 未提交',done:'已提交',unknown:'未同步'};
function timeChip(x){const n=days(x.due);
 if(x.sub==='done'){if(x.subAt&&x.due?.length>10)return [x.subAt<=x.due?'按时':'迟交',x.subAt<=x.due?'':'over'];return n!==null&&n<0?['已截止','']:['',''];}
 if(n!==null&&n<0)return [x.sub==='unknown'?'已截止':'已逾期',x.sub==='unknown'?'':'over'];return badge(x.due)}
function taskRow(box,x){let a=add(box,'a','row','');a.href=x.href;a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();openWork(x)};kind(a,'作业');let t=add(a,'div','tx','');add(t,'b','',x.title);add(t,'small','',(view==='course'?'':x.name+' · ')+(x.due?'截止 '+md(x.due)+(x.due.length>10?' '+x.due.slice(11):''):'截止时间见原站'));
 const ch=add(a,'div','ychips','');
 add(ch,'span','chip st s-'+(x.sub||'loading'),x.sub?SUB[x.sub]:'读取中');
 if(x.reason){add(t,'small','checkNote',x.reason);add(ch,'span','chip soon','待核对');return}
 const [w,c]=timeChip(x);if(w)add(ch,'span','chip '+c,w)}

// 手机底栏：图标＋两字（照网站 index.html 的 .ni / .ns，图标同一套）
(()=>{const I={"home": "<svg class=\"ni\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 10.5 12 3l9 7.5\"/><path d=\"M5 9.5V20h5v-6h4v6h5V9.5\"/></svg>", "courses": "<svg class=\"ni\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z\"/><path d=\"M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5\"/></svg>", "files": "<svg class=\"ni\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/></svg>", "tasks": "<svg class=\"ni\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"2\"/><path d=\"M9 4V3h6v1M9 11l2 2 4-4M9 17h6\"/></svg>", "replays": "<svg class=\"ni\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2.5\"/><path d=\"m10 9 5 3-5 3z\"/></svg>"},S={"home": "概览", "courses": "课程", "files": "资料", "tasks": "作业", "replays": "录播"};for(const b of root.querySelectorAll('.tabs [data-go]')){const k=b.dataset.go;if(!I[k]||b.querySelector('.ni'))continue;const full=b.textContent.trim();b.innerHTML=I[k]+'<span class="nl"></span><span class="ns"></span>';b.querySelector('.nl').textContent=full;b.querySelector('.ns').textContent=S[k];b.setAttribute('aria-label',full)}})();
function openWork(t){
 if(work&&work.task.href===t.href){show('work');return}
 if(work?.busy&&!confirm('当前作业正在等教学网回应，确定离开？'))return;
 work?.observer?.disconnect();clearTimeout(work?.timer);
 const before=view==='work'?(work?.before||'tasks'):view,offset=dialog.scrollTop;
 hw.replaceChildren();
 const w=work={task:t,before,mode:'view',status:'loading',busy:false,form:null,picked:'',msg:'',dirty:false};
 const back=add(hw,'button','yback','← 返回'+({course:'本课作业',home:'学习概览',tasks:'作业与待办'}[before]||'作业与待办'));
 back.onclick=()=>{show(before);dialog.scrollTop=offset};
 const ph=add(hw,'div','ph','');add(ph,'h1','',t.title);const sub=add(ph,'div','muted',t.name+' · 截止 '+(t.due?md(t.due)+(t.due.length>10?' '+t.due.slice(11):''):'读取中…'));
 const bar=add(hw,'div','ystatus','');
 const reqBox=add(hw,'section','box ycard','');add(reqBox,'h2','','作业要求');const reqBody=add(reqBox,'div','yreq','正在从教学网读取…');const fileBox=add(reqBox,'div','yfiles','');
 const mine=add(hw,'section','box ycard ymine','');mine.hidden=true;
 const css14=add(hw,'style','','.ymine{border-left:4px solid #8c1d2c}.ymline{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap}.ymline h2{margin:0}.ymfile{margin-top:12px;border-top:1px solid #eee4e5;padding-top:12px}.ymname{color:#8c1d2c;text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere;flex:1 1 160px;font-weight:600}.ymine .hint{margin:10px 0 0}');
 const act=add(hw,'section','box ycard','');
 const res=add(hw,'div','yresult','');res.hidden=true;
 const tools=add(hw,'div','ytools','');
 const ext=add(tools,'a','','在教学网原页打开 ↗');ext.href=t.href;ext.target='_blank';ext.rel='noopener';
 const rawBtn=add(tools,'button','','在本页显示教学网原表单');
 const frame=add(hw,'iframe','yframe','');frame.title='教学网原生作业表单';frame.hidden=true;
 rawBtn.onclick=()=>{frame.hidden=!frame.hidden;rawBtn.textContent=frame.hidden?'在本页显示教学网原表单':'收起教学网原表单'};
 function attachments(){
  const F=w.form?.submit.form;if(!F||F.ownerDocument!==frame.contentDocument)return [];
  const list=[];for(const r of q(F,'tr')){
   if(!r.cells.length||r.querySelector('table')||r.closest('#contentDetails,#assignmentInstructions,.vtbegenerated,.feedback,#submissionHistory')||!r.getClientRects().length)continue;
   const table=r.closest('table');if(!table||(!r.closest('#newFile_table,#newFile_table_body')&&!(text(table).includes('文件名')&&text(table).includes('链接标题'))))continue;
   const name=text(r.cells[0]);if(!name||name==='文件名')continue;
   const controls=q(r,'a,button,input[type=button]').filter(e=>!e.disabled&&e.type!=='submit'&&e.getClientRects().length&&/^(删除|删除标记)$/.test(text(e)||e.value||''));
   const control=controls.length===1?controls[0]:null;const action=control&&(text(control)||control.value);
   let href='';const link=r.cells[0].querySelector('a[href]');if(link)try{const u=new URL(link.href);if(u.origin===location.origin&&u.pathname.startsWith('/bbcswebdav/'))href=u.href}catch{}
   list.push({r,name,control,action,href});
  }return list
 }
 function removeRow(f){
  if(w.busy||!attachments().some(x=>x.control===f.control&&x.name===f.name&&x.action===f.action))return;
  const mark=f.action==='删除标记';if(mark&&!confirm('将「'+f.name+'」标记为删除？不会自动保存草稿。'))return;
  f.control.click();if(mark)w.markDoc=f.r.ownerDocument;
  setTimeout(()=>{if(work!==w||frame.contentDocument!==f.r.ownerDocument)return;
   const gone=!attachments().some(x=>x.r===f.r);
   if(!mark&&gone&&w.picked===f.name){w.picked=null;w.check=null;drawAct()}
   w.msg=mark?'已点击原站「删除标记」，请核对原表单并保存草稿。':gone?'已从当前表单移除':'请核对原表单中的删除结果';drawBar()
  },350)
 }
 const probe=add(tools,'button','','记录提交状态');probe.onclick=()=>{try{
 const d=frame.contentDocument,p=reviewPanel(d,d.body),f=d.querySelector('input[type=file]:not([disabled])');
 const info={version:'0.17.4',status:w.status,reads:w.trace20||[],now:snap20(d,p),buttons:workActions(d).map(actionName).filter(Boolean).slice(0,30),panel:(p?.raw||'').slice(0,400)};
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(info)],{type:'text/plain'}));a.download='yan-status.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}catch{probe.textContent='无法读取，请截图'}};
 const diag=add(tools,'button','','记录附件结构');diag.onclick=()=>{
  const F=w.form?.submit.form;if(!F){diag.textContent='请先继续编辑，再点记录';return}
  const code=e=>[e.tagName,e.type||'',(e.id||'').replace(/[^a-zA-Z_].*/,'').slice(0,36),!!e.onclick,!!e.getClientRects().length];
  const rows=q(F,'tr').filter(r=>!r.querySelector('table')&&(r.closest('#newFile_table')||/删除|移除|撤销|链接标题/.test(text(r))||r.querySelector('input[type=text]'))).map(r=>[code(r.closest('table')),code(r),r.cells.length,q(r,'a,button,input,img,span').map(e=>[...code(e),/^(删除标记|删除|取消删除|撤销删除)$/.test(text(e))?text(e):''])]);
  const blob=new Blob([JSON.stringify({rows,matched:attachments().map(x=>x.action)},null,2)],{type:'text/plain'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='yan-rows.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 };
 const S={todo:'未提交',draft:'草稿 · 未提交',done:'已提交',unknown:'未同步',loading:'读取中'};
 function due(){const [txt,c]=badge(w.due||t.due);return [txt,c]}
 function receiptLink(p,cls,label,href){const a=add(p,'a',cls,label);a.href=href;a.target='_blank';a.rel='noopener noreferrer';return a}
 function myFiles(){mine.replaceChildren();if(!res.hidden){mine.hidden=true;return}const editable=!!w.form&&(w.mode==='edit'||w.status!=='done');const fs=editable?attachments():(w.panelFiles||[]);mine.hidden=!(w.status==='done'||w.status==='draft'||w.draftAfter||fs.length);if(mine.hidden)return;
 const header=add(mine,'div','ymline','');add(header,'h2','',editable?'本次附件':w.draftAfter&&w.savedDraft?'本次草稿附件':w.draftAfter||w.status==='draft'||w.status==='unknown'?'复查页文件':'我的提交文件');receiptLink(header,'ybtn primary','在教学网查看 ↗',t.href);
 for(const f of fs){const r=add(mine,'div','ymline ymfile','');if(editable&&!f.href)add(r,'span','ymname',f.name);else{receiptLink(r,'ymname',f.name,f.href||t.href);receiptLink(r,'ybtn ghost sm',f.href?'打开文件 ↗':'查看原件 ↗',f.href||t.href)}
 if(f.control){const x=btn(r,'ghost','×',()=>removeRow(f));x.style.cssText='font-size:22px;min-width:36px;padding:4px';x.title=f.action+'：'+f.name;x.setAttribute('aria-label',x.title);x.disabled=!!w.busy}}
 if(editable||!fs.length||w.draftAfter||w.status==='draft')add(mine,'div','hint',editable?(fs.length?'新选文件点 × 移除；已存草稿点 × 标记删除，再保存草稿。':'当前表单未读到附件。'):'请在教学网核对文件所属的尝试和提交状态。')}
 function drawBar(){w.syncPick?.();bar.replaceChildren();myFiles();add(bar,'span','chip s-'+w.status,w.draftAfter&&w.status==='done'?'已提交':S[w.status]);if(w.status!=='done'){const [x,c]=due();add(bar,'span','chip '+c,x)}if(w.draftAfter&&w.status==='done')add(bar,'span','chip s-draft','本次草稿未提交');if(w.msg)add(bar,'span','ymsg',w.msg)}
 function btn(p,cls,label,fn){const b=add(p,'button','ybtn '+cls,label);b.onclick=fn;return b}
 function reloadWork(){if(w.busy||w.mode==='edit'||work!==w)return;
  clearTimeout(w.delay);w.observer?.disconnect();w.wantForm=false;w.form=w.again=w.resume=w.start=null;w.msg='';w.status='loading';drawAct();frame.src=t.href;
  clearTimeout(w.timer0);w.timer0=setTimeout(()=>{if(work===w&&w.status==='loading'){w.status='unknown';w.why='刷新超时，请在教学网核对。';drawBar();drawAct()}},12000)}
 function reveal(){if(frame.hidden)rawBtn.click();frame.scrollIntoView({block:'center'})}
 function drawAct(){act.replaceChildren();act.className='box ycard'+(w.mode==='edit'?' yedit':' yact');
  if(w.mode==='edit')return drawEdit();
  const info=add(act,'div','yinfo','');const sp=()=>add(act,'span','ysp','');
  if(w.status==='loading'){add(info,'b','','正在读取提交状态…');add(info,'span','sub','从教学网打开这份作业');return}
  if(w.status==='draft'||w.status==='unknown'||w.status==='done')btn(act,'ghost','刷新状态',reloadWork);
  if(w.status==='done'){add(info,'b','',w.atts?.length?'已提交 '+w.atts.length+' 次':'已提交');const la=w.atts?.[0];add(info,'span','sub',la?'最近一次：'+[la.files?.map(f=>f.name).join('、'),la.when,la.late,la.score&&'成绩 '+la.score].filter(Boolean).join(' · '):(w.history[0]||'提交记录以教学网为准'));sp();
   if(w.draftAfter)add(info,'span','sub ydraft','另有一份未提交的草稿'+(w.draftName?'：'+w.draftName:'')+(w.draftWhen?'（'+w.draftWhen+'）':'')+' · 草稿不算提交，请核对原件');
   if(!canAgain()&&w.draftAfter){btn(act,'ghost','查看原表单',reveal)}else if(!canAgain())add(info,'span','sub','没在教学网页面上找到再次提交的入口，这份作业可能只允许交一次');
   sp();if(canAgain())btn(act,'ghost',w.draftAfter?'查看草稿':'再次提交',goEdit);btn(act,'primary','查看提交记录',()=>result(false));return}
  if(w.status==='unknown'){add(info,'b','','提交状态未同步');add(info,'span','sub',w.why||'没有在这一页找到上传表单，也没有读到提交记录。');sp();
   if(w.start)btn(act,'ghost','开始新的提交',goEdit);else btn(act,'ghost','查看原表单',reveal);const a=add(act,'a','ybtn ghost','去教学网查看 ↗');a.href=t.href;a.target='_blank';a.rel='noopener';return}
  add(info,'b','',w.status==='draft'?'有一份未提交的草稿':'还没有提交');add(info,'span','sub',w.status==='draft'?(w.draftName?w.draftName+' · ':'')+(w.draftWhen?w.draftWhen+' · ':'')+'草稿不算提交，还没有交':'准备好后在本页选择文件并提交');sp();
  if(w.status==='draft'&&!canAgain())btn(act,'primary','查看原表单',reveal);else btn(act,'primary',w.status==='draft'?'查看草稿':'开始作业',goEdit)}
 // 能不能再交：本页就有上传表单，或复查页上有「开始新的提交 / 继续」入口
 function canAgain(){return !!(w.form||w.again&&(!w.draftAfter||w.resume))}
 function goEdit(){if(w.ok){w.picked=null;w.check=null;w.ok='';w.comment=''}w.mode='edit';w.wantForm=false;myFiles();
  if(!w.form&&w.again){w.wantForm=true;w.prevAtts=w.atts;try{w.again.click()}catch{w.wantForm=false}
   clearTimeout(w.timerF);w.timerF=setTimeout(()=>{if(work===w&&w.wantForm){w.wantForm=false;w.mode='view';drawAct();w.msg='教学网没有打开新的提交表单，请去原站操作';drawBar()}},15000)}
  drawAct()}
 function drawEdit(){
  add(act,'h2','',w.status==='done'?(w.draftAfter?'编辑草稿':'再次提交'):w.status==='draft'?'编辑草稿':'提交作业');
  if(!w.form){add(act,'p','hint','正在打开教学网的提交表单…');const ab0=add(act,'div','yactbar','');add(ab0,'span','ysp','');btn(ab0,'ghost ycancel','取消',()=>{w.wantForm=false;w.mode='view';myFiles();drawAct()});return}
  if(w.draftAfter)add(act,'p','hint','当前编辑的是草稿，附件见上方「本次附件」。');
  const pick=add(act,'div','ypick','');const inp=document.createElement('input');inp.type='file';inp.hidden=true;inp.id='yzxFile';pick.append(inp);
  const lab=add(pick,'label','ybtn ghost',w.picked?'替换文件':'选择文件');lab.htmlFor='yzxFile';
  const fn=add(pick,'span','yfname'+(w.picked?' on':''),w.picked||'还没有选择文件');
  const note=add(act,'details','ynote','');add(note,'summary','','给老师留言（选填）');const ta=add(note,'textarea','','');ta.rows=3;ta.value=w.comment||'';ta.oninput=()=>w.comment=ta.value;if(w.comment)note.open=true;
  add(act,'p','hint','保存草稿不会正式提交'+(w.status==='done'?'；原来的提交记录会保留':'')+'。选文件后请先核对附件，保存草稿也会发送文件。');
  const err=add(act,'p','yerr','');err.hidden=true;w.showErr=m=>{err.textContent=m;err.hidden=!m};
  const ab=add(act,'div','yactbar','');add(ab,'span','ysp','');btn(ab,'ghost ycancel','取消',()=>{w.mode='view';myFiles();drawAct()});
  const sv=btn(ab,'ghost','保存草稿',()=>send('draft')),sb=btn(ab,'primary','正式提交',()=>send('submit'));
  if(w.busy){sv.disabled=sb.disabled=true;sb.textContent='等待教学网回应…'}
  const doc=w.form.input.ownerDocument;
  lab.removeAttribute('for');lab.tabIndex=0;lab.setAttribute('role','button');lab.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();lab.click()}};
  w.syncPick=()=>{if(!fn.isConnected||w.picked)return;const n=attachments().filter(x=>x.action).length;lab.textContent=n?'添加文件':'选择文件';fn.textContent=n?'已有 '+n+' 个附件，无需重新选择':'还没有选择文件'};lab.textContent=w.picked?'已选择':'选择文件';w.syncPick();
  lab.onclick=e=>{e.preventDefault();if(w.busy||w.picked)return;
   const el=doc.getElementById('newFile_chooseLocalFile')||w.form.input;
   if(!el.isConnected||doc!==frame.contentDocument){w.showErr('表单已刷新，请重新打开作业');return}
   w.disarm?.();w.showErr('');const old=rows(doc);const seen=ev=>{if(ev.target!==el)return;const f=el.files?.[0];if(!f)return;w.disarm();
    w.picked=f.name;w.check=()=>doc===frame.contentDocument&&((el.isConnected&&el.name&&el.form===w.form.submit.form&&!el.disabled&&el.files[0]===f)||rows(doc).filter(x=>x.includes(f.name)).length>old.filter(x=>x.includes(f.name)).length);
    lab.textContent='已选择';fn.textContent=f.name+' · 等待教学网列出附件';fn.className='yfname on';let n=0;const poll=()=>{if(!fn.isConnected)return;if(w.check()){fn.textContent=f.name+' · 尚未保存';myFiles()}else if(++n<40)setTimeout(poll,250);else w.showErr('未在教学网附件列表中确认文件，已阻止发送。请用原表单核对。')};setTimeout(poll,100)};
   w.disarm=()=>{for(const k of ['input','change'])doc.removeEventListener(k,seen,true)};for(const k of ['input','change'])doc.addEventListener(k,seen,true);
   (doc.getElementById('newFile_localBrowse')||el).click()}
 }
 function rows(doc){return q(doc,'#newFile_table_body tr,#newFile_table tr').map(r=>r.textContent)}
 function setComment(){const F=w.form;if(!F?.comment||!w.comment)return;try{const tm=frame.contentWindow.tinymce,ed=tm?.get?.(F.comment.id)||null;if(ed)ed.setContent(w.comment.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])).replace(/\n/g,'<br>'));F.comment.value=w.comment}catch{}}
 function send(kind){const F=w.form;w.showErr('');
  if(!F){w.showErr('没有找到教学网的上传表单，请在教学网原页提交。');return}
  if(w.busy)return;
  const active=attachments().filter(x=>x.action==='删除标记'||x.action==='删除');
  if(kind==='submit'&&w.markDoc===frame.contentDocument){w.showErr('附件有删除标记，请先保存草稿，重新打开核对后再提交。');return}
  const names=active.map(x=>x.name);if(w.picked&&!names.includes(w.picked))names.push(w.picked);
  if(!names.length&&!(kind==='draft'&&(w.comment||w.markDoc===frame.contentDocument))){w.showErr('请先选择文件');return}
  if(w.picked&&!w.check?.()){w.showErr('教学网尚未列出这个附件，已阻止发送。请稍候或用原表单核对。');return}
  const target=kind==='draft'?F.draft:F.submit;if(!target){w.showErr('教学网这页没有「'+(kind==='draft'?'保存草稿':'提交')+'」按钮，请在原页操作。');return}
  if(kind==='submit'&&!confirm('确认正式提交到教学网？\n\n'+t.title+'\n文件：'+names.join('、')))return;
  w.expected=names;w.prior=(w.atts||[]).map(a=>a.at);w.beforeSend=(w.atts||[]).slice();
  setComment();w.busy=kind;w.msg='';drawAct();
  w.timer=setTimeout(()=>{if(work===w&&w.busy){w.busy=false;drawAct();w.showErr?.('教学网 20 秒没有回应。请先去原站「查看提交记录」核对，不要直接再点一次。')}},20000);
  target.click()}
 function result(just){if(just&&!w.ok&&!w.rechecks&&w.expected?.length){recheck();return}w.mode='view';res.hidden=false;for(const e of [bar,reqBox,mine,act,tools])e.hidden=true;ph.firstChild.textContent=just&&w.ok?'提交成功':'提交记录';res.replaceChildren();
  if(just&&w.ok){const r=add(res,'div','yreceipt','');add(r,'span','ytick','✓');const d=add(r,'div','','');add(d,'b','','已收到 · '+(w.picked||'本次提交'));add(d,'span','',w.ok)}
  else if(just){const r=add(res,'div','ywarn','');add(r,'b','','尚未确认提交');add(r,'span','','燕知行未能核实本次提交。'+(w.note||'选择文件、保存草稿都不算提交。')+'请在教学网提交记录里核对，请勿重复提交。');const rb=btn(add(r,'div','yrecheck',''),'primary','↻ 刷新核对',recheck);rb.title='重新打开这份作业，读取教学网最新的提交记录（不会再提交一次）'}
  const sec=add(res,'section','box ycard yhist','');const h=add(sec,'div','ysec','');add(h,'h2','','提交历史');receiptLink(h,'ybtn ghost sm','查看原件 ↗',t.href);const A=w.atts||[];add(h,'span','sub',A.length?'共 '+A.length+' 次，最新在上，数据来自教学网':'');
  if(!A.length)add(sec,'div','empty muted',just&&w.ok?'本次回执见上方；更早的提交请去教学网核对。':'没有在教学网页面上读到提交历史，请去原站核对。');
  A.forEach((a,i)=>{const r=add(sec,'div','row yatt','');kind(r,'作业');const x=add(r,'div','tx','');const b=add(x,'b','',a.title);if(i===0)add(b,'em','ycur','最近记录');add(x,'small','',[a.when,a.late].filter(Boolean).join(' · ')||a.raw||'');if(a.files?.length){const fl=add(x,'div','yatt-f','');for(const f of a.files){receiptLink(fl,'ymname',f.name+' ↗',f.href||t.href)}}if(a.score)add(r,'span','chip s-done','成绩 '+a.score)});
  const row=add(res,'div','yactbar yrow','');const showDetail=()=>{res.hidden=true;for(const e of [bar,reqBox,mine,act,tools])e.hidden=false;ph.firstChild.textContent=t.title;drawBar();drawAct()};
  // 左：两个去别处看的文字链接；右：按钮（次要 ghost + 主要 primary），和提交卡「取消｜保存草稿｜正式提交」同一套排法
  btn(row,'link','查看作业详情',showDetail);const o=add(row,'a','ybtn link','去教学网核对 ↗');o.href=t.href;o.target='_blank';o.rel='noopener';add(row,'span','ysp','');
  const backLabel='返回'+({course:'本课作业',home:'学习概览',tasks:'作业与待办'}[before]||'作业与待办');
  if(just&&!w.ok){btn(row,'ghost','刷新状态',()=>{showDetail();reloadWork()});btn(row,'ghost',backLabel,()=>back.click());btn(row,'primary','记录提交状态',()=>probe.click())}
  else if(canAgain()){btn(row,'ghost',backLabel,()=>back.click());btn(row,'primary',w.draftAfter?'查看草稿':'再次提交',()=>{showDetail();goEdit()})}else btn(row,'primary',backLabel,()=>back.click());
  if(w.draftAfter)add(res,'p','hint','草稿不算提交，请到教学网核对有效记录。');
  else if((!just||w.ok)&&canAgain())add(res,'p','hint','本作业允许再次提交，之前的记录都会保留。');dialog.scrollTop=0}
 function recheck(){if(work!==w)return;w.rechecks=(w.rechecks||0)+1;w.busy='submit';w.ok='';w.note='';
  w.mode='view';res.hidden=false;for(const e of [bar,reqBox,mine,act,tools])e.hidden=true;ph.firstChild.textContent='正在核对';res.replaceChildren();
  const r=add(res,'div','ywarn','');add(r,'b','','正在读取教学网的提交记录…');add(r,'span','','燕知行在重新打开这份作业核对结果，几秒钟就好。不会再提交一次，请不要重复点提交。');
  clearTimeout(w.timer);w.timer=setTimeout(()=>{if(work===w&&w.busy){w.busy=false;w.note='教学网 20 秒没有回应。';result(true)}},20000);
  try{frame.contentWindow.location.replace(t.href)}catch{frame.src=t.href}}
 function rich(parent,src){const keep='table thead tbody tr th td ul ol li br p div b strong em i sub sup'.split(' ');
  function copy(p,n){if(n.nodeType===3){p.append(n.data);return}if(n.nodeType!==1||n.matches('script,style,iframe,object,svg,template,button,input,textarea,select,form,[hidden],[aria-hidden=true]'))return;
   const tag=n.localName;if(tag==='a'&&/\/bbcswebdav\//.test(n.getAttribute('href')||''))return;if(tag==='img'){add(p,'span','muted','[图片见教学网原页]');return}
   let host=p;if(tag==='table')host=add(p,'div','ytable','');const el=add(host,keep.includes(tag)?(tag==='strong'?'b':tag):'span','','');if(tag==='td'||tag==='th'){el.colSpan=n.colSpan;el.rowSpan=n.rowSpan}for(const c of n.childNodes)copy(el,c)}
  copy(parent,src)}
 function read(){if(work!==w)return;let d,u;
  try{d=frame.contentDocument;u=frame.contentWindow.location.href;if(!d?.body||u==='about:blank'||d.querySelector('input[type=password],#loginForm'))throw 0;const url=new URL(u);if(url.origin!==location.origin||!/^\/webapps\/(assignment\/|blackboard\/execute\/)/i.test(url.pathname))throw 0}
  catch{if(w.busy){clearTimeout(w.timer);const k=w.busy;w.busy=false;if(k==='submit'){w.ok='';w.note='提交后的页面没能在这里读取。';result(true)}else{w.msg='已点保存草稿，请在教学网确认';drawBar();drawAct()}return}if(w.status==='loading'){w.status='unknown';w.why='教学网原页没能在这里打开（可能登录过期）。';reqBody.textContent='读不到作业要求，请在教学网原页查看。';drawBar();drawAct()}return}
  const clean=el=>{const c=el.cloneNode(true);q(c,'script,style,textarea,input,select,button').forEach(n=>n.remove());q(c,'br,p,li,div,tr').forEach(n=>n.append('\n'));return c.textContent.replace(/[ \t]+/g,' ').replace(/\n\s*\n/g,'\n').trim()};
  const vis=n=>{for(let e=n;e&&e.nodeType===1;e=e.parentElement){const s=d.defaultView.getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden')return false}return true};
  const scope=d.querySelector('#contentPanel,#contentArea,main')||d.body;const P=readReview(d,scope,d.querySelector('input[type=file]:not([disabled])'));
  // 要求与附件（只在第一次读）
  if(!w.readReq){const bodies=q(scope,'#contentDetails,#assignmentInstructions,#instructions,.assignmentInstructions,.instructions,.vtbegenerated').filter(el=>!el.closest('[contenteditable],.submissionHistory,#submissionText,#studentSubmission,.feedback'));
   let only=bodies.filter(el=>!bodies.some(b=>b!==el&&b.contains(el))&&!P?.box.contains(el));if(!only.length){const lab=q(scope,'h1,h2,h3,h4,h5,div,span,a,button,summary').find(e=>/^作业说明$/.test(text(e))&&!P?.box.contains(e));if(lab){let c=lab.parentElement;while(c&&c!==scope&&text(c)===text(lab))c=c.parentElement;if(c&&!(P&&c.contains(P.box))){const frag=c.cloneNode(true);for(const n of q(frag,'*'))if(/^作业说明$/.test(text(n))&&!n.querySelector('*:not(svg):not(path):not(i):not(span)'))n.remove();only=[frag]}else{let n=lab.nextElementSibling||lab.parentElement.nextElementSibling;if(n)only=[n]}}}
   if(only.length){w.readReq=true;reqBody.replaceChildren();for(const o of only)rich(reqBody,o)}else reqBody.textContent='没有定位到作业要求，请在教学网原页查看。';
   fileBox.replaceChildren();const seen=new Set();for(const a of q(scope,'a[href*="/bbcswebdav/"]')){if(a.closest('form [id*=newFile i],#submissionHistory,.submissionHistory,.feedback')||P?.box.contains(a))continue;let h;try{h=new URL(a.getAttribute('href'),u)}catch{continue}if(h.origin!==location.origin||seen.has(h.href))continue;seen.add(h.href);
    const r=add(fileBox,'div','yfile','');kind(r,'资料');add(r,'span','yfn',text(a)||'附件');const dl=add(r,'a','ybtn ghost sm','下载');dl.href=h.href;dl.target='_blank';dl.rel='noopener'}
   const di=dueInfo({textContent:clean(scope)});if(di.due){w.due=di.due;sub.textContent=t.name+' · 截止 '+md(di.due)+(di.due.length>10?' '+di.due.slice(11):'')}else if(di.reason)sub.textContent=t.name+' · 截止时间有冲突，请核对原页';else if(!t.due)sub.textContent=t.name+' · 截止时间见教学网原页'}
  // 表单
  const label=e=>((e.tagName==='INPUT'?e.value:text(e))||e.title||e.getAttribute('aria-label')||'').trim();
  const ctrls=q(d,'input[type=submit],input[type=button],button');
  const input=q(d,'input[type=file]:not([disabled])')[0];const form=input?.closest('form');
  const inForm=e=>form&&(e.form===form||form.contains(e));
  const submit=ctrls.filter(e=>inForm(e)&&/^(提交|正式提交|提交作业|submit)$/i.test(label(e))).pop();
  const draft=ctrls.filter(e=>inForm(e)&&/^(保存草稿|另存为草稿|保存为草稿|save draft|save as draft)$/i.test(label(e))).pop();
  const comment=form&&(form.querySelector('textarea[id*=comment i],textarea[name*=comment i]')||null);
  w.form=form&&submit?{input,submit,draft,comment}:null;
  // 回执与历史
  const alerts=q(d,'#goodMsg1,#badMsg1,.receipt,.receiptBar,[role=alert],[role=status],#submissionReceipt,.submissionReceipt').filter(vis).map(clean).filter(Boolean);
  const bad=alerts.find(s=>/提交失败|未能提交|无法提交|错误|failed|error|not submitted/i.test(s));
  const drafted=alerts.find(s=>/草稿|draft/i.test(s)&&!bad);
  const ok=alerts.find(s=>/(?:成功提交|提交成功|已成功提交|submitted successfully)/i.test(s)&&!/失败|未提交|未成功|草稿|draft/i.test(s));
  w.history=w.form?[]:[...new Set(q(scope,'#submissionHistory tr,.submissionHistory tr,#attemptInfo,.attemptInfo,.submissionDetails,#submissionReceipt,.submissionReceipt').filter(vis).map(clean).filter(s=>/提交成功|已成功提交|确认编号[:：]\s*\w+|submitted successfully/i.test(s)&&/\d/.test(s)&&!/草稿|未提交|进行中|draft|not submitted/i.test(s)))];
  w.atts=w.history.map((s,i)=>({title:'第 '+(w.history.length-i)+' 次提交',raw:s}));
  w.panelFiles=w.prevAtts?.flatMap(a=>a.files||[])||[];w.draftName='';if(P)w.atts=P.atts;if(P){w.raw=P.raw;w.panelFiles=P.panelFiles;}if(P&&P.drafts.length){w.draftAfter=true;w.draftWhen=P.drafts[0].when}
  const choices=workActions(d);
  const resume=choices.find(continued);
  w.start=choices.find(e=>/^(开始新的提交|开始新的尝试|开始新尝试|开始新的|重新提交|再次提交|start new submission|start new attempt|start new|resubmit)$/i.test(actionName(e)));
  w.resume=resume;w.again=resume||w.start||null;
  const savedFiles=w.form&&attachments().some(x=>x.action==='删除标记');
  const draftHere=!!(resume||savedFiles||drafted||P?.drafts.length||w.savedDraft&&w.busy!=='submit'||(!P&&w.again&&/^(继续|继续编辑草稿|继续尝试|继续提交|continue)$/i.test(label(w.again))));
  if(draftHere)w.draftAfter=true;else if(P?.atts.length&&!P.drafts.length&&!drafted&&!bad&&w.busy!=='draft')w.draftAfter=false;
  if(w.busy==='submit')w.atts=w.beforeSend;else if(draftHere&&w.prevAtts?.length)w.atts=w.prevAtts;else if(!w.atts.length&&w.prevAtts?.length)w.atts=w.prevAtts;else if(w.atts.length&&w.busy!=='draft')w.prevAtts=w.atts;
  const pageTxt=clean(scope);
  const unclear=!draftHere&&P&&!P.atts.length&&!P.drafts.length&&!drafted&&!w.busy;
  if(unclear&&!draftHere){w.draftAfter=false;w.draftWhen=''}
  if(ok||w.atts.length)w.status='done';
  else if(unclear&&!draftHere){w.status='unknown';w.why='读到了复查记录，但无法确认是否正式提交。请在教学网查看。'}
  else if(draftHere||w.draftAfter||drafted||w.busy==='draft'||w.form&&(attachments().some(x=>x.action==='删除标记')||/草稿|draft/i.test(text(d.querySelector('#attemptInfo,.attemptInfo,#currentAttempt')))))w.status='draft';
  else if(w.form)w.status='todo';
  else{w.status='unknown';w.why='这一页没有上传表单，也没有提交记录，可能是另一种作业或已过截止时间。'}
  try{const log=w.trace20??=[],r={...snap20(d,reviewPanel(d,d.body)),accepted:!!P,status:w.status,form:!!w.form,receipt:!!drafted,continued:!!draftHere};if(JSON.stringify(log.at(-1))!==JSON.stringify(r))log.push(r);if(log.length>12)log.splice(1,1)}catch{}
  const was=w.busy;
  if(was){clearTimeout(w.timer);w.busy=false;
   if(bad){w.mode='edit';drawBar();drawAct();w.showErr(bad);return}
   const observed=(w.form?attachments():w.panelFiles).map(f=>f.name);
   const gotFile=(w.expected||[]).every(n=>{const i=observed.indexOf(n);if(i<0)return false;observed.splice(i,1);return true});
   if(was==='submit'){w.savedDraft=false;w.draftAfter=draftHere;if(!ok)w.atts=w.beforeSend;}
   if(!gotFile&&was==='submit'){w.ok='';w.note='未核实附件，请先查原站记录，不要重复提交。';result(true);return}
   if(was==='draft'){
    if(!w.prevAtts?.length){w.atts=[];w.history=[]}else w.atts=w.prevAtts;
    w.savedDraft=gotFile&&!!(drafted||resume||savedFiles||P?.drafts.length||w.expected.length);w.draftAfter=true;w.status=w.atts.length?'done':'draft';t.sub=w.status;w.picked=null;w.check=null;w.mode='view';
    w.msg=!gotFile?'未核实草稿附件，请在原站重新打开核对。':drafted?'草稿已保存，尚未正式提交':'已点保存草稿，请在教学网确认';drawBar();drawAct();return}
   // 若原站平铺尝试，只有能逐项排除旧时间且只多一条时才确认。
   const extra=P?.dates.filter(at=>!w.prior.includes(at))||[];
   if(P?.flat&&gotFile&&!draftHere&&!w.form&&w.expected.length&&w.prior.length&&extra.length===1&&w.prior.every(at=>at&&P.dates.includes(at)&&at<extra[0])){
    P.atts=[{...P.flat,files:P.panelFiles}];P.reviewed=true;
   }
   const current=P?.atts.length&&P.reviewed&&!drafted&&w.expected?.length&&w.again&&!draftHere&&!w.prior?.includes(P.atts[0].at)&&(!w.prior?.length||w.prior.every(at=>at&&at<P.atts[0].at));
   w.ok=!drafted&&!draftHere&&!w.form&&(ok||(current?'教学网复查页已记录：'+P.atts[0].when:''))||'';
   if(w.ok){
    const fresh=current?P.atts.map(a=>w.beforeSend.find(b=>b.at===a.at)||a):[];
    w.atts=[...fresh,...w.beforeSend.filter(a=>!fresh.some(b=>b.at&&b.at===a.at))].sort((a,b)=>(b.at||'').localeCompare(a.at||''));
    w.atts.forEach((a,i)=>a.title='第 '+(w.atts.length-i)+' 次提交');w.prevAtts=w.atts;
    w.draftAfter=false;w.status=t.sub='done';t.subAt=P?.atts[0]?.at||'';w.msg='';w.picked=w.expected.join('、');w.check=null}else{w.draftAfter=!!(drafted||draftHere);w.msg=''}w.note=drafted?'教学网显示的是草稿：'+drafted+'。':w.beforeSend.length?'下面是此前已核实的记录，不代表本次提交失败。':'';drawBar();drawAct();result(true);return}
  if(['todo','draft','done'].includes(w.status)){t.sub=w.status;if(w.atts?.[0]?.at){t.subAt=w.atts[0].at;t.grade=w.atts[0].score||''}}
  if(w.wantForm&&w.form){w.wantForm=false;clearTimeout(w.timerF);}
  if(w.mode==='edit'&&!w.form&&!w.wantForm)w.mode='view';drawBar();if(w.mode!=='edit'||!act.querySelector('.ypick'))drawAct()}
 frame.addEventListener('load',()=>{if(w!==work)return;clearTimeout(w.timer0);w.observer?.disconnect();read();
  try{const doc=frame.contentDocument;w.observer=new MutationObserver(()=>{clearTimeout(w.delay);w.delay=setTimeout(()=>{if(!w.busy)readQuiet()},500)});w.observer.observe(doc.body,{subtree:true,childList:true})}catch{}});
 function readQuiet(){const m=w.mode;read();w.mode=m}
 drawBar();drawAct();show('work');
 w.timer0=setTimeout(()=>{if(work===w&&w.status==='loading'){w.status='unknown';w.why='教学网 12 秒没有打开这份作业。';reqBody.textContent='读不到作业要求，请在教学网原页查看。';drawBar();drawAct()}},12000);
 frame.src=t.href}
(()=>{const st=document.createElement('style');st.textContent=`
.hw2{max-width:1080px;margin:0 auto;padding:22px 0 60px;display:grid;grid-template-columns:minmax(0,1fr);gap:22px}.hw2[hidden]{display:none}
.hw2 .yback{justify-self:start;color:#5b5f68;font-weight:600;font-size:13px;padding:0;border-radius:0;margin-bottom:-12px}.hw2 .yback:hover{background:none;color:#8c1d2c}
.hw2 .ph{margin:0}.hw2 .ph h1{font-size:24px;line-height:1.3;font-weight:800;margin:0}.hw2 .ph .muted{margin-top:4px}
.ystatus{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:-12px;padding-left:18px}.ymsg{font-size:13px;color:#1d4ed8}
.hw2 .chip.s-todo{background:#fce3e3;color:#b3261e}.hw2 .chip.s-draft{background:#e1eafd;color:#1d4ed8}.hw2 .chip.s-done{background:#ddf3e4;color:#15803d}.hw2 .chip.s-unknown,.hw2 .chip.s-loading{background:#edeef1;color:#5b5f68}
.hw2 .ycard{padding:20px 24px;border-radius:14px;box-shadow:0 1px 3px rgba(0,0,0,.06);overflow:visible}.hw2 .ycard h2{font-size:16px;margin:0 0 10px}
.yreq{line-height:1.8;overflow-wrap:anywhere}.yreq p{margin:4px 0}.yreq ul,.yreq ol{padding-left:20px;margin:4px 0}
.ytable{overflow-x:auto;max-width:100%;margin:10px 0}.ytable table{border-collapse:collapse;font-size:13px}.ytable td,.ytable th{border:1px solid #e4dadc;padding:6px 12px;white-space:nowrap;text-align:center}.ytable tr:first-child>*{background:#f5f0f1;font-weight:700}
.yfiles{margin-top:16px;display:grid;grid-template-columns:minmax(0,1fr);gap:10px}.yfiles:empty{display:none}.yfile{display:flex;align-items:center;gap:12px;padding:10px 12px;border:1px solid #efe8e9;border-radius:10px}.yfn{flex:1;min-width:0;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hw2 .ybtn{display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:0 20px;border-radius:9px;font-weight:700;border:1px solid #8c1d2c;font-size:14px;cursor:pointer}
.hw2 .ybtn.primary{background:#8c1d2c;color:#fff}.hw2 .ybtn.primary:hover{background:#6e1622;color:#fff}.hw2 .ybtn.ghost{background:#fff;color:#8c1d2c}.hw2 .ybtn.ghost:hover{background:#fbf6f7}
.hw2 .ybtn.sm{min-height:32px;padding:0 14px;font-size:13px}.hw2 .ybtn.link{border:0;background:none;color:#8c1d2c;font-size:13px;padding:0 4px;min-height:32px}.tabs .ni,.tabs .ns{display:none}@media(max-width:720px){.tabs{padding:0 0 env(safe-area-inset-bottom)!important;justify-content:stretch!important;gap:0!important;box-shadow:0 -2px 10px rgba(0,0,0,.04)}.tabs button,.tabs button:hover{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:56px;padding:7px 0 6px!important;border-radius:0!important;background:none!important;color:#6b6268!important;font-size:11px!important;font-weight:500!important;line-height:1}.tabs button.active{background:none!important;color:#8c1d2c!important;font-weight:700!important}.tabs .ni{display:block;width:23px;height:23px}.tabs button.active .ni{stroke-width:2.3}.tabs .nl{display:none}.tabs .ns{display:block}}
.ychips{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;align-items:center}.chip.st.s-todo{background:#fce3e3;color:#b3261e}.chip.st.s-draft{background:#e1eafd;color:#1d4ed8}.chip.st.s-done{background:#ddf3e4;color:#15803d}.chip.st.s-unknown,.chip.st.s-loading{background:#edeef1;color:#5b5f68}.chip.over{background:#fce3e3;color:#b3261e}@media(max-width:560px){.ychips{flex-direction:column;align-items:flex-end;gap:4px}}
.hw2 .ybtn.ycancel{border-color:#cfd2d8;color:#4b4f57}.hw2 .ybtn.ycancel:hover{background:#f4f5f7}
.hw2 .ybtn:disabled{opacity:.55;cursor:default}
.yact{display:flex;flex-wrap:wrap;align-items:center;gap:12px}.yinfo b{display:block;font-size:15px}.yinfo .sub{display:block;color:#5b5f68;font-size:13px}.ysp{flex:1}
.ypick{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:14px;border:1.5px dashed #e4dadc;border-radius:12px;margin-bottom:10px}.yfname{color:#5b5f68;overflow-wrap:anywhere}.yfname.on{color:#1b1c20;font-weight:600}
.ynote{margin:6px 0 10px}.ynote summary{cursor:pointer;color:#5b5f68;font-size:13px}.ynote textarea{display:block;width:100%;margin-top:8px;font:inherit;padding:8px 10px;border:1px solid #e4dadc;border-radius:10px;resize:vertical}
.hw2 .hint{color:#5b5f68;font-size:12px;margin:0}.yerr{color:#b3261e;background:#fdecec;border-radius:8px;padding:8px 12px;margin:10px 0 0;font-size:13px}
.yactbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:16px;padding-top:16px;border-top:1px solid #efe8e9}.yrow{margin:0;padding:0;border:0}
.ytools{display:flex;gap:16px;flex-wrap:wrap;font-size:13px;margin-top:-8px}.ytools a,.ytools button{color:#5b5f68;padding:0;border-radius:0;font-size:13px}.ytools a:hover,.ytools button:hover{background:none;color:#8c1d2c;text-decoration:underline}
.hw2 [hidden]{display:none!important}
.yframe{width:100%;height:72vh;border:1px solid #e4dadc;border-radius:14px;background:#fff}.yframe[hidden]{display:block!important;position:absolute;left:-9999px;width:1000px;height:800px;visibility:hidden}
.yresult{display:grid;gap:22px}.yresult[hidden]{display:none}
.yreceipt{display:flex;gap:14px;align-items:center;background:#e9f6ee;border:1px solid #bfe3cb;border-radius:14px;padding:16px 20px}.ytick{width:36px;height:36px;border-radius:50%;background:#15803d;color:#fff;display:grid;place-items:center;font-weight:800;flex:none}.yreceipt b{display:block;color:#14532d}.yreceipt span:not(.ytick){font-size:13px;color:#2f5d3e}
.ywarn{background:#fff6e5;border:1px solid #f3d9a4;border-radius:14px;padding:16px 20px}.yrecheck{margin-top:12px}.ywarn b{display:block;color:#8a4b00}.ywarn span{font-size:13px;color:#6b4a1a}
.yhist{padding:0!important}.ysec{padding:16px 20px 8px;border-bottom:1px solid #efe8e9}.ysec h2{margin:0!important}.ysec .sub{font-size:12px;color:#5b5f68}.yatt{align-items:flex-start!important}.yatt-f{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:6px;font-size:13px}.yatt-f a,.yatt-f span{display:inline!important;padding:0!important;font-size:13px!important;font-weight:500!important;border:0!important;color:#8c1d2c;overflow-wrap:anywhere}.yatt-f span{color:#5b5f68}.yatt .chip{align-self:center}.yhist .empty{padding:16px 20px}.ycur{font-style:normal;font-size:11px;font-weight:700;color:#15803d;background:#ddf3e4;border-radius:5px;padding:1px 6px;margin-left:8px}
@media(max-width:720px){.hw2{gap:18px;padding-top:16px}.hw2 .ph h1{font-size:21px}.hw2 .ycard{padding:16px}.ystatus{padding-left:14px}.yact .ybtn,.yrow .ybtn{flex:1 1 auto}.yedit .yactbar .ybtn:not(.link){flex:1}}
`;root.append(st)})();

// ===== 0.15.0 资料下载：照网站 library.js —— 单个直接存文件；批量打成一个 zip；底部深色批量栏 + 进度 + 结果提示 =====
// 教学网 /bbcswebdav/ 的 PDF 会被浏览器直接打开浏览，所以不用 <a target=_blank>，而是同源 fetch 成 blob 再以文件名保存。
function ytoast(msg,bad){let t=dialog.querySelector('.ytoast');if(!t){t=document.createElement('div');t.className='ytoast';t.setAttribute('role','status');dialog.append(t)}
 t.textContent=msg;t.classList.toggle('bad',!!bad);t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),3200)}
function cdName(h){if(!h)return '';let m=h.match(/filename\*\s*=\s*(?:UTF-8|utf-8)''([^;]+)/);if(m)try{return decodeURIComponent(m[1].trim().replace(/^"|"$/g,''))}catch{}
 m=h.match(/filename\s*=\s*"?([^";]+)"?/i);if(!m)return '';let s=m[1].trim();try{if(/%[0-9a-f]{2}/i.test(s))s=decodeURIComponent(s)}catch{}
 try{if(/[À-ÿ]/.test(s))s=decodeURIComponent(escape(s))}catch{}return s}
const EXT={'application/pdf':'pdf','application/msword':'doc','application/vnd.openxmlformats-officedocument.wordprocessingml.document':'docx','application/vnd.ms-powerpoint':'ppt','application/vnd.openxmlformats-officedocument.presentationml.presentation':'pptx','application/vnd.ms-excel':'xls','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':'xlsx','application/zip':'zip','video/mp4':'mp4','image/png':'png','image/jpeg':'jpg','text/plain':'txt'};
function fixName(n){return (n||'资料').replace(/[\\/:*?"<>|\u0000-\u001f]/g,'_').trim().slice(0,150)||'资料'}
// signal：外面点「停止」会立刻中断正在下的这一份；30 秒没收到任何数据也算失败，不会一直卡住
async function grab(x,onBytes,signal){const ac=new AbortController(),stop=()=>ac.abort();if(signal){if(signal.aborted)throw new Error('已停止');signal.addEventListener('abort',stop,{once:true})}
 let idle,why='';const kick=()=>{clearTimeout(idle);idle=setTimeout(()=>{why='教学网 30 秒没有响应';ac.abort()},30000)};kick();
 try{let r;try{r=await fetch(x.href,{credentials:'include',cache:'no-store',signal:ac.signal})}catch{throw new Error(signal&&signal.aborted?'已停止':why||'教学网拒绝了直接下载（可能跳到了别的站点）')}
 if(!r.ok)throw new Error('教学网返回 '+r.status);
 const ct=(r.headers.get('content-type')||'').split(';')[0].trim().toLowerCase();
 if(ct==='text/html')throw new Error('打开的是网页不是文件（可能需要重新登录）');
 let name=cdName(r.headers.get('content-disposition'));
 if(!name){try{const seg=decodeURIComponent(new URL(r.url).pathname.split('/').pop()||'');if(/\.[a-z0-9]{2,5}$/i.test(seg))name=seg}catch{}}
 if(!name)name=x.title;
 if(!/\.[a-z0-9]{2,5}$/i.test(name)){const e=EXT[ct]||(x.type&&/^[a-z0-9]{2,5}$/i.test(x.type)?x.type.toLowerCase():'');if(e)name+='.'+e}
 const total=+r.headers.get('content-length')||0,parts=[];let got=0;
 try{if(r.body){const rd=r.body.getReader();for(;;){const {done,value}=await rd.read();if(done)break;kick();parts.push(value);got+=value.length;onBytes&&onBytes(got,total)}}else{const bl=await r.blob();parts.push(bl);got=bl.size;onBytes&&onBytes(got,total)}}
 catch{throw new Error(signal&&signal.aborted?'已停止':why||'下载中断了')}
 return {name:fixName(name),blob:new Blob(parts,{type:ct})}}
 finally{clearTimeout(idle);if(signal)signal.removeEventListener('abort',stop)}}
function save(blob,name){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.style.display='none';root.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}
const mb=n=>n>=1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB';
// 最简 zip（只存储不压缩，课件本身多半已压缩），文件名用 UTF-8 标记，中文名在 Windows/Mac 上都正常
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const tick=()=>new Promise(r=>setTimeout(r,0));
async function crc32(u8){let c=0xFFFFFFFF;for(let i=0;i<u8.length;i++){c=CRC[(c^u8[i])&255]^(c>>>8);if((i&0x3FFFFF)===0x3FFFFF)await tick()}return (c^0xFFFFFFFF)>>>0}
async function zip(files,onStep){const enc=new TextEncoder(),parts=[],cd=[];let off=0;const now=new Date(),dt=((now.getHours()<<11)|(now.getMinutes()<<5)|(now.getSeconds()>>1))&0xFFFF,dd=(((now.getFullYear()-1980)<<9)|((now.getMonth()+1)<<5)|now.getDate())&0xFFFF;
 const used=new Set;let k=0;for(const f of files){onStep&&onStep(++k,files.length);await tick();let n=f.name,i=2;while(used.has(n)){n=f.name.replace(/(\.[^.]*)?$/,m=>` (${i})`+m);i++}used.add(n);
  const nm=enc.encode(n),data=new Uint8Array(await f.blob.arrayBuffer()),crc=await crc32(data),h=new DataView(new ArrayBuffer(30));
  h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);h.setUint16(10,dt,true);h.setUint16(12,dd,true);h.setUint32(14,crc,true);h.setUint32(18,data.length,true);h.setUint32(22,data.length,true);h.setUint16(26,nm.length,true);h.setUint16(28,0,true);
  parts.push(h,nm,data);const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(10,0,true);c.setUint16(12,dt,true);c.setUint16(14,dd,true);c.setUint32(16,crc,true);c.setUint32(20,data.length,true);c.setUint32(24,data.length,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);cd.push(c,nm);off+=30+nm.length+data.length}
 const size=cd.reduce((s,p)=>s+p.byteLength,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,size,true);e.setUint32(16,off,true);
 return new Blob([...parts,...cd,e],{type:'application/zip'})}
// 单个下载：按钮本身就是反馈 —— 下载 → 下载中 37% → 已下载 ✓；失败变成「去原站下载 ↗」
async function dlOne(x,btn){if(btn.dataset.busy)return;btn.dataset.busy=1;const old='下载';btn.classList.remove('ok','bad');btn.textContent='下载中…';
 try{const f=await grab(x,(g,t)=>{btn.textContent=t?'下载中 '+Math.floor(g*100/t)+'%':'下载中 '+mb(g)});save(f.blob,f.name);btn.textContent='已下载 ✓';btn.classList.add('ok');ytoast('已开始下载：'+f.name+'（'+mb(f.blob.size)+'）');setTimeout(()=>{btn.textContent=old;btn.classList.remove('ok')},2500)}
 catch(e){btn.textContent='去原站下载 ↗';btn.classList.add('bad');btn.onclick=ev=>{ev.preventDefault();window.open(x.href,'_blank','noopener')};btn.title=e.message;ytoast('这份没能直接下载，点「去原站下载」',true)}
 finally{delete btn.dataset.busy}}
function fileRow(box,x,ck){let r=add(box,'div','row'+(ck?' ckrow':''),'');if(ck){let l=add(r,'label','ck',''),i=add(l,'input','','');i.type='checkbox';i.checked=sel.has(x.href);i.onchange=()=>{i.checked?sel.add(x.href):sel.delete(x.href);r.classList.toggle('on',i.checked);selBar()};r.classList.toggle('on',i.checked)}
 kind(r,'资料');let t=add(r,'div','tx',''),a=add(t,'a','ti',x.title);a.href=x.href;a.target='_blank';a.rel='noopener';a.title='在新标签页预览';add(t,'small','',(view==='course'?'':x.name+' · ')+(x.item&&x.item!==x.title?x.item:x.type));
 add(r,'span','fmt',x.type);let d=add(r,'button','dl ydl','下载');d.type='button';d.onclick=e=>{e.preventDefault();e.stopPropagation();dlOne(x,d)}}
// 底部深色批量栏（照网站 .batch）：选了才出现；下载时变成「进度条＋第几份＋已下多少＋停止」；结束后写清成功几份、哪几份要去原站
let dlBusy=null; // 下载中时是 AbortController
function bbar(){let b=root.querySelector('#ybatch');if(b)return b;const sec=root.querySelector('[data-view=files]');b=document.createElement('div');b.id='ybatch';b.className='ybatch';b.hidden=true;
 b.innerHTML='<div class="yb-l"><span class="yb-n"></span><small class="yb-s"></small><div class="ybar"><i></i></div></div><button type="button" class="yb-clear">取消选择</button><button type="button" class="yb-go">下载所选</button>';sec.append(b);
 b.querySelector('.yb-clear').onclick=()=>{if(dlBusy){if(!dlBusy.signal.aborted){dlBusy.abort();const c=b.querySelector('.yb-clear');c.textContent='正在停止…';c.disabled=true;b.querySelector('.yb-s').textContent='正在停止，已下好的会照常保存'}return}
  for(const x of shownFiles)sel.delete(x.href);drawFiles()};
 b.querySelector('.yb-go').onclick=batch;
 const old=root.querySelector('#dlsel');if(old)old.hidden=true;return b}
function selBar(){const b=bbar();let n=[...sel].filter(h=>shownFiles.some(f=>f.href===h)).length;let all=root.querySelector('#ckall');if(all){all.checked=!!shownFiles.length&&n===shownFiles.length;all.indeterminate=n>0&&n<shownFiles.length}
 if(dlBusy)return;b.hidden=!n;b.classList.remove('run');b.querySelector('.yb-n').textContent=`已选 ${n} 份`;b.querySelector('.yb-s').textContent='';b.querySelector('.yb-go').textContent=n>1?`打包下载 ${n} 份`:'下载所选';const c=b.querySelector('.yb-clear');c.textContent='取消选择';c.disabled=false}
async function batch(){if(dlBusy)return;const list=shownFiles.filter(x=>sel.has(x.href));if(!list.length)return;const b=bbar(),n=b.querySelector('.yb-n'),sub=b.querySelector('.yb-s'),bar=b.querySelector('.ybar i'),clr=b.querySelector('.yb-clear');
 const msg=root.querySelector('#dlmsg');msg.replaceChildren();msg.className='muted';
 const ac=new AbortController();dlBusy=ac;b.hidden=false;b.classList.add('run');clr.textContent='停止';clr.disabled=false;
 const N=list.length,res=new Array(N),bad=[],frac=new Array(N).fill(0),bytes=new Array(N).fill(0),run=new Set;let done=0,next=0;
 const paint=()=>{if(ac.signal.aborted)return;const p=Math.min(99,Math.floor((done+frac.reduce((s,v)=>s+v,0))*100/N));bar.style.width=Math.max(2,p)+'%';
  n.textContent=`正在下载 · 已完成 ${done}/${N} 份 · ${p}%`;sub.textContent=`已下载 ${mb(bytes.reduce((s,v)=>s+v,0))}`+(run.size?` · 正在下：${[...run].map(k=>list[k].title).join('、')}`:'')};
 paint();
 // 同时下 3 份
 const worker=async()=>{while(!ac.signal.aborted&&next<N){const k=next++;run.add(k);paint();
   try{res[k]=await grab(list[k],(g,t)=>{bytes[k]=g;frac[k]=t?Math.min(1,g/t):0;paint()},ac.signal)}
   catch(e){if(!ac.signal.aborted)bad.push([list[k],e.message])}
   run.delete(k);frac[k]=0;done++;paint()}};
 await Promise.all([worker(),worker(),worker()]);
 const stopped=ac.signal.aborted,got=res.filter(Boolean);clr.disabled=true;
 try{if(got.length===1){save(got[0].blob,got[0].name)}
  else if(got.length>1){bar.style.width='100%';const d=new Date(),p=v=>String(v).padStart(2,'0');
   const z=await zip(got,(k,t)=>{n.textContent=`正在打包 ${k}/${t} 份`;sub.textContent='文件大时要等几秒，别关页面'});
   save(z,`燕知行资料-${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}-${got.length}份.zip`)}}
 catch(e){ytoast('打包失败：'+e.message,true)}
 dlBusy=null;b.classList.remove('run');
 const size=got.reduce((s,f)=>s+f.blob.size,0);
 if(got.length)ytoast((stopped?`已停止，已下好的 ${got.length} 份`:got.length>1?`已打包下载 ${got.length} 份资料`:`已下载：${got[0].name}`)+`（${mb(size)}）`+(bad.length?`，${bad.length} 份失败`:''),!!bad.length);
 else ytoast(stopped?'已停止，没有下载任何文件':'一份都没能下载，见列表上方的说明',true);
 if(bad.length){msg.className='ydlwarn';const h=document.createElement('b');h.textContent=`${bad.length} 份没能直接下载，请去原站：`;msg.append(h);for(const [x,why] of bad){const a=document.createElement('a');a.href=x.href;a.target='_blank';a.rel='noopener';a.textContent=x.title+' ↗';a.title=why;msg.append(a)}}
 for(const [k,x] of list.entries())if(res[k])sel.delete(x.href);drawFiles()}
(()=>{const st=document.createElement('style');st.textContent=`
.ydl{flex:none;min-width:64px;padding:5px 12px;border:1px solid #8c1d2c;border-radius:8px;color:#8c1d2c;background:#fff;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap}
.ydl:hover{background:#fbf2f4}.ydl.ok{border-color:#15803d;color:#15803d;background:#ddf3e4}.ydl.bad{border-color:#cfd2d8;color:#4b4f57;background:#fff}
.ckrow.on{background:#fbf6f7}
.ybatch{position:sticky;bottom:16px;z-index:3;display:flex;align-items:center;gap:10px;margin-top:12px;background:#1b1c20;color:#fff;border-radius:12px;padding:10px 12px 10px 18px;box-shadow:0 6px 20px rgba(0,0,0,.18)}
.ybatch[hidden]{display:none}.yb-l{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}.yb-n{font-size:14px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.yb-s{display:none;color:#d4cfd1!important;font-size:12px!important;margin:0!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ybatch button{flex:none;border-radius:8px;padding:7px 14px;font-size:13px;font-weight:600;cursor:pointer}.yb-clear{background:none;color:#fff;opacity:.85}.yb-clear:hover{opacity:1;background:rgba(255,255,255,.08);color:#fff}.yb-clear:disabled{opacity:.5;cursor:default}
.yb-go{background:#fff;color:#8c1d2c}.yb-go:hover{background:#fbf2f4;color:#8c1d2c}
.ybar{height:6px;border-radius:3px;background:rgba(255,255,255,.18);overflow:hidden;display:none}.ybar i{display:block;height:100%;width:0;background:#f0b3bd;border-radius:3px;transition:width .25s}
.ybatch.run{padding:12px 12px 12px 18px}.ybatch.run .ybar,.ybatch.run .yb-s{display:block}.ybatch.run .yb-go{display:none}.ybatch.run .yb-clear{border:1px solid rgba(255,255,255,.5);opacity:1}
.ydlwarn{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;background:#fff6e5;border:1px solid #f3d9a4;border-radius:10px;padding:10px 14px;margin:0 0 10px;font-size:13px;color:#6b4a1a}.ydlwarn b{color:#8a4b00}.ydlwarn a{color:#8c1d2c;text-decoration:underline}
.ytoast{position:fixed;left:50%;bottom:92px;transform:translate(-50%,20px);opacity:0;pointer-events:none;z-index:50;max-width:min(560px,calc(100vw - 32px));background:#1b1c20;color:#fff;font-size:14px;padding:10px 16px;border-radius:10px;box-shadow:0 6px 20px rgba(0,0,0,.2);transition:.25s}
.ytoast.on{opacity:1;transform:translate(-50%,0)}.ytoast.bad{background:#7a1f1f}
@media(max-width:720px){.ybatch{bottom:76px}.ytoast{bottom:150px}}
`;root.append(st)})();

// ===== 0.16.4 逾期还没交的作业排在待办最上面（首页「本周待办」和「作业与待办」都一样）=====
function isOverdue(x){return !x.reason&&days(x.due)!==null&&days(x.due)<0&&(x.sub==='todo'||x.sub==='draft')}
function upcoming(t){const over=t.filter(isOverdue).sort((a,b)=>b.due.localeCompare(a.due)),fut=t.filter(x=>!x.reason&&days(x.due)!==null&&days(x.due)>=0).sort((a,b)=>a.due.localeCompare(b.due));return [...over,...fut]}
function drawTasks(){let box=$('#taskGroups'),t=allTasks();box.replaceChildren();if(list.some(c=>c.current&&(c.note||c.busy||!store.has(c.href))))add(box,'div','checkNote','部分课程读取中或需核对，详见学习概览');if(!t.length){add(box,'div','box empty muted',store.size?'没有读到作业':'正在读取…');return}
 let over=t.filter(isOverdue).sort((a,b)=>b.due.localeCompare(a.due)),fut=t.filter(x=>!x.reason&&days(x.due)!==null&&days(x.due)>=0).sort((a,b)=>a.due.localeCompare(b.due)),past=t.filter(x=>!x.reason&&days(x.due)!==null&&days(x.due)<0&&!isOverdue(x)).sort((a,b)=>b.due.localeCompare(a.due)),unk=t.filter(x=>!x.due||x.reason);
 group(box,'已逾期 · 还没交',over,taskRow,true);group(box,'截止时间需到原站核对',unk,taskRow,true);group(box,'今天及以后',fut,taskRow);group(box,'已截止',past,taskRow,false)}

}
})();
