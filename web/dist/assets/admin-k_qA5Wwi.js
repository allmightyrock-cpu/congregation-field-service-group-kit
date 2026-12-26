const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/contact-xlsx-BrN1bVci.js","assets/main-MHyuJmPa.js","assets/main-BmlrPy91.css","assets/pdf-to-images-4s031fAe.js"])))=>i.map(i=>d[i]);
import{d as u,g as x,c as I,N as F,W as je,s as Gt,a as Vt,b as R,e as b,q as we,o as ke,f as H,u as z,h as v,i as S,j as rt,C as Wt,n as Jt,p as Yt,k as Xt,l as Qt,_ as Z,w as be,m as Zt,r as me,R as et,t as en,v as tn,x as nn,y as dt,z as an,A as sn,B as W,D as on,E as cn,F as ye,G as ln,H as rn,I as dn,J as un,K as mn}from"./main-MHyuJmPa.js";function pn(e,t){const a=new URLSearchParams(e||"").get("g")||"";return a&&Object.prototype.hasOwnProperty.call(t||{},a)?{scope:"group",key:a}:{scope:"role",key:""}}function gn(e){return e?.standalone==="1"}const ut=7e5;function Re(e=[]){return[...e].sort((t,n)=>Ne(t)-Ne(n)||String(t.id||"").localeCompare(String(n.id||"")))}function qe(e=[]){return Math.max(0,...e.map(Ne).filter(Number.isFinite))+1}function bn(e,t=ut){if(String(e||"").length>t)throw new Error("이미지가 너무 큽니다. 700KB 이하로 줄여 주세요.")}async function He(e,t={}){const{maxW:n=1e3,quality:a=.7,minQuality:s=.4,maxLength:o=ut}=t,i=await yn(e),l=Math.min(1,n/i.width),r=document.createElement("canvas");r.width=Math.max(1,Math.round(i.width*l)),r.height=Math.max(1,Math.round(i.height*l)),r.getContext("2d").drawImage(i,0,0,r.width,r.height),URL.revokeObjectURL(i.src);let d=a,p=r.toDataURL("image/jpeg",d);for(;p.length>o&&d>s;)d=Math.max(s,Number((d-.1).toFixed(2))),p=r.toDataURL("image/jpeg",d);return bn(p,o),{dataUrl:p,width:r.width,height:r.height,quality:d}}function Ne(e){const t=Number(e?.index??e?.id);return Number.isFinite(t)?t:Number.MAX_SAFE_INTEGER}function yn(e){return new Promise((t,n)=>{const a=new Image;a.onload=()=>t(a),a.onerror=()=>n(new Error("이미지를 읽지 못했습니다.")),a.src=URL.createObjectURL(e)})}const mt="2026년 회중업무 진행요원 임명";function hn(){return{heading:mt,sections:[{title:"청소 (구역 집단)",rowLabel:"월",cols:["청중석","회의실·화장실·로비"],rows:[["7월","주공3집단","휴먼빌1집단"],["8월","휴먼빌2집단","부영집단"],["9월","지행집단","주공1집단"],["10월","대방집단","주공3집단"],["11월","휴먼빌1집단","휴먼빌2집단"],["12월","부영집단","지행집단"],["1월","주공1집단","대방집단"]]},{title:"내부 안내",rowLabel:"월",cols:["실내","로비"],rows:[["5월","오주영","채혁"],["6월","구철우","김성진"],["7월","정병수","임지완"],["8월","신무환","정현"],["9월","박건","채혁"],["10월","오주영","김성진"],["11월","구철우","임지완"]]},{title:"주차 안내",rowLabel:"월",cols:["1","2"],rows:[["5월","신무환","이종섭"],["6월","박건","임지완"],["7월","채혁","정현"],["8월","장용국","김성진"],["9월","김영일","구철우"],["10월","신무환","오주영"],["11월","이종섭","임지완"]]},{title:"연사 음료",rowLabel:"월",cols:["담당"],rows:[["5월","최미란 자매"],["6월","유세윤 자매"],["7월","임지영 자매"],["8월","장한나 자매"],["9월","박민혜 자매"],["10월","민유진 자매"],["11월","안지원 자매"]]},{title:"호스트 · 엠프 · 연단",rowLabel:" ",cols:["호스트","엠프","연단"],rows:[["주","장용국","장용국","채혁"],["보조","—","구가빈","김성진"]]}]}}function fn(e){try{const t=typeof e=="string"?JSON.parse(e):e;if(t&&Array.isArray(t.sections)&&t.sections.length)return{heading:typeof t.heading=="string"?t.heading:mt,sections:t.sections.map(n=>({title:String(n.title||""),rowLabel:String(n.rowLabel==null?"월":n.rowLabel),cols:Array.isArray(n.cols)?n.cols.map(a=>String(a)):[],rows:Array.isArray(n.rows)?n.rows.map(a=>Array.isArray(a)?a.map(s=>String(s??"")):[]):[]}))}}catch{}return null}const G=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function $n(e){const t=[];e.heading&&t.push(`<h2>${G(e.heading)}</h2>`);for(const n of e.sections){n.title&&t.push(`<h3>${G(n.title)}</h3>`);const a=`<tr><th scope="col">${G(n.rowLabel||" ")}</th>${n.cols.map(o=>`<th scope="col">${G(o)}</th>`).join("")}</tr>`,s=n.rows.map(o=>`<tr><th scope="row">${G(o[0]||"")}</th>${n.cols.map((i,l)=>`<td>${G(o[l+1]||"")}</td>`).join("")}</tr>`).join("");t.push(`<table><thead>${a}</thead><tbody>${s}</tbody></table>`)}return t.join(`
`)}function vn(e){const t=[];e.heading&&t.push(e.heading);for(const n of e.sections){t.push("",`【${n.title}】`,[n.rowLabel||" ",...n.cols].join(" / "));for(const a of n.rows)t.push(a.join(" / "))}return t.join(`
`).trim()}const wn=["","형제","자매"],kn=["","장로","봉사의 종","전도인"],L=["group1","group2","group3"];function En(e=[]){const t=e.map(n=>String(n||"").trim()).filter(Boolean);return t.length&&L.splice(0,L.length,...t),L}const pe="roster";function Oe(e=[]){return e.reduce((n,a)=>{const s=Number(a?.seq);return Number.isFinite(s)&&s>n?s:n},0)+1}function Fe(e,t){const n=Number(t)||0,a=n<100?String(n).padStart(2,"0"):String(n);return`${e}-${a}`}function In(e=null,t="",n=[]){if(e)return{id:e.id||"",name:e.name||"",displayName:e.displayName||"",seq:Number.isFinite(Number(e.seq))?Number(e.seq):0,gender:e.gender||"",role:e.role||"",regularPioneer:e.regularPioneer===!0,elder:e.elder===!0,active:e.active!==!1};const a=Oe(n);return{id:Fe(t,a),name:"",displayName:"",seq:a,gender:"",role:"",regularPioneer:!1,elder:!1,active:!0}}function oe(e,t,n){const a=String(e?.name||"").trim();if(!a)throw new Error("name is required");const s=Number.parseInt(e?.seq,10);return{name:a,displayName:String(e?.displayName||"").trim(),seq:Number.isFinite(s)?s:0,gender:String(e?.gender||"").trim().slice(0,10),role:String(e?.role||"").trim().slice(0,20),regularPioneer:e?.regularPioneer===!0,elder:e?.elder===!0,active:e?.active!==!1,updatedBy:t,updatedAt:n}}function Ue(e,t,n){return{note:String(e||"").slice(0,2e3),updatedBy:t,updatedAt:n}}function Bn(e){const t=String(e||"").replace(/\s*야외\s*봉사\s*집단\s*$/u,"").replace(/\s*야외봉사\s*집단\s*$/u,"").replace(/\s*집단\s*$/u,"").trim();return t?`${t} 집단`:"집단"}function xn(e={},t={},n=L){return n.map(a=>{const s=e[a]||{},o=[];s.overseerName&&o.push({type:"overseer",label:"감독자",name:s.overseerName}),s.assistantName&&o.push({type:"assistant",label:"보조자",name:s.assistantName});const i=[...t[a]||[]].filter(l=>l?.active!==!1).sort((l,r)=>(Number(l.seq)||0)-(Number(r.seq)||0)||String(l.name||"").localeCompare(String(r.name||"")));for(const l of i)o.push({type:"member",label:"",name:l.name||"",member:l});return{groupKey:a,label:Bn(s.label||s.name||a),rows:o}})}function Sn({fromGroup:e,targetGroup:t,member:n,targetMembers:a=[]}){const s=Oe(a);return{fromGroup:e,targetGroup:t,targetId:Fe(t,s),targetForm:{...n,seq:s,active:!0},sourceForm:{...n,active:!1}}}function Nn(e,t){return{key:pe,title:"집단 편성표",visible:!0,updatedBy:e,updatedAt:t}}function An(e,t,n=1){const a=String(e||"");if(a.length>7e5)throw new Error("이미지가 너무 큽니다. 700KB 이하로 줄여 주세요.");return{index:n,dataUrl:a,updatedBy:t}}const _={name:60,phone:40,address:200,emergencyName:60,emergencyPhone:40,relation:40,memo:500};function pt(e={},t,n){const a=D(e.name,_.name);if(!a)throw new Error("이름을 입력하세요.");const s={name:a,phone:D(e.phone,_.phone),address:D(e.address,_.address),emergencyName:D(e.emergencyName,_.emergencyName),emergencyPhone:D(e.emergencyPhone,_.emergencyPhone),relation:D(e.relation,_.relation),memo:D(e.memo,_.memo),active:e.active!==!1,updatedAt:n,updatedBy:t};return e.createdAt&&(s.createdAt=e.createdAt),s}function Pn(e={},t="",n="",a={}){const s=Object.keys(a);if(e.canWriteContacts===!0||e.canReadContacts===!0)return s;const o=Array.isArray(e.groupKeys)?e.groupKeys.filter(i=>i in a):[];return t==="group"&&n in a&&!o.includes(n)&&o.unshift(n),o}function Tn(e={},t=""){return[t,e.name,e.phone,e.address,e.emergencyName,e.emergencyPhone,e.relation,e.memo].map(n=>String(n||"").toLowerCase()).join(" ")}function Ln(e={},t=0){const n=`${e.name||"contact"}-${e.phone||""}-${e.address||""}-${t}`;return`${String(e.name||"contact").trim().replace(/\s+/g,"-").replace(/[^\p{L}\p{N}-]/gu,"").slice(0,24)||"contact"}-${Cn(n).slice(0,8)}`}function Pa(e=[],t={}){if(Mn(e,t))return _n(e,t);const n={},a=[],s=e[0]||[];for(let i=0;i<s.length;i+=1){const l=Ke(s[i],t);if(!l){String(s[i]||"").trim()&&a.push(String(s[i]).trim());continue}const r=[];for(let d=2;d<e.length;d+=1){const p=gt(e[d]||[],i);p.name&&r.push(p)}n[l]=r}const o=Object.values(n).reduce((i,l)=>i+l.length,0);return{groups:n,skippedGroups:a,total:o}}function Mn(e,t){return e.some((n,a)=>a>0&&Ke(n?.[0],t))}function _n(e,t){const n={},a=[];let s="";for(const i of e){const l=i?.[0],r=Ke(l,t);if(r){s=r,n[s]||(n[s]=[]);continue}if(!(!s||Dn(i)))for(const d of[0,7]){const p=gt(i||[],d);p.name&&n[s].push(p)}}const o=Object.values(n).reduce((i,l)=>i+l.length,0);return{groups:n,skippedGroups:a,total:o}}function Ke(e,t={}){const n=ae(e);if(!n)return"";for(const[s,o]of Object.entries(t))if(ae(o)===n)return s;const a={주공1:"jugong1",주공1단지:"jugong1",주공3:"jugong3",주공3단지:"jugong3",휴먼빌1:"human1",휴먼빌2:"human2"};return a[n]&&a[n]in t?a[n]:""}function gt(e,t){return{name:D(e[t],_.name),phone:D(e[t+1],_.phone),address:D(e[t+2],_.address),emergencyName:D(e[t+3],_.emergencyName),emergencyPhone:D(e[t+4],_.emergencyPhone),relation:D(e[t+5],_.relation),active:!0}}function Dn(e=[]){return ae(e[0])==="이름"||ae(e[1])==="연락처"||ae(e[2])==="주소"}function D(e,t){return String(e??"").replace(/\s+/g," ").trim().slice(0,t)}function ae(e){return String(e||"").replace(/\s+/g,"").replace(/집단$/,"").trim()}function Cn(e){let t=2166136261;for(let n=0;n<e.length;n+=1)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0).toString(36)}const Y=[{key:"watchtowerRegular",label:"파수대",full:"연구용 파수대(일반)"},{key:"watchtowerLarge",label:"대형활자",full:"연구용 파수대 대형활자"},{key:"meetingWorkbook",label:"집회 교재",full:"평일 집회 교재"}],ze="standing",jn=99;function ie(e={}){const t=e||{},n={};for(const a of Y)n[a.key]=On(t.counts?.[a.key]);return{counts:n,createdAt:t.createdAt}}function Rn(e,t,n){const s={counts:ie(e).counts,updatedBy:t,updatedAt:n};return e?.createdAt&&(s.createdAt=e.createdAt),s}function qn(e,t,n,a){if(!n||!e.counts?.[t])return e;const s=yt(a);return s>0?e.counts[t][n]=s:delete e.counts[t][n],e}function Hn(e,t,n){const a=Number(e.counts?.[t]?.[n])||0;return a>0?a:0}function bt(e,t=[]){const n=new Set(Fn(t).map(s=>s.id)),a=Y.map(s=>{const o=e.counts?.[s.key]||{};let i=0,l=0;for(const[r,d]of Object.entries(o)){if(!n.has(r))continue;const p=Number(d)||0;p>0&&(i+=p,l+=1)}return{key:s.key,label:s.label,copies:i,requesters:l}});return{rows:a,totalCopies:a.reduce((s,o)=>s+o.copies,0)}}function yt(e){const t=Math.floor(Number(e)||0);return!Number.isFinite(t)||t<=0?0:Math.min(t,jn)}function On(e){if(!e||typeof e!="object"||Array.isArray(e))return{};const t={};for(const[n,a]of Object.entries(e)){if(typeof n!="string"||n.length>80)continue;const s=yt(a);s>0&&(t[n]=s)}return t}function Fn(e){return e.filter(t=>t?.id&&t.active!==!1)}const ht={coord:"회중 조정자",life:"생활과 봉사 감독자",talk:"공개강연 조정자",secretary:"회중 서기",service:"봉사 감독자",elder:"회중 장로"};let $={group1:"1집단",group2:"2집단",group3:"3집단"},tt=!1;async function ft(){if(!(tt||!u))try{const e=await x(I(u,"groups")),t=[];if(e.forEach(n=>{const a=n.data()||{};a.active!==!1&&t.push({key:n.id,name:a.name||n.id,sortOrder:Number(a.sortOrder)||999})}),t.sort((n,a)=>n.sortOrder-a.sortOrder||n.name.localeCompare(a.name)),t.length){const n=Object.keys($);$=Object.fromEntries(t.map(s=>[s.key,s.name])),En(t.map(s=>s.key));const a=document.getElementById("key");a&&[...a.options].some(s=>n.includes(s.value))&&(a.innerHTML=Ae("group"))}tt=!0}catch(e){console.warn("groups sync failed:",e)}}let $t=document.querySelector("#app");const c=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");let se=null;const g=e=>{se&&(se.destroy(),se=null),$t.innerHTML=`<section class="wrap">${e}</section>`};let m=null,Ge=[],C=null,vt=location.search,ce=null;function wt(e={}){if($t=e.root||document.querySelector("#app"),vt=e.search??location.search,ft(),ce=typeof e.onExit=="function"?e.onExit:null,m=e.session||null,Ge=[],C=null,m){const t=String(e.initialTool||"").trim();t?It(t):j();return}le()}function Ae(e){const t=e==="group"?$:ht;return Object.keys(t).map(n=>`<option value="${n}">${c(t[n])}${e==="group"?" 감독자·보조자":""} (${n})</option>`).join("")}function le(e=""){const t=pn(vt,$);let n=t.scope;g(`
    <h1>편집자 로그인</h1>
    <p class="muted">역할 담당자·집단 감독자·보조자가 사용합니다.</p>
    ${e?`<p class="err">${c(e)}</p>`:""}
    <label>구분</label>
    <div class="seg">
      <button class="seg-b ${n==="role"?"on":""}" data-scope="role">역할</button>
      <button class="seg-b ${n==="group"?"on":""}" data-scope="group">집단 감독자·보조자</button>
    </div>
    <label>누구신가요?</label>
    <select id="key">${Ae(n)}</select>
    <label>PIN <span class="muted">(집단 초기 PIN은 0000)</span></label>
    <input id="pin" type="password" inputmode="numeric" placeholder="****" autocomplete="off" />
    <button class="primary" id="go">로그인</button>
    ${ce?'<button class="link" id="member-home">← 성원 화면</button>':""}
  `),t.key&&(document.getElementById("key").value=t.key),document.querySelectorAll(".seg-b").forEach(s=>s.onclick=()=>{n=s.dataset.scope,document.querySelectorAll(".seg-b").forEach(o=>o.classList.toggle("on",o===s)),document.getElementById("key").innerHTML=Ae(n)}),document.getElementById("go").onclick=()=>Un(n,document.getElementById("key").value,document.getElementById("pin").value.trim());const a=document.getElementById("member-home");a&&(a.onclick=ce)}async function Un(e,t,n){g("<h1>로그인 중…</h1>");try{const a=await fetch(`${je}/auth/pin-login`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({scope:e,key:t,pin:n})}),s=await a.json();if(!a.ok||!s.ok)return le(Kn(s.error));const o=await Gt(Vt,s.customToken);m={scope:e,key:t,claims:(await o.user.getIdTokenResult()).claims,uid:o.user.uid},await ft(),j()}catch(a){le("오류: "+a.message)}}function Kn(e){return e==="INVALID_CREDENTIALS"?"PIN이 올바르지 않거나 자격이 없습니다.":e==="INVALID_PIN_FORMAT"?"PIN은 숫자 4~8자리입니다.":"로그인 실패: "+(e||"알 수 없음")}function A(){return m.scope==="group"?`${$[m.key]||m.key} 감독자·보조자`:ht[m.key]||m.key}function Ve(){return(m.claims.noticeKeys||[]).filter(e=>e in F)}function kt(){return m.scope==="group"?m.key:(m.claims.groupKeys||[])[0]}function re(){return m?.claims?.canWriteContacts===!0}function Et(){const e=Pn(m?.claims||{},m?.scope||"",m?.key||"",$);return L.filter(t=>e.includes(t))}function Ee(){return m?.claims?.canManagePublications===!0}function Ie(){if(Ee())return L.slice();const e=Array.isArray(m?.claims?.groupKeys)?m.claims.groupKeys:[],t=m?.scope==="group"?[m.key]:e;return L.filter(n=>t.includes(n))}function j(){X();const e=Ve(),t=m.scope==="group",n=[];Ie().length&&n.push(["📚 출판물 신청",Ee()?"전 집단 신청 부수 현황":"우리 집단 신청 부수","publications"]),e.includes("duty")&&n.push(["🧹 이 달의 봉사·청소 임명","명단·집단명 입력·수정","duty"]),e.length&&(n.push(["📝 광고 글 편집","제목·내용·표시 여부 수정","notice"]),n.push(["📎 첨부 이미지·PDF 관리","사진·PDF 추가 · 개별 삭제 · 교체","pdf"])),e.includes("mid")&&n.push(["🗓️ 평일 집회 프로그램","교재 업로드→편집→이름 배정","mwb"]),t&&(n.push(["📋 봉사 보고 현황","우리 집단 제출/미제출 확인","reports"]),n.push(["📢 우리 집단 소식","집단 성원에게 소식 게시","board"])),m.claims.canManageTalks&&n.push(["🎤 공개강연 계획","일자·회중·연사·연제 편집","talks"]),m.claims.canAssignTalkParts&&n.push(["🎤 공개강연 임명","사회·낭독·기도 배정","talkassign"]),m.claims.canManageVisits&&n.push(["🚗 집단 방문 계획","봉사 감독자 방문 편집","visits"]),m.claims.canReadCongReports&&n.push(["🗂️ 회중 봉사 보고 현황","전 집단 제출/미제출","secretary"]),m.claims.canWriteCongMembers&&(n.push(["👥 집단 성원 관리","명단 수정·비활성·추가·이동","members"]),n.push(["🧾 집단 편성표","전체 편성 보기·이동·출력·게시","roster"])),Et().length&&n.push(["☎️ 비상연락처·주소록",re()?"전체 주소록 관리·엑셀 이관":"공유 주소록 열람","contacts"]),m.claims.canManagePins&&n.push(["🔑 회중 장로 PIN 설정","장로 공유 로그인 PIN 생성·변경","elderpin"]),m.scope==="role"&&m.key==="elder"||n.push(["🔑 내 PIN 변경","로그인 번호 변경","pin"]),g(`
    <p class="eyebrow">편집자</p>
    <h1>${c(A())}</h1>
    <div class="menu">${n.map(([s,o,i])=>`<button class="tool" data-go="${i}"><b>${c(s)}</b><span>${c(o)}</span></button>`).join("")}</div>
    ${ce?'<button class="link" id="member-home">← 성원 화면</button>':""}
    <button class="link" id="logout">로그아웃</button>
  `);const a=document.getElementById("member-home");a&&(a.onclick=ce),document.getElementById("logout").onclick=()=>{m=null,le()},document.querySelectorAll(".tool").forEach(s=>s.onclick=()=>It(s.dataset.go))}function It(e){const n={pin:te,elderpin:ne,notice:xt,duty:We,pdf:Lt,reports:At,board:ue,talks:_t,talkassign:Dt,visits:$e,secretary:jt,members:ve,roster:Be,contacts:J,publications:aa,mwb:()=>{T.loaded=!1,de()}}[e];n?n():j()}function B(){const e=document.getElementById("back");e&&(e.onclick=j)}let T={weeks:[],loaded:!1};async function de(e=""){if(!T.loaded){g(`<p class="eyebrow">${c(A())}</p><h1>평일 집회 프로그램</h1><p class="lead muted">현재 임명표 불러오는 중…</p>`);try{const n=await R(b(u,"notices","mid")),a=n.exists()?n.data():{},s=Jt(a.updatedAt),o=s?new Date(s):new Date;T.weeks=Yt(a.body||"").filter(i=>Xt(i.date,new Date,o))}catch{T.weeks=[]}T.loaded=!0}const t=T.weeks;g(`
    <p class="eyebrow">${c(A())}</p>
    <h1>평일 집회 프로그램</h1>
    <details class="mwb-add">
      <summary>➕ 교재로 새 주 추가 (기존 임명은 안 지워짐)</summary>
      <p class="muted">jw.org 「생활과 봉사 집회 교재」 <b>TXT(ZIP)</b> 업로드 또는 붙여넣기. <b>이미 있는 주는 건너뛰고 새 주만 추가</b>됩니다.</p>
      <input type="file" id="mwb-file" accept=".zip,.txt,text/plain" />
      <textarea id="mwb-paste" rows="4" placeholder="교재 텍스트 붙여넣기(선택)"></textarea>
      <button class="mwb-sm" id="load">추가</button>
    </details>
    <p class="muted">${t.length?`${t.length}개 주 · 편집·이름 배정 후 저장하세요.`:"아직 주가 없습니다. 위에서 교재를 추가하세요."}</p>
    ${t.map((n,a)=>`
      <div class="mwb-week">
        <div><b>${c(n.date||"(날짜 미상)")}</b> <span class="muted">${c(n.reading||"")}</span></div>
        <div class="muted">파트 ${n.sections.reduce((s,o)=>s+o.parts.length,0)}개 · 노래 ${c(n.openingSong||"?")}/${c(n.closingSong||"?")} · 사회자 ${c(n.chairman||"미정")}</div>
        <div class="mwb-row">
          <button class="mwb-sm" data-edit="${a}">편집·이름배정</button>
          <button class="mwb-sm danger" data-del="${a}">이 주 삭제</button>
        </div>
      </div>`).join("")}
    <button class="primary" id="save">성원 화면에 저장</button>
    <p id="msg" class="savemsg">${c(e)}</p>
    <button class="link" id="back">← 홈</button>
  `),document.getElementById("back").onclick=j,document.getElementById("mwb-file").onchange=zn,document.getElementById("load").onclick=()=>Bt(document.getElementById("mwb-paste").value),document.querySelectorAll("[data-edit]").forEach(n=>n.onclick=()=>Pe(Number(n.dataset.edit))),document.querySelectorAll("[data-del]").forEach(n=>n.onclick=()=>{confirm("이 주를 삭제할까요?")&&(T.weeks.splice(Number(n.dataset.del),1),de())}),document.getElementById("save").onclick=Gn}async function zn(e){const t=e.target.files[0];if(!t)return;const n=document.getElementById("msg");n.textContent="읽는 중…";try{let a="";if(/\.zip$/i.test(t.name)){const s=new Uint8Array(await t.arrayBuffer()),{unzipSync:o,strFromU8:i}=await Z(async()=>{const{unzipSync:r,strFromU8:d}=await import("./browser-BzBbrBKd.js");return{unzipSync:r,strFromU8:d}},[]),l=o(s);a=Object.keys(l).filter(r=>/\.txt$/i.test(r)).sort().map(r=>i(l[r])).join(`
