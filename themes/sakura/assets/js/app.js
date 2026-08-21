var QR_BG='#FFFFFF', QR_FG='#3B2831';
var DICT_FA={"Active": "فعال", "Disabled": "غیرفعال", "Remaining": "باقی‌مانده", "Used": "مصرف‌شده", "Days left": "روز باقی‌مانده", "Uploaded": "آپلود", "Downloaded": "دانلود", "Total": "کل حجم", "Configurations": "کانفیگ‌ها", "Quick actions": "عملیات سریع", "Copy subscription link": "کپی لینک اشتراک", "Import to V2RayNG / v2rayN": "افزودن به V2RayNG / v2rayN", "Import to Shadowrocket / iOS": "افزودن به Shadowrocket / iOS", "Close": "بستن", "No configs available": "کانفیگی موجود نیست", "Copy": "کپی", "QR": "کیو‌آر", "Unlimited": "نامحدود", "Details": "جزئیات", "Status": "وضعیت", "Max allowed": "حجم مجاز", "Total uploaded": "کل آپلود", "Total downloaded": "کل دانلود", "Expiration date": "تاریخ انقضا", "Data left": "حجم باقی‌مانده", "Traffic": "ترافیک"};

var RAW = document.getElementById('raw-data');
function n(a){return parseInt(RAW.getAttribute(a)||'0',10);}
function formatBytes(b){
  if(!b||b<=0) return '0.00 B';
  var k=1024,s=['B','KB','MB','GB','TB','PB'],i=Math.floor(Math.log(b)/Math.log(k));
  return parseFloat((b/Math.pow(k,i)).toFixed(2))+' '+s[i];
}
function calcState(){
  var up=n('data-up'),down=n('data-down'),total=n('data-total');
  var used=up+down, unlimited=(total===0);
  var rem=unlimited?0:Math.max(0,total-used);
  var pct=unlimited?0:Math.min(100,Math.max(0,(used/total)*100));
  var expire=n('data-expire'), days=null, expiryText='Unlimited';
  if(expire>0){
    var d=new Date(expire*1000);
    days=Math.max(0,Math.ceil((d-new Date())/86400000));
    expiryText=d.toLocaleDateString();
  }
  return {up:up,down:down,total:total,used:used,rem:rem,pct:pct,unlimited:unlimited,
          days:days,expiryText:expiryText,
          remStr:unlimited?'\u221E':formatBytes(rem),usedStr:formatBytes(used),
          remNum:unlimited?'\u221E':formatBytes(rem).split(' ')[0],
          remUnit:unlimited?'':(formatBytes(rem).split(' ')[1]||'')};
}
function setText(id,v){var e=document.getElementById(id); if(e) e.innerText=v;}

function initCommon(st){
  setText('days-left', st.days===null?'\u221E':String(st.days));
  setText('adv-expiry', st.expiryText);
}

function copyToClipboard(text,msg){
  if(!text) return;
  var show=function(){
    var t=document.getElementById('toast'); if(!t) return;
    t.innerText=msg||'Copied'; t.style.opacity='1';
    setTimeout(function(){t.style.opacity='0';},1800);
  };
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(show).catch(function(){fallbackCopy(text,show);});
  } else fallbackCopy(text,show);
}
function fallbackCopy(text,cb){
  var ta=document.createElement('textarea');
  ta.value=text; ta.style.position='fixed'; ta.style.left='-9999px'; ta.setAttribute('readonly','');
  document.body.appendChild(ta); ta.focus(); ta.select();
  try{document.execCommand('copy'); cb();}catch(e){}
  document.body.removeChild(ta);
}
function showQR(link,name){
  var m=document.getElementById('qr-modal'),t=document.getElementById('qr-title'),c=document.getElementById('qr-canvas');
  if(!m||!t||!c) return;
  t.innerText=name;
  new QRious({element:c,value:link,size:210,background:QR_BG,foreground:QR_FG});
  m.classList.add('open');
}
function openModal(id){document.getElementById(id).classList.add('open');}
function closeModal(id){document.getElementById(id).classList.remove('open');}