`)}else a=await t.text();Bt(a)}catch(a){n.innerHTML=`<span class="err">파일 읽기 실패: ${c(a.message)}</span>`}}function Bt(e){const t=cn(e),n=document.getElementById("msg");if(!t.length){n&&(n.innerHTML='<span class="err">프로그램을 인식하지 못했습니다. 교재 텍스트인지 확인하세요.</span>');return}const a=new Set(T.weeks.map(i=>i.date)),s=t.filter(i=>!a.has(i.date));T.weeks=[...T.weeks,...s].sort((i,l)=>ye(i.date)-ye(l.date));const o=t.length-s.length;de(`${s.length}개 주 추가${o?`, ${o}개는 이미 있어 건너뜀(기존 유지)`:""}.`)}function Pe(e){const t=T.weeks[e];if(!t)return de();const n=(s,o,i)=>`
    <div class="mwb-part" data-si="${s}" data-pi="${o}">
      <input class="p-title" value="${c(i.title||"")}" placeholder="파트 제목" />
      <input class="p-min" value="${c(i.minutes||"")}" placeholder="시간" />
      <input class="p-name" value="${c(i.name||"")}" placeholder="배정 이름" />
      <button class="mwb-sm danger p-del">✕</button>
    </div>`;g(`
    <p class="eyebrow">평일 집회 · 편집</p>
    <h1>${c(t.date||"주 편집")}</h1>
    <label>날짜</label><input id="w-date" value="${c(t.date||"")}" />
    <label>주간 성경 읽기</label><input id="w-reading" value="${c(t.reading||"")}" />
    <div class="mwb-row">
      <div><label>시작 노래</label><input id="w-osong" class="w-song" value="${c(t.openingSong||"")}" /></div>
      <div><label>마침 노래</label><input id="w-csong" class="w-song" value="${c(t.closingSong||"")}" /></div>
    </div>
    <label>사회자</label><input id="w-chair" value="${c(t.chairman||"")}" />
    <label>시작하는 기도</label><input id="w-oprayer" value="${c(t.openingPrayer||"")}" />
    ${t.sections.map((s,o)=>`
      <div class="mwb-sec">
        <h3>${c(s.title)}${s.song?` · 노래 ${c(s.song)}`:""}</h3>
        ${s.parts.map((i,l)=>n(o,l,i)).join("")}
        <button class="mwb-sm" data-addsec="${o}">+ 파트 추가</button>
      </div>`).join("")}
    <label>마치는 기도</label><input id="w-cprayer" value="${c(t.closingPrayer||"")}" />
    <button class="primary" id="done">완료</button>
    <button class="link" id="back">← 주 목록</button>
  `);const a=()=>{Se(e),de()};document.getElementById("done").onclick=a,document.getElementById("back").onclick=a,document.querySelectorAll(".p-del").forEach(s=>s.onclick=()=>{Se(e);const o=s.closest(".mwb-part");t.sections[Number(o.dataset.si)].parts.splice(Number(o.dataset.pi),1),Pe(e)}),document.querySelectorAll("[data-addsec]").forEach(s=>s.onclick=()=>{Se(e),t.sections[Number(s.dataset.addsec)].parts.push({no:0,title:"",minutes:"",name:""}),Pe(e)})}function Se(e){const t=T.weeks[e],n=a=>document.getElementById(a);!t||!n("w-date")||(t.date=n("w-date").value.trim(),t.reading=n("w-reading").value.trim(),t.openingSong=n("w-osong").value.trim(),t.closingSong=n("w-csong").value.trim(),t.chairman=n("w-chair").value.trim(),t.openingPrayer=n("w-oprayer").value.trim(),t.closingPrayer=n("w-cprayer").value.trim(),document.querySelectorAll(".mwb-part").forEach(a=>{const s=t.sections[Number(a.dataset.si)],o=s&&s.parts[Number(a.dataset.pi)];o&&(o.title=a.querySelector(".p-title").value.trim(),o.minutes=a.querySelector(".p-min").value.trim(),o.name=a.querySelector(".p-name").value.trim())}))}async function Gn(){const e=document.getElementById("msg");if(!T.weeks.length){e.textContent="저장할 주가 없습니다.";return}const t=document.getElementById("save");t.disabled=!0,e.textContent="저장 중…";try{let n={};try{const o=await R(b(u,"notices","mid"));o.exists()&&(n=o.data())}catch{}const a=ln([...T.weeks].sort((o,i)=>ye(o.date)-ye(i.date)),new Date().getMonth()+1),s=rn(a);if(s.length>2e4){e.innerHTML='<span class="err">전체 내용이 너무 깁니다(2만자 초과). 오래된 달을 정리하거나 나눠 저장하세요.</span>',t.disabled=!1;return}await S(b(u,"notices","mid"),{key:"mid",category:n.category||"now",title:n.title||"평일 집회 임명표",subtitle:"그리스도인 생활과 봉사 집회",body:s,order:n.order||0,visible:!0,updatedBy:m.uid,updatedAt:v()}),T.weeks=a,e.innerHTML=`✅ 저장 완료 — 총 ${a.length}개 주. 성원 화면에 반영됩니다.`}catch(n){e.innerHTML=`<span class="err">저장 실패: ${c(n.message)}</span>`}t.disabled=!1}function xt(){const e=Ve().filter(t=>t!=="duty");g(`
    <p class="eyebrow">${c(A())}</p>
    <h1>광고 글 편집</h1>
    <label>어느 광고를 편집할까요?</label>
    <select id="nkey">${e.map(t=>`<option value="${t}">${c(F[t])} (${t})</option>`).join("")}</select>
    <button class="primary" id="open">편집 열기</button>
    <button class="link" id="back">← 뒤로</button>
  `),B(),document.getElementById("open").onclick=()=>{const t=document.getElementById("nkey").value;return t==="duty"?We():rt(t)?he(t):Jn(t)}}let q={data:null};async function We(e=""){g('<h1>이 달의 봉사·청소 임명</h1><p class="muted">불러오는 중…</p>');let t=null;try{const n=await R(b(u,"notices","duty"));n.exists()&&(t=n.data())}catch{}q.data=fn(t&&t.bodyJson)||hn(),Te(e)}function Te(e=""){const t=q.data,n=t.sections.map((a,s)=>{const o=`<th>${c(a.rowLabel||" ")}</th>${a.cols.map((l,r)=>`<th><input class="duty-in duty-col" data-s="${s}" data-c="${r}" value="${c(l)}"></th>`).join("")}`,i=a.rows.map((l,r)=>`
      <tr>
        <td><input class="duty-in duty-cell" data-s="${s}" data-r="${r}" data-k="0" value="${c(l[0]||"")}"></td>
        ${a.cols.map((d,p)=>`<td><input class="duty-in duty-cell" data-s="${s}" data-r="${r}" data-k="${p+1}" value="${c(l[p+1]||"")}"></td>`).join("")}
        <td class="duty-del"><button class="mini del" data-delrow="${s}:${r}" title="행 삭제">✕</button></td>
      </tr>`).join("");return`
      <div class="duty-section">
        <input class="duty-in duty-title" data-s="${s}" value="${c(a.title)}" placeholder="구역/항목 이름">
        <div class="talk-edit-wrap">
          <table class="talk-edit duty-table">
            <thead><tr>${o}<th></th></tr></thead>
            <tbody>${i}</tbody>
          </table>
        </div>
        <button class="link" data-addrow="${s}">+ 행 추가</button>
      </div>`}).join("");g(`
    <p class="eyebrow">${c(A())}</p>
    <h1>이 달의 봉사·청소 임명</h1>
    <p class="muted">각 칸에 <b>이름·집단명</b>을 입력하세요. 첫 칸은 월(또는 주/보조), 맨 윗줄은 항목 제목입니다.
      성원 화면·게시판에 표로 표시됩니다.</p>
    ${e?`<p class="savemsg">${c(e)}</p>`:""}
    <label>표 제목</label>
    <input class="duty-in duty-heading" value="${c(t.heading||"")}" placeholder="예: 2026년 회중업무 진행요원 임명">
    ${n}
    <button class="primary" id="saveDuty">전체 저장</button>
    <p id="msg" class="savemsg"></p>
    <button class="link" id="back">← 뒤로</button>
  `),B(),document.querySelector(".duty-heading").oninput=a=>{q.data.heading=a.target.value},document.querySelectorAll(".duty-title").forEach(a=>a.oninput=()=>{q.data.sections[Number(a.dataset.s)].title=a.value}),document.querySelectorAll(".duty-col").forEach(a=>a.oninput=()=>{q.data.sections[Number(a.dataset.s)].cols[Number(a.dataset.c)]=a.value}),document.querySelectorAll(".duty-cell").forEach(a=>a.oninput=()=>{const s=Number(a.dataset.s),o=Number(a.dataset.r),i=Number(a.dataset.k);q.data.sections[s].rows[o][i]=a.value}),document.querySelectorAll("[data-addrow]").forEach(a=>a.onclick=()=>{const s=Number(a.dataset.addrow);q.data.sections[s].rows.push(new Array(q.data.sections[s].cols.length+1).fill("")),Te()}),document.querySelectorAll("[data-delrow]").forEach(a=>a.onclick=()=>{const[s,o]=a.dataset.delrow.split(":").map(Number);q.data.sections[s].rows.splice(o,1),Te()}),document.getElementById("saveDuty").onclick=Vn}async function Vn(){const e=document.getElementById("saveDuty"),t=document.getElementById("msg");e.disabled=!0,e.textContent="저장 중…";try{const n=q.data,a=(await R(b(u,"notices","duty"))).data()||{};await S(b(u,"notices","duty"),{...a,key:"duty",title:a.title||"이 달의 봉사·청소 임명",visible:!0,bodyJson:JSON.stringify(n),bodyHtml:$n(n),plainText:vn(n),body:"",updatedBy:m.uid,updatedAt:v()}),We("저장되었습니다. 성원 화면에 바로 반영됩니다.")}catch(n){e.disabled=!1,e.textContent="전체 저장",t.innerHTML=`<span class="err">저장 실패: ${c(n.message)}</span>`}}async function he(e=Wt,t=""){const n=F[e]||"회중 광고";g(`<h1>${c(n)}</h1><p class="muted">불러오는 중…</p>`);try{const a=await x(I(u,"notices",e,"items")),s=tn(a.docs.map(o=>({id:o.id,...o.data()})));g(`
      <p class="eyebrow">${c(A())}</p>
      <h1>${c(n)} 관리</h1>
      ${t?`<p class="savemsg">${c(t)}</p>`:""}
      <p class="muted">새 글을 누적하고, 오래된 글은 숨김 처리합니다. 성원은 표시된 글만 볼 수 있습니다.</p>
      <div class="member-toolbar">
        <button class="primary" id="new-cong">+ 새 ${c(n)}</button>
        <button class="link" id="back">← 광고 선택</button>
      </div>
      <div class="notice-admin-list">
        ${s.map(o=>`
          <div class="notice-admin-row ${o.visible===!1?"is-hidden":""}">
            <div>
              <b>${o.pinned?"📌 ":""}${c(o.title||"(제목 없음)")}</b>
              ${o.visible===!1?'<span class="muted"> · 숨김</span>':""}
              ${o.urgent?'<span class="badge">긴급</span>':""}
              <br><span class="muted">${c(nn(o))}</span>
              ${o.expiresAt?`<br><span class="muted">게시 종료일 ${c(dt(o.expiresAt))}</span>`:""}
            </div>
            <div class="member-actions">
              <button class="mini" data-edit="${c(o.id)}">수정</button>
              <button class="mini" data-toggle="${c(o.id)}">${o.visible===!1?"다시 표시":"성원에게 숨기기"}</button>
            </div>
          </div>`).join("")||`<p class="muted">아직 등록된 ${c(n)}이(가) 없습니다.</p>`}
      </div>
    `),document.getElementById("new-cong").onclick=()=>Le(e,null),document.getElementById("back").onclick=xt,document.querySelectorAll("[data-edit]").forEach(o=>{o.onclick=()=>Le(e,s.find(i=>i.id===o.dataset.edit))}),document.querySelectorAll("[data-toggle]").forEach(o=>{o.onclick=async()=>{const i=s.find(l=>l.id===o.dataset.toggle);if(i){if(i.visible===!1)return await z(b(u,"notices",e,"items",i.id),{visible:!0,deletedAt:an(),updatedAt:v(),updatedBy:m.uid}),he(e,"다시 표시했습니다.");confirm("이 글을 성원에게 숨길까요?")&&(await z(b(u,"notices",e,"items",i.id),sn(m.uid,v())),he(e,"숨김 처리했습니다."))}}})}catch(a){g(`<h1>${c(n)} 관리</h1><p class="err">${c(a.message)}</p><button class="link" id="back">← 뒤로</button>`),B()}}async function Le(e,t){const n=F[e]||"회중 광고",a=!!t?.id,s=t?.id||b(I(u,"notices",e,"items")).id,o=e==="branch"?dn():null,i=dt(t?.expiresAt||o);g(`
    <p class="eyebrow">${c(A())}</p>
    <h1>${a?`${c(n)} 수정`:`새 ${c(n)}`}</h1>
    <label>제목</label>
    <input id="title" value="${c(t?.title||"")}" />
    <label>부제 (선택)</label>
    <input id="subtitle" value="${c(t?.subtitle||"")}" />
    <label>내용</label>
    <div id="rich-editor" class="rich-editor"></div>
    <textarea id="body" class="editor-fallback">${c(t?.plainText||t?.body||"")}</textarea>
    <label class="chk"><input type="checkbox" id="visible" ${t?.visible!==!1?"checked":""}/> 성원에게 표시</label>
    <label class="chk"><input type="checkbox" id="urgent" ${t?.urgent?"checked":""}/> 긴급 (빨간 강조)</label>
    <label class="chk"><input type="checkbox" id="pinned" ${t?.pinned?"checked":""}/> 목록 상단 고정</label>
    <label>게시 종료일</label>
    <input type="date" id="expires" value="${c(i)}" />
    <p class="muted">종료일이 지나면 성원 화면 목록에서 자동으로 보이지 않습니다. 지부 서신은 기본 2개월 후로 잡힙니다.</p>
    <button class="primary" id="save">저장</button>
    <p id="msg" class="savemsg"></p>
    <div id="item-pages"></div>
    <button class="link" id="back">← ${c(n)} 목록</button>
  `),document.getElementById("back").onclick=()=>he(e);let l=null;try{const{mountRichNoticeEditor:r}=await Z(async()=>{const{mountRichNoticeEditor:d}=await import("./rich-editor-BAnJyzlj.js");return{mountRichNoticeEditor:d}},[]);l=r({root:document.getElementById("rich-editor"),content:t?.bodyJson?W(t):t?.bodyHtml||W(t||{})}),se=l,document.getElementById("body").hidden=!0}catch{document.getElementById("rich-editor").innerHTML='<p class="err">문서 편집기를 불러오지 못했습니다. 기본 입력창으로 저장합니다.</p>'}a?Je(e,s):document.getElementById("item-pages").innerHTML='<p class="muted">이미지 첨부는 먼저 저장한 뒤 사용할 수 있습니다.</p>',document.getElementById("save").onclick=async()=>{const r=document.getElementById("msg"),d=l?l.getValue():{html:"",json:W({body:document.getElementById("body").value}),text:document.getElementById("body").value};try{const p=un({parentKey:e,title:document.getElementById("title").value,subtitle:document.getElementById("subtitle").value,editorValue:d,visible:document.getElementById("visible").checked,urgent:document.getElementById("urgent").checked,pinned:document.getElementById("pinned").checked,expiresAt:mn(document.getElementById("expires").value),createdAt:t?.createdAt},m.uid,v());if(document.getElementById("save").disabled=!0,r.textContent="저장 중…",await S(b(u,"notices",e,"items",s),p),r.textContent="저장되었습니다.",document.getElementById("save").disabled=!1,!a)return Le(e,{id:s,...p})}catch(p){document.getElementById("save").disabled=!1,r.innerHTML=`<span class="err">저장 실패: ${c(p.message)}</span>`}}}async function Je(e,t){const n=document.getElementById("item-pages");if(n){n.innerHTML='<p class="muted">첨부 이미지 확인 중…</p>';try{const a=await x(I(u,"notices",e,"items",t,"pages")),s=Re(a.docs.map(o=>({id:o.id,...o.data()})));n.innerHTML=`
      <h2 class="sec">첨부 이미지</h2>
      <input type="file" id="cong-image" accept="image/*" multiple hidden />
      <button class="primary soft" id="add-cong-image">🖼️ 사진/이미지 추가</button>
      <div class="thumbs existing-thumbs">${s.map(o=>`
        <div class="thumb">
          <img src="${c(o.dataUrl)}" alt="첨부 이미지 ${c(o.index||o.id)}" />
          <span>${c(o.index||o.id)}번 · ${Math.round(String(o.dataUrl||"").length/1024)}KB</span>
          <button class="mini del" data-del-page="${c(o.id)}">이 이미지 제거</button>
        </div>`).join("")||'<p class="muted">첨부 이미지가 없습니다.</p>'}</div>`,document.getElementById("add-cong-image").onclick=()=>document.getElementById("cong-image").click(),document.getElementById("cong-image").onchange=o=>o.target.files.length&&Wn(e,t,[...o.target.files]),n.querySelectorAll("[data-del-page]").forEach(o=>{o.onclick=async()=>{await H(b(u,"notices",e,"items",t,"pages",o.dataset.delPage)),Je(e,t)}})}catch(a){n.innerHTML=`<p class="err">첨부 이미지 확인 실패: ${c(a.message)}</p>`}}}async function Wn(e,t,n){const a=document.getElementById("item-pages");try{const s=await x(I(u,"notices",e,"items",t,"pages"));let o=qe(s.docs.map(i=>({id:i.id,...i.data()})));for(const i of n){const{dataUrl:l}=await He(i);await S(b(u,"notices",e,"items",t,"pages",String(o)),{index:o,dataUrl:l,updatedBy:m.uid}),o+=1}await z(b(u,"notices",e,"items",t),{updatedAt:v(),updatedBy:m.uid}),Je(e,t)}catch(s){a.innerHTML=`<p class="err">이미지 추가 실패: ${c(s.message)}</p>`}}async function Jn(e){g(`<h1>${c(F[e]||e)}</h1><p class="muted">불러오는 중…</p>`);let t={};try{const a=await R(b(u,"notices",e));t=a.exists()?a.data():{key:e}}catch{t={key:e}}g(`
    <p class="eyebrow">${c(A())}</p>
    <h1>${c(F[e]||e)} 편집</h1>
    <label>제목</label>
    <input id="title" value="${c(t.title||"")}" />
    <label>부제 (선택)</label>
    <input id="subtitle" value="${c(t.subtitle||"")}" />
    <label>내용</label>
    <div id="rich-editor" class="rich-editor"></div>
    <textarea id="body" class="editor-fallback">${c(t.plainText||t.body||"")}</textarea>
    <label class="chk"><input type="checkbox" id="visible" ${t.visible!==!1?"checked":""}/> 성원에게 표시</label>
    <label class="chk"><input type="checkbox" id="urgent" ${t.urgent?"checked":""}/> 긴급 (빨간 강조)</label>
    <button class="primary" id="save">저장</button>
    <p id="msg" class="savemsg"></p>
    <button class="link" id="manage-images">📎 첨부 이미지·PDF 관리 (추가·삭제·교체)</button>
    <button class="link" id="back">← 뒤로</button>
  `),B(),document.getElementById("manage-images").onclick=()=>{C=e,Lt()};let n=null;try{const{mountRichNoticeEditor:a}=await Z(async()=>{const{mountRichNoticeEditor:s}=await import("./rich-editor-BAnJyzlj.js");return{mountRichNoticeEditor:s}},[]);n=a({root:document.getElementById("rich-editor"),content:t.bodyJson?W(t):t.bodyHtml||W(t)}),se=n,document.getElementById("body").hidden=!0}catch{const s=document.getElementById("rich-editor");s.innerHTML='<p class="err">문서 편집기를 불러오지 못했습니다. 기본 입력창으로 저장합니다.</p>'}document.getElementById("save").onclick=async()=>{const a=document.getElementById("msg"),s=document.getElementById("title").value.trim();if(!s){a.textContent="제목을 입력하세요.";return}const o=n?n.getValue():{html:"",json:W({body:document.getElementById("body").value}),text:document.getElementById("body").value},i={key:e,category:t.category||"now",title:s,subtitle:document.getElementById("subtitle").value.trim(),...on(o),order:t.order||0,visible:document.getElementById("visible").checked,urgent:document.getElementById("urgent").checked,updatedAt:v(),updatedBy:m.uid};t.attachmentUrl&&(i.attachmentUrl=t.attachmentUrl),typeof t.pageCount=="number"&&(i.pageCount=t.pageCount),document.getElementById("save").disabled=!0,a.textContent="저장 중…";try{await S(b(u,"notices",e),i),a.innerHTML="✅ 저장되었습니다.",document.getElementById("save").disabled=!1}catch(l){document.getElementById("save").disabled=!1,a.innerHTML=`<span class="err">저장 실패: ${c(l.message)}</span>`}}}function Yn(e,t=24){const n=/^(\d{4})-(\d{2})$/.exec(e||"");let a=n?Number(n[1]):new Date().getFullYear(),s=n?Number(n[2]):new Date().getMonth()+1;const o=[];for(let i=0;i<t;i++)o.push(`${a}-${String(s).padStart(2,"0")}`),s-=1,s<1&&(s=12,a-=1);return o}function Xn(e){const t=/^(\d{4})-(\d{2})$/.exec(e||"");return t?`${t[1]}년 ${Number(t[2])}월`:e||"(보고월 미설정)"}function St(e,t){const n=Yn(t);return e&&!n.includes(e)&&n.push(e),`<div class="period-bar">
    <label for="period-select">보고월</label>
    <select id="period-select">${n.map(a=>`<option value="${c(a)}" ${a===e?"selected":""}>${c(Xn(a))}${a===t?" (현재 보고월)":""}</option>`).join("")}</select>
    ${e&&e!==t?'<button type="button" class="link" id="period-now">현재 보고월로</button>':""}
    <small class="muted">활동한 달 기준입니다. 예: 8월 활동 보고는 "8월"을 고르면 보이며, 제출은 9월 1~10일에 이루어집니다.</small>
  </div>`}function Nt(e){const t=document.getElementById("period-select");t&&(t.onchange=()=>e(t.value));const n=document.getElementById("period-now");n&&(n.onclick=()=>e(""))}async function At(e=""){const t=kt();g('<h1>봉사 보고 현황</h1><p class="muted">불러오는 중…</p>');try{const a=((await R(b(u,"config","app"))).data()||{}).reportPeriod||"",s=/^\d{4}-\d{2}$/.test(e)?e:a,o=await x(I(u,"groups",t,"members")),i=[];o.forEach(y=>{const f=y.data();f.active!==!1&&i.push({id:y.id,...f})}),i.sort((y,f)=>(y.seq||0)-(f.seq||0));const l=new Set,r={};s&&(await x(I(u,"reports",s,"groups",t,"members"))).forEach(f=>{l.add(f.id),r[f.id]={id:f.id,...f.data()}});const d=i.filter(y=>!l.has(y.id)),p=/^(\d{4})-(\d{2})$/.exec(s),h=p?`${p[1]}년 ${Number(p[2])}월`:s||"(보고월 미설정)",k=i.map(y=>{const f=l.has(y.id);return`<div class="rrow ${f?"":"miss"}"><span>${c(y.name)}</span><span class="${f?"okb":"missb"}">${f?"제출 ✓":"미제출"}</span></div>`}).join(""),w=i.map(y=>{const f=l.has(y.id);return`<div class="rrow report-row ${f?"":"miss"}">
        <span class="report-member">
          <b>${c(y.name)}</b>
          ${f?Pt(r[y.id]):'<small class="muted">아직 보고가 없습니다.</small>'}
        </span>
        <span class="${f?"okb":"missb"}">${f?"제출 완료":"미제출"}</span>
      </div>`}).join("");g(`
      <p class="eyebrow">${c($[t]||t)} 감독자·보조자</p>
      <h1>봉사 보고 현황</h1>
      ${St(s,a)}
      <p class="sum">${c(h)} · 제출 <b>${l.size}</b> / 성원 ${i.length} · 미제출 <b>${d.length}</b></p>
      ${d.length?`<button class="primary" id="copy">미제출자 이름 복사 (${d.length})</button>`:""}
      <div class="rlist">${w||'<p class="muted">명단이 없습니다.</p>'}</div>
      <button class="link" id="back">← 뒤로</button>
    `),B(),Nt(y=>At(y));const M=document.getElementById("copy");M&&(M.onclick=async()=>{try{await navigator.clipboard.writeText(d.map(y=>y.name).join(", ")),M.textContent="복사됨 ✓"}catch{M.textContent=d.map(y=>y.name).join(", ")}})}catch(n){g(`<h1>봉사 보고 현황</h1><p class="err">${c(n.message)}</p><button class="link" id="back">← 뒤로</button>`),B()}}function Pt(e={}){const t=e.participated===!0,n=Number(e.bibleStudies)||0,a=Number(e.hours)||0,s=e.pioneerType||(e.auxiliaryPioneer?"auxiliary":""),o={regular:"정규 파이오니아",auxiliary:"보조 파이오니아",special:"특별 파이오니아"}[s]||"",i=[t?"봉사 참여":"봉사 참여 없음",`성서 연구 ${n}건`];(o||a)&&i.push(`${o||"시간 보고"} ${a}시간`);const l=Tt(e.submittedAt);l&&i.push(`제출 ${l}`);const r=String(e.memo||"").trim();return r&&i.push(`메모: ${r.slice(0,80)}`),`<small class="report-detail">${i.map(c).join(" · ")}</small>`}function Tt(e){let t=null;if(e?.toDate)t=e.toDate();else if(e instanceof Date)t=e;else if(typeof e=="string"||typeof e=="number"){const n=new Date(e);Number.isNaN(n.getTime())||(t=n)}return t?t.toLocaleString("ko-KR",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}):""}async function ue(e=""){const t=kt();g('<h1>우리 집단 소식</h1><p class="muted">불러오는 중…</p>');let n=[],a="";try{(await x(we(I(u,"boards",t,"posts"),ke("sort","desc")))).forEach(l=>n.push({id:l.id,...l.data()}))}catch{}try{const i=await R(b(u,"boards",t));i.exists()&&(a=(i.data().news||"").trim())}catch{}const s=n.map(i=>`
    <div class="rrow"><span>${c(i.title||"(제목 없음)")}</span>
      <span><button class="mini" data-edit="${c(i.id)}">수정</button> <button class="mini del" data-del="${c(i.id)}">삭제</button></span>
    </div>`).join("");g(`
    <p class="eyebrow">${c($[t]||t)} 감독자·보조자</p>
    <h1>우리 집단 소식</h1>
    <p class="muted">우리 집단 성원에게만 보입니다. 여러 게시물을 올리면 성원이 선택해서 봅니다.</p>
    ${e?`<p class="savemsg">${c(e)}</p>`:""}
    <button class="primary" id="add">+ 새 게시물</button>
    <div class="rlist">${s||'<p class="muted">등록된 게시물이 없습니다.</p>'}</div>
    ${a?`<div class="legacy-news"><p class="muted">이전 단일 소식(구버전):</p>
      <div class="body">${c(a).replace(/\r?\n/g,"<br>")}</div>
      <button class="link" id="clearlegacy">이 소식 삭제</button></div>`:""}
    <button class="link" id="back">← 뒤로</button>
  `),B(),document.getElementById("add").onclick=()=>Me(t,null),document.querySelectorAll("[data-edit]").forEach(i=>i.onclick=()=>Me(t,n.find(l=>l.id===i.dataset.edit))),document.querySelectorAll("[data-del]").forEach(i=>i.onclick=async()=>{if(confirm("이 게시물을 삭제할까요? 첨부 이미지도 함께 삭제됩니다.")){try{const l=await x(I(u,"boards",t,"posts",i.dataset.del,"pages"));for(const r of l.docs)await H(r.ref)}catch{}await H(b(u,"boards",t,"posts",i.dataset.del)),ue("삭제되었습니다.")}});const o=document.getElementById("clearlegacy");o&&(o.onclick=async()=>{confirm("이전 단일 소식을 삭제할까요?")&&(await S(b(u,"boards",t),{groupKey:t,news:"",updatedBy:m.uid}),ue("이전 소식을 삭제했습니다."))})}function Me(e,t){const n=!!t;g(`
    <p class="eyebrow">${c($[e]||e)} 감독자·보조자</p>
    <h1>${n?"게시물 수정":"새 게시물"}</h1>
    <label>제목</label>
    <input id="p_title" value="${c(t&&t.title||"")}" placeholder="예: 7월 6주 · 여호와의 친구가 되세요" />
    <label>내용</label>
    <textarea id="p_body" placeholder="게시물 내용">${c(t&&t.body||"")}</textarea>
    <button class="primary" id="save">저장</button>
    <p id="msg" class="savemsg"></p>
    <div id="post-pages"></div>
    <button class="link" id="back2">← 목록</button>
  `),document.getElementById("back2").onclick=()=>ue(),n?Ye(e,t.id):document.getElementById("post-pages").innerHTML='<p class="muted">사진·포스터 첨부는 먼저 저장한 뒤 사용할 수 있습니다.</p>',document.getElementById("save").onclick=async()=>{const a=document.getElementById("p_title").value.trim(),s=document.getElementById("p_body").value,o=document.getElementById("msg");if(!a){o.textContent="제목을 입력하세요.";return}document.getElementById("save").disabled=!0,o.textContent="저장 중…";try{const i=new Date,l=n?t.id:"P"+i.getFullYear()+String(i.getMonth()+1).padStart(2,"0")+String(i.getDate()).padStart(2,"0")+Math.floor(performance.now()),r=n&&typeof t.sort=="number"?t.sort:+`${i.getFullYear()}${String(i.getMonth()+1).padStart(2,"0")}${String(i.getDate()).padStart(2,"0")}`;if(await S(b(u,"boards",e,"posts",l),{title:a,body:s,sort:r,createdAt:t&&t.createdAt||v(),updatedAt:v(),updatedBy:m.uid}),!n){Me(e,{id:l,title:a,body:s,sort:r});const d=document.getElementById("msg");d&&(d.textContent="저장되었습니다. 아래에서 사진·포스터를 추가할 수 있습니다.");return}ue("저장되었습니다.")}catch(i){document.getElementById("save").disabled=!1,o.innerHTML=`<span class="err">저장 실패: ${c(i.message)}</span>`}}}async function Ye(e,t){const n=document.getElementById("post-pages");if(n){n.innerHTML='<p class="muted">첨부 이미지 확인 중…</p>';try{const a=await x(I(u,"boards",e,"posts",t,"pages")),s=Re(a.docs.map(o=>({id:o.id,...o.data()})));n.innerHTML=`
      <h2 class="sec">첨부 이미지</h2>
      <input type="file" id="board-image" accept="image/*" multiple hidden />
      <button class="primary soft" id="add-board-image">🖼️ 사진/이미지 추가</button>
      <div class="thumbs existing-thumbs">${s.map(o=>`
        <div class="thumb">
          <img src="${c(o.dataUrl)}" alt="첨부 이미지 ${c(o.index||o.id)}" />
          <span>${c(o.index||o.id)}번 · ${Math.round(String(o.dataUrl||"").length/1024)}KB</span>
          <button class="mini del" data-del-page="${c(o.id)}">이 이미지 제거</button>
        </div>`).join("")||'<p class="muted">첨부 이미지가 없습니다.</p>'}</div>`,document.getElementById("add-board-image").onclick=()=>document.getElementById("board-image").click(),document.getElementById("board-image").onchange=o=>o.target.files.length&&Qn(e,t,[...o.target.files]),n.querySelectorAll("[data-del-page]").forEach(o=>{o.onclick=async()=>{await H(b(u,"boards",e,"posts",t,"pages",o.dataset.delPage)),Ye(e,t)}})}catch(a){n.innerHTML=`<p class="err">첨부 이미지 확인 실패: ${c(a.message)}</p>`}}}async function Qn(e,t,n){const a=document.getElementById("post-pages");try{a.insertAdjacentHTML("afterbegin",'<p class="muted">이미지를 올리는 중…</p>');const s=await x(I(u,"boards",e,"posts",t,"pages"));let o=qe(s.docs.map(i=>({id:i.id,...i.data()})));for(const i of n){const{dataUrl:l}=await He(i);await S(b(u,"boards",e,"posts",t,"pages",String(o)),{index:o,dataUrl:l,updatedBy:m.uid}),o+=1}Ye(e,t)}catch(s){a.innerHTML=`<p class="err">이미지 추가 실패: ${c(s.message)}</p>`}}function Lt(){const e=Ve().filter(o=>!rt(o));if(!e.length){g(`
      <p class="eyebrow">${c(A())}</p>
      <h1>첨부 이미지·PDF 관리</h1>
      <p class="muted">회중 광고·지부 서신·새 소식의 첨부는 광고 글 편집 → 각 목록에서 글마다 추가·삭제하세요.</p>
      <button class="link" id="back">← 뒤로</button>
    `),B();return}g(`
    <p class="eyebrow">${c(A())}</p>
    <h1>첨부 이미지·PDF 관리</h1>
    <p class="muted">사진·PDF를 본문 아래에 첨부하고, <b>이미지별로 삭제·교체</b>할 수 있습니다.
    PDF에 장로용 부분이 있으면 <b>회중용 페이지만 선택</b>하세요.</p>
    <label>어느 광고에?</label>
    <select id="nkey">${e.map(o=>`<option value="${o}" ${o===C?"selected":""}>${c(F[o])} (${o})</option>`).join("")}</select>
    <input type="file" id="file" accept="application/pdf" hidden />
    <input type="file" id="imageFile" accept="image/*" multiple hidden />
    <button class="primary" id="pick">📄 PDF 선택</button>
    <button class="primary soft" id="pickImage">🖼️ 사진/이미지 추가</button>
    <button class="link" id="remove">선택한 광고의 게시 이미지 모두 제거</button>
    <div id="existing"></div>
    <div id="work"></div>
    <button class="link" id="back">← 뒤로</button>
  `),B();const t=document.getElementById("file"),n=document.getElementById("imageFile"),a=document.getElementById("nkey"),s=()=>Xe(a.value);s(),a.onchange=s,document.getElementById("pick").onclick=()=>{C=document.getElementById("nkey").value,t.click()},t.onchange=()=>t.files[0]&&Sa(t.files[0]),document.getElementById("pickImage").onclick=()=>{C=document.getElementById("nkey").value,n.click()},n.onchange=()=>n.files.length&&Zn([...n.files]),document.getElementById("remove").onclick=async()=>{const o=document.getElementById("nkey").value,i=document.getElementById("work");i.innerHTML='<p class="muted">제거 중…</p>';try{const l=await x(I(u,"notices",o,"pages"));for(const r of l.docs)await H(r.ref);await xe(o),i.innerHTML=`<p class="muted">✅ '${c(F[o]||o)}' 게시 이미지 ${l.size}개 제거됨.</p>`,s()}catch(l){i.innerHTML=`<p class="err">제거 실패: ${c(l.message)}</p>`}}}async function Xe(e=C){const t=document.getElementById("existing");if(!(!t||!e)){t.innerHTML='<p class="muted">게시 이미지 확인 중…</p>';try{const n=await x(I(u,"notices",e,"pages")),a=Re(n.docs.map(s=>({id:s.id,...s.data()})));if(!a.length){t.innerHTML='<p class="muted">현재 게시된 이미지가 없습니다.</p>';return}t.innerHTML=`
      <p class="muted">현재 게시 이미지 ${a.length}개</p>
      <div class="thumbs existing-thumbs">${a.map(s=>`
        <div class="thumb">
          <img src="${c(s.dataUrl)}" alt="게시 이미지 ${c(s.index||s.id)}" />
          <span>${c(s.index||s.id)}번 · ${Math.round(String(s.dataUrl||"").length/1024)}KB</span>
          <button class="mini del image-remove" data-id="${c(s.id)}">이 이미지 제거</button>
        </div>`).join("")}</div>`,t.querySelectorAll("[data-id]").forEach(s=>{s.onclick=async()=>{await H(b(u,"notices",e,"pages",s.dataset.id)),await xe(e),Xe(e)}})}catch(n){t.innerHTML=`<p class="err">게시 이미지 확인 실패: ${c(n.message)}</p>`}}}async function Zn(e){const t=C||document.getElementById("nkey").value,n=document.getElementById("work");n.innerHTML=`<p class="muted">이미지 압축 중… 0/${e.length}</p>`;try{const a=await x(I(u,"notices",t,"pages"));let s=qe(a.docs.map(l=>({id:l.id,...l.data()}))),o=0;for(const l of e){n.querySelector("p").textContent=`이미지 압축 중… ${o+1}/${e.length} (${l.name})`;const{dataUrl:r}=await He(l);await S(b(u,"notices",t,"pages",String(s)),{index:s,dataUrl:r,updatedBy:m.uid}),s+=1,o+=1}n.innerHTML=`<p class="muted">✅ 이미지 ${o}개 추가 완료 — 성원 화면 본문 아래에 표시됩니다.</p>`,await xe(t),Xe(t);const i=document.getElementById("imageFile");i&&(i.value="")}catch(a){n.innerHTML=`<p class="err">이미지 추가 실패: ${c(a.message)}</p>`}}const Mt=[["chairman","사회"],["watchtowerReader","낭독"],["closingPrayer","기도"]],ea=[["","일반"],["circuit","순회감독자 강연"],["special","특별강연"],["convention","지역대회"],["assembly","순회대회"]],nt={circuit:"순회방문",special:"특별",convention:"지역대회",assembly:"순회대회"};function fe(e){return e==="convention"||e==="assembly"}function at(e){return(e&&e.talkType)==="circuit"?[["chairman","사회"]]:Mt}const ta={circuit:{speakerName:"순회감독자"},special:{title:"특별공개강연"},convention:{title:"지역대회"},assembly:{title:"순회대회"}};let N={rows:[],removed:[]};async function _t(e=""){g('<h1>공개강연 계획</h1><p class="muted">불러오는 중…</p>'),N={rows:[],removed:[]};try{(await x(we(I(u,"talks"),ke("date")))).forEach(n=>N.rows.push({id:n.id,...n.data()}))}catch{}ge(e)}function ge(e=""){const t=N.rows.filter(s=>me(s.talkNo,s.date)).length,n=N.rows.map((s,o)=>`
    <tr>
      <td><input class="tk-in" data-i="${o}" data-f="date" value="${c(s.date||"")}" placeholder="2026-07-05"></td>
      <td><select class="tk-type" data-i="${o}">${ea.map(([i,l])=>`<option value="${i}"${(s.talkType||"")===i?" selected":""}>${c(l)}</option>`).join("")}</select></td>
      <td><input class="tk-in" data-i="${o}" data-f="speakerCong" value="${c(s.speakerCong||"")}" placeholder="회중"></td>
      <td><input class="tk-in" data-i="${o}" data-f="speakerName" value="${c(s.speakerName||"")}" placeholder="연사"></td>
      <td><input class="tk-in tk-no${me(s.talkNo,s.date)?" tk-retired":""}" data-i="${o}" data-f="talkNo" value="${c(s.talkNo||"")}" placeholder="번호" inputmode="numeric"${fe(s.talkType)?" disabled":""}></td>
      <td><input class="tk-in tk-title" data-i="${o}" data-f="title" value="${c(s.title||"")}" placeholder="${s.talkType?"연제 직접 입력":"번호 입력 시 자동 완성"}">
        <div class="tk-warn" data-i="${o}"${me(s.talkNo,s.date)?"":" hidden"}>⚠️ ${et.replace(/-/g,".")}부터 사용 중지된 골자입니다 (45분 골자)</div></td>
      <td class="tk-delcell"><button class="mini del" data-del="${o}" title="행 삭제">✕</button></td>
    </tr>`).join("");g(`
    <p class="eyebrow">${c(A())}</p>
    <h1>공개강연 계획</h1>
    <p class="muted"><b>번호</b>를 입력하면 <b>연제</b>가 자동 완성됩니다. 예외 일정은 <b>종류</b>를 선택하세요
      (순회감독자 강연·특별강연=연제 직접 입력, 지역대회·순회대회=회중 강연 없음).<br>
      사회·낭독·기도는 회중 조정자가 배정합니다.</p>
    ${t?`<p class="warnbox">⚠️ <b>${t}건</b>이 ${c(et.replace(/-/g,"."))}부터
      <b>사용 중지된 45분 골자</b>입니다. 다른 강연으로 조정해 주세요.</p>`:""}
    ${e?`<p class="savemsg">${c(e)}</p>`:""}
    <div class="talk-edit-wrap">
      <table class="talk-edit">
        <thead><tr><th>일자</th><th>종류</th><th>회중명</th><th>연사</th><th>번호</th><th>연 제</th><th></th></tr></thead>
        <tbody>${n||""}</tbody>
      </table>
    </div>
    <button class="link" id="addrow">+ 행 추가</button>
    <button class="primary" id="saveAll">전체 저장</button>
    <p id="msg" class="savemsg"></p>
    <button class="link" id="back">← 뒤로</button>
  `),B();const a=s=>{const o=N.rows[s],i=me(o.talkNo,o.date),l=document.querySelector(`.tk-warn[data-i="${s}"]`);l&&(l.hidden=!i);const r=document.querySelector(`.tk-no[data-i="${s}"]`);r&&r.classList.toggle("tk-retired",i)};document.querySelectorAll(".tk-in").forEach(s=>{s.oninput=()=>{const o=Number(s.dataset.i),i=s.dataset.f;if(N.rows[o][i]=s.value,i==="talkNo"){const l=en(s.value);if(l){N.rows[o].title=l;const r=document.querySelector(`.tk-title[data-i="${o}"]`);r&&(r.value=l)}}(i==="talkNo"||i==="date")&&a(o)}}),document.querySelectorAll(".tk-type").forEach(s=>{s.onchange=()=>{const o=Number(s.dataset.i),i=s.value;N.rows[o].talkType=i;const l=ta[i];if(l)for(const[r,d]of Object.entries(l))String(N.rows[o][r]||"").trim()||(N.rows[o][r]=d);ge()}}),document.getElementById("addrow").onclick=()=>{N.rows.push({date:"",speakerCong:"",speakerName:"",talkNo:"",title:"",talkType:"",chairman:"",watchtowerReader:"",closingPrayer:""}),ge()},document.querySelectorAll("[data-del]").forEach(s=>s.onclick=()=>{const o=Number(s.dataset.del),i=N.rows[o];i&&i.id&&N.removed.push(i.id),N.rows.splice(o,1),ge()}),document.getElementById("saveAll").onclick=na}async function na(){const e=document.getElementById("saveAll"),t=document.getElementById("msg");e.disabled=!0,e.textContent="저장 중…";try{let n=0;for(const a of N.rows){const s=String(a.date||"").trim();if(!s)continue;const o=a.id||"T"+s.replace(/\D/g,"")+Math.floor(performance.now())+n++;await S(b(u,"talks",o),{id:o,date:s,speakerCong:String(a.speakerCong||"").trim(),speakerName:String(a.speakerName||"").trim(),talkNo:fe(a.talkType)?"":String(a.talkNo||"").trim().replace(/\.$/,""),title:String(a.title||"").trim(),talkType:String(a.talkType||"").trim(),chairman:a.chairman||"",watchtowerReader:a.watchtowerReader||"",closingPrayer:a.closingPrayer||"",updatedBy:m.uid,updatedAt:v()}),a.id=o}for(const a of N.removed)await H(b(u,"talks",a));N.removed=[],_t("저장되었습니다.")}catch(n){e.disabled=!1,e.textContent="전체 저장",t.innerHTML=`<span class="err">저장 실패: ${c(n.message)}</span>`}}async function Dt(e=""){g('<h1>공개강연 임명</h1><p class="muted">불러오는 중…</p>');let t=[];try{(await x(we(I(u,"talks"),ke("date")))).forEach(i=>t.push({id:i.id,...i.data()}))}catch{}const n=o=>{const i=nt[o.talkType]||(o.talkNo?c(o.talkNo):"★"),l=c(Zt(o.talkNo,o.title)||nt[o.talkType]||"(제목 미정)");return`<button class="tk-chip${o.talkType?" tk-chip-x":""}" data-tip type="button">${i}<span class="tk-tip">${l}</span></button>`},a=t.map(o=>{if(fe(o.talkType))return`<tr class="ta-nomeet">
        <td class="ta-date">${c(st(o.date))}</td>
        <td colspan="4">${n(o)} <span class="muted">— 회중 공개강연 없음</span></td>
      </tr>`;const i=at(o),l=Mt.map(([r])=>i.some(([d])=>d===r)?`<td><input class="ta-in" id="a_${c(o.id)}_${r}" value="${c(o[r]||"")}" placeholder="이름"></td>`:'<td class="ta-na">—</td>').join("");return`<tr data-id="${c(o.id)}">
      <td class="ta-date">${c(st(o.date))}</td>
      <td class="ta-no">${n(o)}</td>
      ${l}
    </tr>`}).join("");g(`
    <p class="eyebrow">${c(A())}</p>
    <h1>공개강연 임명</h1>
    <p class="muted"><b>강연 번호</b>만 표시됩니다. 번호를 <b>탭</b>하면 제목이 뜹니다. 사회·낭독·기도만 배정하세요.</p>
    ${e?`<p class="savemsg">${c(e)}</p>`:""}
    <div class="talk-assign-wrap">
      <table class="talk-assign-tbl">
        <thead><tr><th>일자</th><th>강연</th><th>사회</th><th>낭독</th><th>기도</th></tr></thead>
        <tbody>${a||'<tr><td colspan="5" class="muted">계획된 강연이 없습니다.</td></tr>'}</tbody>
      </table>
    </div>
    ${t.length?'<button class="primary" id="saveAll">전체 저장</button>':""}
    <p id="msg" class="savemsg"></p>
    <button class="link" id="back">← 뒤로</button>
  `),B(),document.querySelectorAll(".tk-chip[data-tip]").forEach(o=>o.onclick=i=>{i.stopPropagation();const l=o.classList.contains("show");document.querySelectorAll(".tk-chip.show").forEach(r=>r.classList.remove("show")),l||o.classList.add("show")}),document.addEventListener("click",()=>document.querySelectorAll(".tk-chip.show").forEach(o=>o.classList.remove("show")),{once:!0});const s=document.getElementById("saveAll");s&&(s.onclick=async()=>{s.disabled=!0,s.textContent="저장 중…";const o=document.getElementById("msg");let i=0;try{for(const l of t){if(fe(l.talkType))continue;const r={};let d=!1;at(l).forEach(([p])=>{const h=document.getElementById(`a_${l.id}_${p}`);if(!h)return;const k=h.value.trim();r[p]=k,k!==(l[p]||"")&&(d=!0)}),d&&(await z(b(u,"talks",l.id),{...r,updatedBy:m.uid,updatedAt:v()}),i++)}Dt(`${i}건 저장되었습니다.`)}catch(l){s.disabled=!1,s.textContent="전체 저장",o.innerHTML=`<span class="err">저장 실패: ${c(l.message)}</span>`}})}function st(e){const t=/^\d{4}-(\d{2})-(\d{2})/.exec(String(e||""));return t?`${Number(t[1])}/${Number(t[2])}`:String(e||"")}async function $e(e=""){g('<h1>집단 방문 계획</h1><p class="muted">불러오는 중…</p>');let t=[];try{(await x(we(I(u,"visits"),ke("date")))).forEach(s=>t.push({id:s.id,...s.data()}))}catch{}const n=t.map(a=>`
    <div class="rrow"><span>${c($[a.groupKey]||a.groupKey)} · ${c(a.date||"")}<br>
      <span class="muted">${c(a.withService||"")} ${c(a.memo||"")}</span></span>
      <span><button class="mini" data-edit="${c(a.id)}">수정</button> <button class="mini del" data-del="${c(a.id)}">삭제</button></span>
    </div>`).join("");g(`
    <p class="eyebrow">${c(A())}</p>
    <h1>집단 방문 계획</h1>
    ${e?`<p class="savemsg">${c(e)}</p>`:""}
    <button class="primary" id="add">+ 새 방문 추가</button>
    <div class="rlist">${n||'<p class="muted">등록된 방문 계획이 없습니다.</p>'}</div>
    <button class="link" id="back">← 뒤로</button>
  `),B(),document.getElementById("add").onclick=()=>ot(null),document.querySelectorAll("[data-edit]").forEach(a=>a.onclick=()=>ot(t.find(s=>s.id===a.dataset.edit))),document.querySelectorAll("[data-del]").forEach(a=>a.onclick=async()=>{confirm("이 방문 계획을 삭제할까요?")&&(await H(b(u,"visits",a.dataset.del)),$e("삭제되었습니다."))})}function ot(e){const t=!!e,n=Object.keys($).map(a=>`<option value="${a}" ${e&&e.groupKey===a?"selected":""}>${c($[a])}</option>`).join("");g(`
    <p class="eyebrow">${c(A())}</p>
    <h1>${t?"방문 수정":"새 방문"}</h1>
    <label>대상 집단</label><select id="gk">${n}</select>
    <label>날짜 (예: 2026-08-01)</label><input id="date" value="${c(e&&e.date||"")}" />
    <label>함께 할 봉사</label><input id="ws" value="${c(e&&e.withService||"")}" />
    <label>메모</label><textarea id="memo">${c(e&&e.memo||"")}</textarea>
    <button class="primary" id="save">저장</button>
    <p id="msg" class="savemsg"></p>
    <button class="link" id="back2">← 목록</button>
  `),document.getElementById("back2").onclick=()=>$e(),document.getElementById("save").onclick=async()=>{const a=document.getElementById("gk").value,s=document.getElementById("date").value.trim();if(!s){document.getElementById("msg").textContent="날짜를 입력하세요.";return}const o=t?e.id:"V"+a+s.replace(/\D/g,"")+Math.floor(performance.now()),i={id:o,groupKey:a,date:s,withService:document.getElementById("ws").value.trim(),memo:document.getElementById("memo").value.trim(),updatedBy:m.uid};try{await S(b(u,"visits",o),i),$e("저장되었습니다.")}catch(l){document.getElementById("msg").innerHTML=`<span class="err">${c(l.message)}</span>`}}}let _e=[],De=0;function X(){De+=1,_e.forEach(e=>{try{e()}catch{}}),_e=[]}async function aa(e=""){X();const t=Ie();if(!t.length){g('<h1>출판물 신청</h1><p class="err">출판물 신청 관리 권한이 없습니다.</p><button class="link" id="back">← 뒤로</button>'),B();return}if(Ee()&&t.length>1){Ce(e);return}Qe(t[0],e)}async function Ce(e=""){X(),g('<h1>출판물 신청</h1><p class="muted">전 집단 현황을 불러오는 중…</p>');try{const t=Ie(),n=[];for(const s of t){const{members:o}=await ee(s);n.push({groupKey:s,members:o,pubDoc:ie(null)})}const a=++De;it(n,e),t.forEach((s,o)=>{const i=Qt(b(u,"groups",s,"publicationDistributions",ze),l=>{a===De&&(n[o].pubDoc=ie(l.exists()?l.data():null),it(n))},()=>{});_e.push(i)})}catch(t){g(`<h1>출판물 신청</h1><p class="err">${c(t.message)}</p><button class="link" id="back">← 뒤로</button>`),B()}}function it(e,t=""){const n=Y.map(o=>({label:o.label,copies:0})),a=e.map(o=>{const i=bt(o.pubDoc,o.members);return i.rows.forEach((l,r)=>{n[r].copies+=l.copies}),{groupKey:o.groupKey,summary:i}}),s=n.reduce((o,i)=>o+i.copies,0);g(`
    <p class="eyebrow">봉사 감독자 · 실시간</p>
    <h1>출판물 신청 부수</h1>
    ${t?`<p class="savemsg">${c(t)}</p>`:""}
    <div class="pub-total">
      <b>회중 전체 ${s}부</b>
      <div class="pub-total-items">${n.map(o=>`<span>${c(o.label)} <b>${o.copies}</b></span>`).join("")}</div>
    </div>
    <table class="pub-overview">
      <thead><tr><th>집단</th>${Y.map(o=>`<th>${c(o.label)}</th>`).join("")}<th>계</th></tr></thead>
      <tbody>
        ${a.map(o=>`<tr data-group="${c(o.groupKey)}">
          <th>${c($[o.groupKey]||o.groupKey)}</th>
          ${o.summary.rows.map(i=>`<td>${i.copies||""}</td>`).join("")}
          <td class="pub-rowtotal">${o.summary.totalCopies||""}</td>
        </tr>`).join("")}
      </tbody>
    </table>
    <p class="muted small">집단에서 부수를 바꾸면 자동 반영됩니다. 집단을 누르면 성원별 부수를 편집합니다.</p>
    <button class="link" id="back">← 뒤로</button>
  `),document.querySelectorAll("tr[data-group]").forEach(o=>{o.onclick=()=>{X(),Qe(o.dataset.group)}}),document.getElementById("back").onclick=()=>{X(),j()}}async function Qe(e,t=""){X(),g('<h1>출판물 신청</h1><p class="muted">불러오는 중…</p>');try{const n=await sa(e);oa(n.groupKey,n.members,n.pubDoc,t)}catch(n){g(`<h1>출판물 신청</h1><p class="err">${c(n.message)}</p><button class="link" id="back">← 뒤로</button>`),B()}}async function sa(e){const{members:t}=await ee(e),n=await R(b(u,"groups",e,"publicationDistributions",ze)),a=ie(n.exists()?n.data():null);return{groupKey:e,members:t,pubDoc:a}}function oa(e,t,n,a=""){const s=t.filter(r=>r.active!==!1),o=bt(n,s),i=Ee()&&Ie().length>1;g(`
    <p class="eyebrow">${c($[e]||e)} · 출판물</p>
    <h1>출판물 신청 부수</h1>
    ${a?`<p class="savemsg">${c(a)}</p>`:""}
    <p class="pub-summary">${o.rows.map(r=>`<span>${c(r.label)} <b>${r.copies}</b></span>`).join("")}<span class="pub-summary-total">계 <b>${o.totalCopies}</b></span></p>
    <p class="muted small">부수만 입력하세요. 빈칸/0 = 미신청. 변동 시에만 수정하면 됩니다.</p>
    <table class="pub-grid">
      <thead>
        <tr><th class="pub-name">성원</th>${Y.map(r=>`<th>${c(r.label)}</th>`).join("")}</tr>
      </thead>
      <tbody>
        ${s.map(r=>`
          <tr>
            <th class="pub-name">${c(r.name||r.id)}</th>
            ${Y.map(d=>{const p=Hn(n,d.key,r.id);return`<td><input class="pub-count" inputmode="numeric" pattern="[0-9]*" maxlength="2" data-item="${c(d.key)}" data-member="${c(r.id)}" value="${p>0?p:""}" aria-label="${c(r.name||r.id)} ${c(d.label)}" /></td>`}).join("")}
          </tr>`).join("")}
      </tbody>
    </table>
    <button class="primary" id="pub-save">저장</button>
    <p id="pub-msg" class="savemsg"></p>
    ${i?'<button class="link" id="pub-overview">← 전체 현황</button>':""}
    <button class="link" id="back">← 뒤로</button>
  `),document.querySelectorAll(".pub-count").forEach(r=>{r.oninput=()=>{r.value=r.value.replace(/[^0-9]/g,"").slice(0,2)}});const l=document.getElementById("pub-overview");l&&(l.onclick=()=>Ce()),document.getElementById("back").onclick=()=>i?Ce():j(),document.getElementById("pub-save").onclick=async()=>{try{const r=ie(n);r.createdAt=n.createdAt,document.querySelectorAll(".pub-count").forEach(p=>{qn(r,p.dataset.item,p.dataset.member,p.value)});const d=Rn(r,m.uid,v());n.createdAt||(d.createdAt=v()),await S(b(u,"groups",e,"publicationDistributions",ze),d),Qe(e,"저장되었습니다.")}catch(r){document.getElementById("pub-msg").innerHTML=`<span class="err">저장 실패: ${c(r.message)}</span>`}}}async function J(e=""){const t=Et();if(!t.length){g('<h1>비상연락처·주소록</h1><p class="err">주소록 열람 권한이 없습니다.</p><button class="link" id="back">← 뒤로</button>'),B();return}g('<h1>비상연락처·주소록</h1><p class="muted">불러오는 중…</p>');try{const n=await ia(t);g(`
      <p class="eyebrow">${re()?"회중 서기":c(A())}</p>
      <h1>비상연락처·주소록</h1>
      ${e?`<p class="savemsg">${c(e)}</p>`:""}
      <div class="member-toolbar contacts-toolbar">
        <input id="contact-search" placeholder="이름·연락처·주소 검색" />
        <select id="contact-group">
          <option value="">전체 집단</option>
          ${t.map(l=>`<option value="${l}">${c($[l])}</option>`).join("")}
        </select>
      </div>
      ${re()?`
        <div class="member-toolbar">
          <button class="primary" id="new-contact">+ 새 연락처</button>
          <input type="file" id="contacts-xlsx" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden />
          <button class="primary soft" id="import-xlsx">엑셀 이관</button>
        </div>`:'<p class="muted">읽기 전용입니다. 수정은 서기에게 요청하세요.</p>'}
      <div id="contacts-list"></div>
      <p id="contacts-msg" class="savemsg"></p>
      <button class="link" id="back">← 뒤로</button>
    `),B();const a=()=>ca(n);document.getElementById("contact-search").oninput=a,document.getElementById("contact-group").onchange=a,a();const s=document.getElementById("new-contact");s&&(s.onclick=()=>Ct(t[0]));const o=document.getElementById("import-xlsx"),i=document.getElementById("contacts-xlsx");o&&i&&(o.onclick=()=>i.click(),i.onchange=()=>i.files[0]&&la(i.files[0]))}catch(n){g(`<h1>비상연락처·주소록</h1><p class="err">${c(n.message)}</p><button class="link" id="back">← 뒤로</button>`),B()}}async function ia(e){const t=[];for(const n of e)(await x(I(u,"groups",n,"emergencyContacts"))).forEach(s=>t.push({id:s.id,groupKey:n,...s.data()}));return t.sort((n,a)=>L.indexOf(n.groupKey)-L.indexOf(a.groupKey)||String(n.name||"").localeCompare(String(a.name||""),"ko")),t}function ca(e){const t=document.getElementById("contacts-list"),n=document.getElementById("contact-search").value.trim().toLowerCase(),a=document.getElementById("contact-group").value,s=re(),o=e.filter(i=>(!a||i.groupKey===a)&&(s||i.active!==!1)&&(!n||Tn(i,$[i.groupKey]).includes(n)));t.innerHTML=`
    <p class="muted">총 ${o.length}명</p>
    <div class="contact-list">${o.map(i=>`
      <div class="contact-card ${i.active===!1?"inactive":""}">
        <div>
          <b>${c(i.name||"(이름 없음)")}</b>
          <span class="badge-soft">${c($[i.groupKey]||i.groupKey)}</span>
          ${i.active===!1?'<span class="muted"> · 비활성</span>':""}
          <div class="contact-lines">
            ${i.phone?`<span>본인: ${c(i.phone)}</span>`:""}
            ${i.address?`<span>주소: ${c(i.address)}</span>`:""}
            ${i.emergencyName||i.emergencyPhone?`<span>비상: ${c(i.emergencyName||"")} ${c(i.emergencyPhone||"")}${i.relation?" · "+c(i.relation):""}</span>`:""}
            ${i.memo?`<span>메모: ${c(i.memo)}</span>`:""}
          </div>
        </div>
        ${s?`<div class="member-actions">
          <button class="mini" data-edit-contact="${c(i.groupKey)}:${c(i.id)}">수정</button>
          <button class="mini ${i.active===!1?"":"del"}" data-toggle-contact="${c(i.groupKey)}:${c(i.id)}">${i.active===!1?"활성":"비활성"}</button>
        </div>`:""}
      </div>`).join("")||'<p class="muted">표시할 연락처가 없습니다.</p>'}</div>
  `,s&&(t.querySelectorAll("[data-edit-contact]").forEach(i=>{i.onclick=()=>{const[l,r]=i.dataset.editContact.split(":");Ct(l,e.find(d=>d.groupKey===l&&d.id===r))}}),t.querySelectorAll("[data-toggle-contact]").forEach(i=>{i.onclick=async()=>{const[l,r]=i.dataset.toggleContact.split(":"),d=e.find(p=>p.groupKey===l&&p.id===r);d&&(await z(b(u,"groups",l,"emergencyContacts",r),{active:d.active===!1,updatedBy:m.uid,updatedAt:v()}),J(d.active===!1?"활성 처리했습니다.":"비활성 처리했습니다."))}}))}function Ct(e,t=null){if(!re())return J();const n=!!t?.id,a=(s,o,i="")=>`
    <label>${o}</label>
    <input id="${s}" value="${c(i)}" />`;g(`
    <p class="eyebrow">회중 서기</p>
    <h1>${n?"연락처 수정":"새 연락처"}</h1>
    <label>집단</label>
    <select id="groupKey">${Rt(e)}</select>
    ${a("name","이름",t?.name||"")}
    ${a("phone","본인 연락처",t?.phone||"")}
    ${a("address","주소",t?.address||"")}
    ${a("emergencyName","비상연락처 이름",t?.emergencyName||"")}
    ${a("emergencyPhone","비상연락처 전화",t?.emergencyPhone||"")}
    ${a("relation","관계",t?.relation||"")}
    <label>메모</label>
    <textarea id="memo">${c(t?.memo||"")}</textarea>
    <label class="chk"><input type="checkbox" id="active" ${t?.active!==!1?"checked":""}/> 활성</label>
    <button class="primary" id="save">저장</button>
    <p id="msg" class="savemsg"></p>
    <button class="link" id="back">← 주소록</button>
  `),document.getElementById("back").onclick=()=>J(),document.getElementById("save").onclick=async()=>{const s=document.getElementById("groupKey").value,o=n&&s===t.groupKey?t.id:b(I(u,"groups",s,"emergencyContacts")).id;try{const i=pt({name:document.getElementById("name").value,phone:document.getElementById("phone").value,address:document.getElementById("address").value,emergencyName:document.getElementById("emergencyName").value,emergencyPhone:document.getElementById("emergencyPhone").value,relation:document.getElementById("relation").value,memo:document.getElementById("memo").value,active:document.getElementById("active").checked,createdAt:t?.createdAt},m.uid,v());i.createdAt||(i.createdAt=v()),await S(b(u,"groups",s,"emergencyContacts",o),i),n&&s!==t.groupKey&&await z(b(u,"groups",t.groupKey,"emergencyContacts",t.id),{active:!1,updatedBy:m.uid,updatedAt:v()}),J("저장되었습니다.")}catch(i){document.getElementById("msg").innerHTML=`<span class="err">저장 실패: ${c(i.message)}</span>`}}}async function la(e){const t=document.getElementById("contacts-msg");t.textContent="엑셀 파일을 읽는 중…";try{const{parseEmergencyContactXlsx:n}=await Z(async()=>{const{parseEmergencyContactXlsx:r}=await import("./contact-xlsx-BrN1bVci.js");return{parseEmergencyContactXlsx:r}},__vite__mapDeps([0,1,2])),a=await n(e,$);if(!a.total){t.innerHTML='<span class="err">가져올 연락처를 찾지 못했습니다.</span>';return}if(!confirm(`엑셀에서 ${a.total}명을 가져옵니다. 기존 같은 이름/연락처 ID는 덮어쓸 수 있습니다. 진행할까요?`)){t.textContent="취소했습니다.";return}let s=be(u),o=0,i=0;for(const[r,d]of Object.entries(a.groups))for(let p=0;p<d.length;p+=1){const h=pt({...d[p],createdAt:v()},m.uid,v()),k=Ln(d[p],p);s.set(b(u,"groups",r,"emergencyContacts",k),h),o+=1,i+=1,i>=400&&(await s.commit(),s=be(u),i=0)}i&&await s.commit();const l=a.skippedGroups.length?` 알 수 없는 집단명: ${a.skippedGroups.join(", ")}`:"";J(`엑셀 이관 완료: ${o}명.${l}`)}catch(n){t.innerHTML=`<span class="err">엑셀 이관 실패: ${c(n.message)}</span>`}}async function jt(e=""){g('<h1>회중 봉사 보고 현황</h1><p class="muted">불러오는 중…</p>');try{const n=((await R(b(u,"config","app"))).data()||{}).reportPeriod||"",a=/^\d{4}-\d{2}$/.test(e)?e:n,s=/^(\d{4})-(\d{2})$/.exec(a),o=s?`${s[1]}년 ${Number(s[2])}월`:a||"(보고월 미설정)",i=Object.keys($);let l=0,r=0;const d=[],p=[],h=[];for(const w of i){const M=await x(I(u,"groups",w,"members")),y=[];M.forEach(E=>{const P=E.data();P.active!==!1&&y.push({id:E.id,...P})}),y.sort((E,P)=>(E.seq||0)-(P.seq||0));const f=new Set,U={};a&&(await x(I(u,"reports",a,"groups",w,"members"))).forEach(P=>{f.add(P.id),U[P.id]={id:P.id,...P.data()}});const O=y.filter(E=>f.has(E.id)),K=y.filter(E=>!f.has(E.id));l+=y.length,r+=O.length;const Ht=O.filter(E=>(U[E.id]?.pioneerType||"")==="regular").length,Ot=O.filter(E=>(U[E.id]?.pioneerType||(U[E.id]?.auxiliaryPioneer?"auxiliary":""))==="auxiliary").length,Ft=O.reduce((E,P)=>E+(Number(U[P.id]?.bibleStudies)||0),0),Ut=O.reduce((E,P)=>E+(Number(U[P.id]?.hours)||0),0);h.push({보고월:o,집단:$[w]||w,성원수:y.length,제출:O.length,미제출:K.length,제출률:y.length?`${Math.round(O.length/y.length*100)}%`:"0%",성서연구합계:Ft,파이오니아시간합계:Ut,정규파이오니아:Ht,보조파이오니아:Ot}),y.forEach(E=>{const P=U[E.id]||{},zt=f.has(E.id);p.push(ra({periodLabel:o,groupLabel:$[w]||w,member:E,report:P,submitted:zt}))});const Kt=O.map(E=>`<div class="rrow report-row report-row-nested">
        <span class="report-member">
          <b>${c(E.name)}</b>
          ${Pt(U[E.id])}
        </span>
        <span class="okb">제출 완료</span>
      </div>`).join("");d.push(`<section class="report-group-block ${K.length?"miss":""}">
        <div class="rrow report-group-head"><span><b>${c($[w])}</b> 제출 ${O.length}/${y.length}
          ${K.length?`<br><span class="muted">미제출: ${c(K.map(E=>E.name).join(", "))}</span>`:""}</span>
          <span class="${K.length?"missb":"okb"}">${K.length?K.length+"명":"완료"}</span></div>
        ${Kt||'<p class="muted report-empty">제출된 보고가 없습니다.</p>'}
      </section>`)}g(`
      <p class="eyebrow">회중 서기</p>
      <h1>회중 봉사 보고 현황</h1>
      ${St(a,n)}
      <p class="sum">${c(o)} · 전체 제출 <b>${r}</b> / 성원 ${l} · 미제출 <b>${l-r}</b></p>
      <button class="primary" id="export-report-xlsx">엑셀 파일 다운로드</button>
      <div class="rlist">${d.join("")}</div>
      <button class="link" id="back">← 뒤로</button>
    `);const k=document.getElementById("export-report-xlsx");k&&(k.onclick=()=>da(p,h,o)),Nt(w=>jt(w)),B()}catch(t){g(`<h1>회중 봉사 보고 현황</h1><p class="err">${c(t.message)}</p><button class="link" id="back">← 뒤로</button>`),B()}}function ra({periodLabel:e,groupLabel:t,member:n,report:a,submitted:s}){const o=a.pioneerType||(a.auxiliaryPioneer?"auxiliary":""),i={regular:"정규 파이오니아",auxiliary:"보조 파이오니아",special:"특별 파이오니아"}[o]||"";return{보고월:e,집단:t,이름:n.name||a.memberName||"",제출여부:s?"제출 완료":"미제출",봉사참여:s?a.participated===!0?"참여":"참여 없음":"",성서연구:s?String(Number(a.bibleStudies)||0):"",파이오니아구분:s?i:"",시간:s&&(i||Number(a.hours))?String(Number(a.hours)||0):"",메모:s?String(a.memo||""):"",제출시각:s?Tt(a.submittedAt):""}}async function da(e,t,n){const a=await Z(()=>import("./xlsx-CNerDvZX.js"),[]),s=a.utils.book_new(),o=e.slice(),i=o.filter(f=>f.제출여부==="제출 완료"),l=i.filter(f=>!f.파이오니아구분),r=i.filter(f=>f.파이오니아구분==="정규 파이오니아"),d=i.filter(f=>f.파이오니아구분==="보조 파이오니아"),p=o.filter(f=>f.제출여부==="미제출").map(f=>({보고월:f.보고월,집단:f.집단,이름:f.이름,제출여부:f.제출여부}));V(a,s,"전체 보고",o),V(a,s,"일반 참여",l),V(a,s,"정규 파이오니아",r),V(a,s,"보조 파이오니아",d),V(a,s,"미제출",p),V(a,s,"집단별 집계",t);const h=String(n||"봉사보고").replace(/[\\/:*?"<>|]/g,"").replace(/\s+/g,"_"),k=a.write(s,{bookType:"xlsx",type:"array"}),w=new Blob([k],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),M=URL.createObjectURL(w),y=document.createElement("a");y.href=M,y.download=`회중_봉사보고_${h}.xlsx`,document.body.appendChild(y),y.click(),y.remove(),URL.revokeObjectURL(M)}function V(e,t,n,a){const s=e.utils.json_to_sheet(a.length?a:[{}]),o=a.length?Object.keys(a[0]):[];o.length&&(s["!cols"]=o.map(i=>({wch:Math.max(10,i.length+4,...a.map(l=>String(l[i]??"").length+2).slice(0,80))})),s["!autofilter"]={ref:e.utils.encode_range(e.utils.decode_range(s["!ref"]))}),e.utils.book_append_sheet(t,s,n)}function Ze(){return m?.claims?.canWriteCongMembers===!0}function Rt(e=""){return L.map(t=>`<option value="${t}" ${e===t?"selected":""}>${c($[t])}</option>`).join("")}async function ee(e){const t=[],n={};(await x(I(u,"groups",e,"members"))).forEach(s=>t.push({id:s.id,...s.data()})),t.sort((s,o)=>(s.seq||0)-(o.seq||0));try{(await x(I(u,"groups",e,"membersPrivate"))).forEach(o=>{n[o.id]=o.data().note||""})}catch{}return{members:t,notes:n}}function ve(){if(!Ze()){g('<h1>집단 성원 관리</h1><p class="err">서기 권한이 필요합니다.</p><button class="link" id="back">← 뒤로</button>'),B();return}g(`
    <p class="eyebrow">회중 서기</p>
    <h1>집단 성원 관리</h1>
    <p class="muted">성원 명단을 수정하거나 비활성화하고, 새 성원을 추가합니다.</p>
    <label>집단 선택</label>
    <select id="gk">${Rt()}</select>
    <button class="primary" id="open">명단 열기</button>
    <button class="link" id="back">← 뒤로</button>
  `),B(),document.getElementById("open").onclick=()=>Q(document.getElementById("gk").value)}async function Q(e,t=""){if(!Ze())return ve();g('<h1>집단 성원 관리</h1><p class="muted">불러오는 중…</p>');try{const{members:n,notes:a}=await ee(e),s=n.filter(l=>l.active!==!1),o=n.filter(l=>l.active===!1),i=l=>`
      <div class="member-row ${l.active===!1?"inactive":""}">
        <div>
          <b>${c(l.seq??"")}. ${c(l.name||"")}</b>
          ${l.displayName?`<span class="muted"> · ${c(l.displayName)}</span>`:""}
          <br><span class="muted">${c(l.gender||"성별 미지정")} · ${c(l.role||"역할 없음")}${l.elder?" · 회중 장로":""}${l.regularPioneer?" · 정규파이오니아":""}${a[l.id]?" · 메모 있음":""}</span>
        </div>
        <div class="member-actions">
          <button class="mini" data-edit="${c(l.id)}">수정</button>
          <button class="mini" data-toggle="${c(l.id)}">${l.active===!1?"되살리기":"명단에서 빼기"}</button>
          <button class="mini" data-move="${c(l.id)}">이동</button>
        </div>
      </div>`;g(`
      <p class="eyebrow">회중 서기 · ${c($[e]||e)}</p>
      <h1>집단 성원 관리</h1>
      ${t?`<p class="savemsg">${c(t)}</p>`:""}
      <div class="member-toolbar">
        <button class="primary" id="add">+ 성원 추가</button>
        <button class="link" id="change-group">다른 집단 선택</button>
      </div>
      <h2 class="sec">활성 성원 ${s.length}명</h2>
      <div class="member-list">${s.map(i).join("")||'<p class="muted">활성 성원이 없습니다.</p>'}</div>
      <h2 class="sec">비활성 ${o.length}명</h2>
      <div class="member-list">${o.map(i).join("")||'<p class="muted">비활성 성원이 없습니다.</p>'}</div>
      <button class="link" id="back">← 뒤로</button>
    `),document.getElementById("back").onclick=j,document.getElementById("change-group").onclick=ve,document.getElementById("add").onclick=()=>lt(e,null,"",n),document.querySelectorAll("[data-edit]").forEach(l=>{l.onclick=()=>{const r=n.find(d=>d.id===l.dataset.edit);lt(e,r,a[r.id]||"",n)}}),document.querySelectorAll("[data-toggle]").forEach(l=>{l.onclick=async()=>{const r=n.find(d=>d.id===l.dataset.toggle);await qt(e,r.id,{...r,active:r.active===!1},a[r.id]||""),Q(e,r.active===!1?"명단에 다시 올렸습니다.":"명단에서 뺐습니다.")}}),document.querySelectorAll("[data-move]").forEach(l=>{l.onclick=()=>{const r=n.find(d=>d.id===l.dataset.move);ma(e,r,a[r.id]||"")}})}catch(n){g(`<h1>집단 성원 관리</h1><p class="err">${c(n.message)}</p><button class="link" id="back">← 뒤로</button>`),B()}}function ct(e,t){return(e.includes(t)?e:[...e,t]).map(a=>`<option value="${c(a)}" ${a===t?"selected":""}>${c(a||"없음")}</option>`).join("")}function lt(e,t,n="",a=[]){const s=In(t,e,a),o=!!t;g(`
    <p class="eyebrow">회중 서기 · ${c($[e]||e)}</p>
    <h1>${o?"성원 수정":"성원 추가"}</h1>
    <p class="muted">문서 ID: <b>${c(s.id)}</b>${o?" · ID는 변경하지 않습니다.":" · 저장 후 ID는 변경하지 않습니다."}</p>
    <label>이름</label>
    <input id="m_name" value="${c(s.name)}" />
    <label>표시명 (선택)</label>
    <input id="m_display" value="${c(s.displayName)}" />
    <label>순번</label>
    <input id="m_seq" type="number" inputmode="numeric" min="0" max="999" value="${c(s.seq)}" />
    <label>성별</label>
    <select id="m_gender">${ct(wn,s.gender)}</select>
    <label>역할</label>
    <select id="m_role">${ct(kn,s.role)}</select>
    <label class="chk"><input type="checkbox" id="m_elder" ${s.elder?"checked":""}/> 회중 장로</label>
    <label class="chk"><input type="checkbox" id="m_rp" ${s.regularPioneer?"checked":""}/> 정규파이오니아</label>
    <label>서기 메모 (민감 정보)</label>
    <textarea id="m_note" maxlength="2000">${c(n)}</textarea>
    <button class="primary" id="save">저장</button>
    <p id="msg" class="savemsg"></p>
    <button class="link" id="back">← 목록</button>
  `),document.getElementById("back").onclick=()=>Q(e),document.getElementById("save").onclick=async()=>{const i=ua(s.active),l=document.getElementById("msg");l.textContent="저장 중…",document.getElementById("save").disabled=!0;try{await qt(e,s.id,i,document.getElementById("m_note").value),Q(e,o?"수정되었습니다.":"성원이 추가되었습니다.")}catch(r){document.getElementById("save").disabled=!1,l.innerHTML=`<span class="err">저장 실패: ${c(r.message)}</span>`}}}function ua(e=!0){return{name:document.getElementById("m_name").value,displayName:document.getElementById("m_display").value,seq:document.getElementById("m_seq").value,gender:document.getElementById("m_gender").value,role:document.getElementById("m_role").value,regularPioneer:document.getElementById("m_rp").checked,elder:document.getElementById("m_elder").checked,active:e}}async function qt(e,t,n,a){await S(b(u,"groups",e,"members",t),oe(n,m.uid,v())),await S(b(u,"groups",e,"membersPrivate",t),Ue(a,m.uid,v()))}function ma(e,t,n=""){const a=L.filter(s=>s!==e).map(s=>`<option value="${s}">${c($[s])}</option>`).join("");g(`
    <p class="eyebrow">회중 서기 · ${c($[e]||e)}</p>
    <h1>성원 집단 이동</h1>
    <p class="muted"><b>${c(t.name||"")}</b> 님을 다른 집단으로 이동합니다. 기존 집단 문서는 비활성 처리되고, 새 집단에 새 ID로 생성됩니다.</p>
    <label>이동할 집단</label>
    <select id="target">${a}</select>
    <button class="primary" id="move">이동 실행</button>
    <p id="msg" class="savemsg"></p>
    <button class="link" id="back">← 목록</button>
  `),document.getElementById("back").onclick=()=>Q(e),document.getElementById("move").onclick=async()=>{const s=document.getElementById("target").value,o=document.getElementById("msg");o.textContent="이동 중…",document.getElementById("move").disabled=!0;try{const{members:i}=await ee(s),l=Oe(i),r=Fe(s,l),d=be(u);d.set(b(u,"groups",s,"members",r),oe({...t,seq:l,active:!0},m.uid,v())),d.set(b(u,"groups",s,"membersPrivate",r),Ue(n,m.uid,v())),d.set(b(u,"groups",e,"members",t.id),oe({...t,active:!1},m.uid,v())),await d.commit(),Q(e,`${t.name||"성원"} 님을 ${$[s]||s}으로 이동했습니다.`)}catch(i){document.getElementById("move").disabled=!1,o.innerHTML=`<span class="err">이동 실패: ${c(i.message)}</span>`}}}async function pa(){const e={},t={};return await Promise.all(L.map(async n=>{let a={};try{const o=await R(b(u,"groups",n));a=o.exists()?o.data():{}}catch{a={}}e[n]={...a,label:$[n]||n};const{members:s}=await ee(n);t[n]=s})),{groups:e,membersByGroup:t,columns:xn(e,t,L)}}async function Be(e=""){if(!Ze())return ve();g('<h1>집단 편성표</h1><p class="muted">불러오는 중…</p>');try{const t=await pa();ga(t,e)}catch(t){g(`<h1>집단 편성표</h1><p class="err">${c(t.message)}</p><button class="link" id="back">← 뒤로</button>`),B()}}function ga(e,t=""){const n=Math.max(0,...e.columns.map(s=>s.rows.length)),a=Array.from({length:n},(s,o)=>`
    <tr>${e.columns.map(i=>ya(i,i.rows[o])).join("")}</tr>
  `).join("");g(`
    <p class="eyebrow">회중 서기</p>
    <h1>집단 편성표</h1>
    ${t?`<p class="savemsg">${c(t)}</p>`:""}
    <p class="muted">성원 이름을 다른 집단 열로 끌어 놓으면 집단 이동을 처리합니다. 비활성 성원은 편성표에서 제외됩니다. 집단 이름 아래 [감독자·보조자]를 누르면 그 집단의 감독자·보조자를 지정합니다.</p>
    <div class="member-toolbar roster-actions">
      <button class="primary" id="roster-refresh">새로고침</button>
      <button class="primary soft" id="roster-print">PDF 저장/인쇄</button>
      <button class="primary soft" id="roster-publish">성원 앱에 게시</button>
      <button class="link" id="back">← 뒤로</button>
    </div>
    <div class="roster-scroll">
      <table class="roster-table" id="roster-board">
        <thead><tr>${e.columns.map(s=>`
          <th class="roster-drop" data-group="${c(s.groupKey)}">${c(s.label)}<br><button type="button" class="roster-lead-btn" data-group="${c(s.groupKey)}" title="감독자·보조자 지정">감독자·보조자</button></th>`).join("")}</tr></thead>
        <tbody>${a}</tbody>
      </table>
    </div>
    <p id="roster-msg" class="savemsg"></p>
  `),document.getElementById("back").onclick=j,document.getElementById("roster-refresh").onclick=()=>Be(),document.getElementById("roster-print").onclick=()=>$a(),document.getElementById("roster-publish").onclick=()=>va(),document.querySelectorAll(".roster-lead-btn").forEach(s=>{s.onclick=()=>ba(e,s.dataset.group)}),ha(e)}function ba(e,t){const n=e.groups[t]||{},a=$[t]||t,s=(e.membersByGroup[t]||[]).filter(h=>h.active!==!1),o=[...new Set(s.map(h=>String(h.name||"").trim()).filter(Boolean))],i=(h,k)=>{const w=String(k||"").trim(),M=o.includes(w);return`
      <select id="${h}-sel">
        <option value="">(지정 안 함)</option>
        ${o.map(y=>`<option value="${c(y)}" ${y===w?"selected":""}>${c(y)}</option>`).join("")}
        <option value="__custom" ${w&&!M?"selected":""}>직접 입력…</option>
      </select>
      <input type="text" id="${h}-txt" maxlength="40" placeholder="이름 직접 입력" value="${w&&!M?c(w):""}" ${w&&!M?"":"hidden"}>`},l=document.getElementById("leader-dialog");l&&l.remove();const r=document.createElement("div");r.id="leader-dialog",r.className="leader-dialog",r.innerHTML=`
    <div class="leader-card">
      <h2>${c(a)} 집단 감독자·보조자</h2>
      <p class="muted">이 집단 성원 중에서 고르거나 이름을 직접 입력합니다. 편성표·성원 앱 홈에 바로 표시됩니다.</p>
      <label>집단 감독자</label>${i("ld-ov",n.overseerName)}
      <label>보조자</label>${i("ld-as",n.assistantName)}
      <p id="ld-msg" class="savemsg"></p>
      <div class="member-toolbar">
        <button type="button" class="primary" id="ld-save">저장</button>
        <button type="button" class="link" id="ld-cancel">취소</button>
      </div>
    </div>`,document.body.appendChild(r);const d=h=>{const k=document.getElementById(`${h}-sel`),w=document.getElementById(`${h}-txt`);k.onchange=()=>{w.hidden=k.value!=="__custom",w.hidden||w.focus()}};d("ld-ov"),d("ld-as");const p=h=>{const k=document.getElementById(`${h}-sel`),w=document.getElementById(`${h}-txt`);return(k.value==="__custom"?w.value:k.value).trim().slice(0,40)};document.getElementById("ld-cancel").onclick=()=>r.remove(),r.onclick=h=>{h.target===r&&r.remove()},document.getElementById("ld-save").onclick=async()=>{const h=p("ld-ov"),k=p("ld-as");if(h&&h===k){document.getElementById("ld-msg").textContent="감독자와 보조자가 같은 사람입니다.";return}document.getElementById("ld-msg").textContent="저장 중…";try{await z(b(u,"groups",t),{overseerName:h,assistantName:k,updatedAt:v(),updatedBy:m?.uid||"editor"}),r.remove(),Be(`${a} 집단 감독자·보조자를 저장했습니다.`)}catch(w){document.getElementById("ld-msg").textContent="저장 실패: "+(w.code==="permission-denied"?"권한이 없습니다(회중 서기 권한 필요). 보안 규칙이 최신인지 확인하세요.":w.message)}}}function ya(e,t){if(!t)return`<td class="roster-drop empty" data-group="${c(e.groupKey)}"></td>`;const n=t.type==="member"?`<span class="roster-name member-only">${c(t.name)}</span>`:`<span class="roster-label">${c(t.label)}</span><span class="roster-name">${c(t.name)}</span>`;return t.type!=="member"?`<td class="roster-leader roster-drop" data-group="${c(e.groupKey)}">${n}</td>`:`
    <td class="roster-drop" data-group="${c(e.groupKey)}">
      <button class="roster-member" draggable="true" data-group="${c(e.groupKey)}" data-member="${c(t.member.id)}" title="다른 집단으로 이동">
        ${n}
      </button>
    </td>`}function ha(e){document.querySelectorAll(".roster-member").forEach(t=>{t.addEventListener("dragstart",n=>{n.dataTransfer.setData("text/plain",JSON.stringify({fromGroup:t.dataset.group,memberId:t.dataset.member})),n.dataTransfer.effectAllowed="move"})}),document.querySelectorAll(".roster-drop").forEach(t=>{t.addEventListener("dragover",n=>{n.preventDefault(),t.classList.add("over")}),t.addEventListener("dragleave",()=>t.classList.remove("over")),t.addEventListener("drop",async n=>{n.preventDefault(),t.classList.remove("over");const a=t.dataset.group;let s={};try{s=JSON.parse(n.dataTransfer.getData("text/plain"))}catch{return}!a||!s.fromGroup||!s.memberId||a===s.fromGroup||await fa(e,s.fromGroup,s.memberId,a)})})}async function fa(e,t,n,a){const o=(e.membersByGroup[t]||[]).find(r=>r.id===n);if(!o||!confirm(`${o.name||"성원"} 님을 ${$[a]||a} 집단으로 이동할까요?`))return;const l=document.getElementById("roster-msg");l.textContent="이동 중…";try{let r="";try{const k=await R(b(u,"groups",t,"membersPrivate",n));r=k.exists()&&k.data().note||""}catch{r=""}const d=await ee(a),p=Sn({fromGroup:t,targetGroup:a,member:o,targetMembers:d.members}),h=be(u);h.set(b(u,"groups",a,"members",p.targetId),oe(p.targetForm,m.uid,v())),h.set(b(u,"groups",a,"membersPrivate",p.targetId),Ue(r,m.uid,v())),h.set(b(u,"groups",t,"members",o.id),oe(p.sourceForm,m.uid,v())),await h.commit(),Be(`${o.name||"성원"} 님을 ${$[a]||a}으로 이동했습니다.`)}catch(r){l.innerHTML=`<span class="err">이동 실패: ${c(r.message)}</span>`}}function $a(){const e=document.getElementById("roster-board");if(!e)return;const t=window.open("","_blank");if(!t){alert("새 창을 열 수 없습니다. 브라우저 팝업 차단을 확인해 주세요.");return}t.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>집단 편성표</title>
    <style>
      @page { size: A4 portrait; margin: 8mm; }
      * { box-sizing: border-box; }
      body { margin:0; font-family: Arial, "Malgun Gothic", sans-serif; color:#15202b; }
      .print-title { text-align:center; font-size:18pt; font-weight:800; margin:0; }
      .print-date { text-align:right; font-size:8pt; color:#526173; margin:2mm 0 4mm; }
      table { border-collapse: collapse; width: 100%; table-layout: fixed; border:1.4pt solid #35513f; }
      thead { display: table-header-group; }
      th { background:#2f7d52; color:#fff; border:1pt solid #245f3f; padding:5px 2px; font-size:11pt; text-align:center; font-weight:800; }
      td { border:0.6pt solid #ccd6df; padding:4px 2px; height:24px; vertical-align:middle; text-align:center; font-size:10.5pt; line-height:1.2; }
      tbody tr:nth-child(even) td:not(.roster-leader) { background:#fafbfc; }
      .roster-member { all: unset; display:block; width:100%; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; font-weight:800; }
      .roster-label { display:block; color:#526173; font-size:8pt; line-height:1; }
      .roster-name { display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; font-weight:800; text-align:center; }
      .member-only { font-size:12pt; font-weight:800; }
      .roster-leader { background:#eef2f7 !important; }
      .empty { background:#fff; }
    </style></head><body><h1 class="print-title">회중 야외 봉사 집단 편성표</h1><div class="print-date">${new Date().toLocaleDateString("ko-KR")}</div>${e.outerHTML}</body></html>`),t.document.close(),t.focus(),setTimeout(()=>t.print(),250)}async function va(){const e=document.getElementById("roster-msg"),t=document.getElementById("roster-board");if(t){e.textContent="편성표 이미지를 만드는 중…";try{const n=await wa(t),a=An(n,m.uid),s=await x(I(u,"notices",pe,"pages"));for(const o of s.docs)await H(o.ref);await S(b(u,"notices",pe),Nn(m.uid,v())),await S(b(u,"notices",pe,"pages","1"),a),e.textContent="성원 앱 광고·안내에 집단 편성표를 게시했습니다."}catch(n){e.innerHTML=`<span class="err">게시 실패: ${c(n.message)}</span>`}}}async function wa(e){const t=e.cloneNode(!0);t.querySelectorAll("button").forEach(h=>{const k=document.createElement("span");k.className=h.className,k.innerHTML=h.innerHTML,h.replaceWith(k)});const n=794,a=1123,s=`
    <div xmlns="http://www.w3.org/1999/xhtml" style="box-sizing:border-box;width:${n}px;height:${a}px;padding:30px;background:#ffffff;font-family:Arial,'Malgun Gothic',sans-serif;color:#15202b;">
      <h1 style="font-size:28px;font-weight:800;text-align:center;margin:0;">회중 야외 봉사 집단 편성표</h1>
      <div style="font-size:12px;text-align:right;color:#526173;margin:8px 0 16px;">${new Date().toLocaleDateString("ko-KR")}</div>
      <style>
        table{border-collapse:collapse;width:100%;table-layout:fixed;border:2px solid #35513f}
        th{background:#2f7d52;color:#fff;border:1px solid #245f3f;padding:8px 2px;font-size:19px;text-align:center;font-weight:800}
        td{border:1px solid #ccd6df;padding:6px 2px;vertical-align:middle;text-align:center;font-size:18px;height:34px;line-height:1.2}
        tbody tr:nth-child(even) td:not(.roster-leader){background:#fafbfc}
        .roster-label{display:block;color:#526173;font-size:11px;line-height:1}
        .roster-name{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:800;text-align:center}
        .member-only{font-size:21px;font-weight:800}
        .roster-leader{background:#eef2f7!important}.empty{background:#fff}
      </style>
      ${new XMLSerializer().serializeToString(t)}
    </div>`,o=`<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${a}">
    <foreignObject width="100%" height="100%">${s}</foreignObject>
  </svg>`,i=await ka(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(o)}`),l=document.createElement("canvas");l.width=n,l.height=a;const r=l.getContext("2d");r.fillStyle="#ffffff",r.fillRect(0,0,l.width,l.height),r.drawImage(i,0,0);let d=.82,p=l.toDataURL("image/jpeg",d);for(;p.length>7e5&&d>.42;)d=Number((d-.1).toFixed(2)),p=l.toDataURL("image/jpeg",d);return p}function ka(e){return new Promise((t,n)=>{const a=new Image;a.onload=()=>t(a),a.onerror=()=>n(new Error("편성표 이미지를 만들지 못했습니다.")),a.src=e})}function te(e=""){g(`
    <p class="eyebrow">${c(A())}</p>
    <h1>PIN 변경</h1>
    ${e?`<p class="err">${c(e)}</p>`:""}
    <label>현재 PIN</label>
    <input id="old" type="password" inputmode="numeric" autocomplete="off" />
    <label>새 PIN (숫자 4~8자리)</label>
    <input id="n1" type="password" inputmode="numeric" autocomplete="off" />
    <label>새 PIN 확인</label>
    <input id="n2" type="password" inputmode="numeric" autocomplete="off" />
    <button class="primary" id="save">변경하기</button>
    <button class="link" id="back">← 뒤로</button>
  `),document.getElementById("back").onclick=j,document.getElementById("save").onclick=Ea}async function Ea(){const e=document.getElementById("old").value.trim(),t=document.getElementById("n1").value.trim(),n=document.getElementById("n2").value.trim();if(!/^[0-9]{4,8}$/.test(t))return te("새 PIN은 숫자 4~8자리입니다.");if(t!==n)return te("새 PIN 확인이 일치하지 않습니다.");const a=document.getElementById("save");a.disabled=!0,a.textContent="변경 중…";try{const s=await fetch(`${je}/auth/change-pin`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({scope:m.scope,key:m.key,oldPin:e,newPin:t})}),o=await s.json();if(s.ok&&o.ok){g(`<h1>PIN 변경 완료 ✓</h1><p class="muted">다음부터 새 PIN으로 로그인하세요.</p>
        <button class="primary" id="ok">확인</button>`),document.getElementById("ok").onclick=()=>{m=null,le()};return}te(Ia(o.error))}catch(s){te("오류: "+s.message)}}function Ia(e){return e==="PIN_TAKEN"?"이미 다른 분이 쓰는 번호입니다. 다른 번호를 사용하세요.":e==="SAME_PIN"?"현재 번호와 다른 번호로 정하세요.":e==="INVALID_CREDENTIALS"?"현재 PIN이 올바르지 않습니다.":e==="INVALID_NEW_PIN"?"새 PIN은 숫자 4~8자리입니다.":e==="PIN_MANAGED"?"회중 장로 PIN은 조정자만 설정할 수 있습니다.":"변경 실패: "+(e||"알 수 없음")}function ne(e=""){g(`
    <p class="eyebrow">${c(A())}</p>
    <h1>회중 장로 PIN 설정</h1>
    <p class="muted">장로들이 공유하는 로그인 PIN입니다. 여기서 정한 뒤 장로들에게 안내하세요.
      장로 본인은 이 PIN을 바꿀 수 없습니다.</p>
    ${e?`<p class="err">${c(e)}</p>`:""}
    <label>내(조정자) PIN <span class="muted">(본인 확인)</span></label>
    <input id="cpin" type="password" inputmode="numeric" autocomplete="off" />
    <label>새 회중 장로 PIN (숫자 4~8자리)</label>
    <input id="e1" type="password" inputmode="numeric" autocomplete="off" />
    <label>새 회중 장로 PIN 확인</label>
    <input id="e2" type="password" inputmode="numeric" autocomplete="off" />
    <button class="primary" id="save">설정하기</button>
    <button class="link" id="back">← 뒤로</button>
  `),document.getElementById("back").onclick=j,document.getElementById("save").onclick=Ba}async function Ba(){const e=document.getElementById("cpin").value.trim(),t=document.getElementById("e1").value.trim(),n=document.getElementById("e2").value.trim();if(!/^[0-9]{4,8}$/.test(t))return ne("새 회중 장로 PIN은 숫자 4~8자리입니다.");if(t!==n)return ne("새 PIN 확인이 일치하지 않습니다.");const a=document.getElementById("save");a.disabled=!0,a.textContent="설정 중…";try{const s=await fetch(`${je}/auth/set-elder-pin`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({coordPin:e,newPin:t})}),o=await s.json();if(s.ok&&o.ok){g(`<h1>회중 장로 PIN 설정 완료 ✓</h1>
        <p class="muted">이제 장로들에게 새 PIN을 안내하세요. 기존 PIN으로는 로그인되지 않습니다.</p>
        <button class="primary" id="ok">확인</button>`),document.getElementById("ok").onclick=j;return}ne(xa(o.error))}catch(s){ne("오류: "+s.message)}}function xa(e){return e==="INVALID_CREDENTIALS"?"내(조정자) PIN이 올바르지 않거나 권한이 없습니다.":e==="INVALID_NEW_PIN"?"새 회중 장로 PIN은 숫자 4~8자리입니다.":e==="INVALID_PIN_FORMAT"?"PIN은 숫자 4~8자리입니다.":"설정 실패: "+(e||"알 수 없음")}async function Sa(e){const t=document.getElementById("work");t.innerHTML=`<p class="muted">변환 중… (${c(e.name)})</p>`;try{const{pdfToImages:n}=await Z(async()=>{const{pdfToImages:o}=await import("./pdf-to-images-4s031fAe.js");return{pdfToImages:o}},__vite__mapDeps([3,1,2])),{images:a}=await n(e,{scale:1.5,type:"image/jpeg",quality:.72,onProgress:(o,i)=>{t.querySelector("p").textContent=`변환 중… ${o}/${i} 페이지`}});Ge=a;const s=a.map((o,i)=>`
      <label class="thumb">
        <input type="checkbox" data-i="${i}" checked />
        <img src="${o.dataUrl}" alt="page ${o.page}" />
        <span>${o.page}쪽 · ${Math.round(o.dataUrl.length/1024)}KB</span>
      </label>`).join("");t.innerHTML=`
      <p class="muted">저장할(회중용) 페이지를 체크하세요.</p>
      <div class="thumbs">${s}</div>
      <button class="primary" id="save">선택한 페이지 저장</button>
      <p id="savemsg" class="muted"></p>`,document.getElementById("save").onclick=Na}catch(n){t.innerHTML=`<p class="err">변환 실패: ${c(n.message)}</p>`}}async function Na(){const e=[...document.querySelectorAll(".thumb input:checked")].map(a=>Ge[+a.dataset.i]),t=document.getElementById("save"),n=document.getElementById("savemsg");if(!e.length){n.textContent="최소 한 페이지를 선택하세요.";return}t.disabled=!0,n.textContent="저장 중…";try{const a=await x(I(u,"notices",C,"pages"));for(const s of a.docs)await H(s.ref);for(let s=0;s<e.length;s++)await S(b(u,"notices",C,"pages",String(s+1)),{index:s+1,dataUrl:e[s].dataUrl,updatedBy:m.uid});await xe(C),n.innerHTML=`✅ ${e.length}페이지 저장 완료 — 성원 화면 '${c(F[C]||C)}'에서 보입니다.`,t.disabled=!1}catch(a){t.disabled=!1,n.innerHTML=`<span class="err">저장 실패: ${c(a.message)}</span>`}}async function xe(e){await S(b(u,"notices",e),{key:e,updatedAt:v(),updatedBy:m.uid},{merge:!0})}gn(document.querySelector("#app")?.dataset)&&wt();const Ta=Object.freeze(Object.defineProperty({__proto__:null,startAdminApp:wt},Symbol.toStringTag,{value:"Module"}));export{Ta as a,Pa as p};