var PROTO_LABEL={vless:'VLESS',vmess:'VMESS',trojan:'TROJAN',ss:'SS',shadowsocks:'SS',socks:'SOCKS',hysteria2:'HY2',tuic:'TUIC'};
function renderConfigs(){
  var box=document.getElementById('configs-container'),
      raw=document.getElementById('raw-links-container'),
      countEl=document.getElementById('config-count');
  if(!box||!raw) return;
  var els=raw.querySelectorAll('.raw-link'), links=[];
  for(var i=0;i<els.length;i++){var t=els[i].innerText.trim(); if(t) links.push(t);}
  if(countEl) countEl.innerText=links.length;
  if(!links.length){box.innerHTML='<div class="empty-state">No configs available</div>';return;}
  var html='';
  for(var j=0;j<links.length;j++){
    var link=links[j],name='Config '+(j+1),proto='vpn';
    try{
      var h=link.indexOf('#'); if(h!==-1) name=decodeURIComponent(link.substring(h+1));
      var p=link.indexOf('://'); if(p!==-1) proto=link.substring(0,p).toLowerCase();
    }catch(e){}
    var safeName=name.replace(/'/g,"\\'").replace(/"/g,'&quot;');
    var safeLink=link.replace(/'/g,"\\'").replace(/"/g,'&quot;');
    var chip=PROTO_LABEL[proto]||proto.slice(0,5).toUpperCase();
    html+='<div class="config-card">'
       +  '<div class="config-id"><span class="proto-chip">'+chip+'</span>'
       +  '<span class="config-name">'+safeName+'</span></div>'
       +  '<div class="config-actions">'
       +  '<button class="btn" onclick="copyToClipboard(\''+safeLink+'\', \'Config copied\')">Copy</button>'
       +  '<button class="btn btn-primary" onclick="showQR(\''+safeLink+'\', \''+safeName+'\')">QR</button>'
       +  '</div></div>';
  }
  box.innerHTML=html;
}

document.addEventListener('click',function(e){
  ['action-modal','qr-modal'].forEach(function(id){
    var el=document.getElementById(id);
    if(el&&e.target===el) el.classList.remove('open');
  });
});

document.addEventListener('DOMContentLoaded',function(){
  var st=calcState();
  renderConfigs();
  initCommon(st);
  try{ applyHero(st); }catch(e){}
});

/* Persian (RTL) enhancer */
(function(){
  var isFa=(navigator.language||'').toLowerCase().indexOf('fa')===0;
  if(!isFa) return;
  var dict=DICT_FA;
  document.addEventListener('DOMContentLoaded',function(){
    document.documentElement.dir='rtl'; document.documentElement.lang='fa';
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,false),node;
    while((node=w.nextNode())){
      var p=node.parentNode;
      if(!p||p.id==='raw-links-container'||(p.classList&&p.classList.contains('raw-link'))) continue;
      var t=node.nodeValue.trim();
      if(dict[t]) node.nodeValue=node.nodeValue.replace(t,dict[t]);
    }
  });
})();


function applyHero(st){
  document.getElementById('hero-num').innerText=st.remNum;
  document.getElementById('hero-unit').innerText=st.unlimited?'Unlimited':st.remUnit;
  var arc=document.getElementById('sakura-arc'), C=490;
  var left=st.unlimited?1:(1-st.pct/100);
  setTimeout(function(){arc.style.strokeDashoffset=C*(1-left);},220);
  if(!st.unlimited&&st.pct>90) arc.style.stroke='var(--danger)';
}
(function(){
  var c=document.getElementById('petals'); if(!c) return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){c.style.display='none';return;}
  var x=c.getContext('2d'),P=[],W,H;
  function size(){W=c.width=innerWidth;H=c.height=innerHeight;P=[];
    for(var i=0;i<Math.min(34,Math.round(W/26));i++)P.push({x:Math.random()*W,y:Math.random()*H,
      s:Math.random()*5+4,sp:Math.random()*.7+.35,a:Math.random()*6.28,r:Math.random()*.02+.006,o:Math.random()*.5+.3});}
  function draw(){x.clearRect(0,0,W,H);
    for(var i=0;i<P.length;i++){var p=P[i];p.y+=p.sp;p.a+=p.r;p.x+=Math.sin(p.a)*.7;
      if(p.y>H+12){p.y=-12;p.x=Math.random()*W;}
      x.save();x.translate(p.x,p.y);x.rotate(p.a);
      x.fillStyle='rgba(240,160,190,'+p.o+')';x.beginPath();
      x.ellipse(0,0,p.s*.55,p.s,0,0,6.2832);x.fill();x.restore();}
    requestAnimationFrame(draw);}
  size();draw();addEventListener('resize',size);
})();
