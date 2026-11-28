/* Family tree of the genealogy page: grandparent cards, the pedigree, search, full screen,
   the generations chart and the birthplace map.
   Data (js/tree-data.js, made by mktree.py): TREE_P people, TREE_B one nested pedigree per grandparent,
   TREE_S card and chart numbers, TREE_GEO map points, TREE_SRC sources. Strings: TREE_T (inline in the page).
   A pedigree node is i (no parents), [i,father,mother] or -i-1 (person already drawn above).
   site.js calls TREE_DRAW(lang) on load and whenever the language changes. */
(function(){
if(!window.TREE_B)return;
var PP=window.TREE_P,BB=window.TREE_B,ST=window.TREE_S,GEO=window.TREE_GEO||[],SRC=window.TREE_SRC||{};
var KEYS=['pf','pm','mf','mm'];
var branch='mm',treeAll=false,treeMode='compact',century='all',lang='en',TT,loc;
try{if(localStorage.getItem('treemode')==='verbose')treeMode='verbose'}catch(e){}
var boxW=340;try{boxW=+localStorage.getItem('treebox')||340}catch(e){}
var host=document.getElementById('tree');
var $=function(id){return document.getElementById(id)};
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function fill(s,o){return s.replace(/\{(\w+)\}/g,function(_,k){return o[k]})}
function idx(n){return typeof n==='number'?(n<0?-n-1:n):n[0]}
function num(n){return n.toLocaleString(loc)}
function yearOf(d){var m=/(\d{3,4})/.exec(d||'');return m?+m[1]:null}

/* ------------------------------------------------------------ flags */
var cn=null;
function cname(c){try{return cn?cn.of(c):c}catch(e){return c}}
function flag(c){return String.fromCodePoint(127397+c.charCodeAt(0),127397+c.charCodeAt(1))}
/* the name with its flag; the last word and the flag never wrap apart */
function named(p){var n=esc(p.n),f=pflag(p);if(!f)return n;var k=n.lastIndexOf(' ');
  return n.slice(0,k+1)+'<span class="nw">'+n.slice(k+1)+'\u00A0'+f+'</span>'}
function pflag(p){if(!p.cc)return '';var t=cname(p.cc)+(p.ci?' ('+TT.est+')':'');
  return '<span class="pflag'+(p.ci?' est':'')+'" role="img" aria-label="'+esc(t)+'" title="'+esc(t)+'">'+flag(p.cc)+'</span>'}

/* ------------------------------------------------------------ cards */
function cards(){
  var el=$('tcards');if(!el)return;
  el.innerHTML='';
  KEYS.forEach(function(k){
    var s=ST[k],few=s.cc.length<=4,b=document.createElement('button');
    b.type='button';b.className='tcard';b.setAttribute('aria-pressed',String(k===branch));
    b.innerHTML='<span class="tc-role">'+esc(TT.br[k])+'</span><b class="tc-name">'+esc(PP[idx(BB[k])].n)+'</b>'
      +'<span class="tc-nums"><span><strong>'+num(s.n)+'</strong> '+TT.c_people+'</span><span><strong>'+s.g+'</strong> '+TT.c_gens+'</span>'+(s.y?'<span>'+TT.c_from+' <strong>'+s.y+'</strong></span>':'')+'</span>'
      +'<span class="tc-row"><i>'+TT.c_places+'</i>'+esc(s.towns.join(' · '))+'</span>'
      +'<span class="tc-row"><i>'+TT.c_countries+' ('+s.cc.length+')</i><span class="flags'+(few?' named':'')+'">'+s.cc.map(function(c){var nm=cname(c[0]);
        return '<span title="'+esc(nm)+': '+num(c[1])+'"><span role="img" aria-label="'+esc(nm)+'">'+flag(c[0])+'</span>'+(few?' '+esc(nm):'')+'</span>'}).join('')+'</span></span>';
    b.onclick=function(){if(branch!==k){branch=k;treeAll=false;century='all';draw()}};
    el.appendChild(b)});
}

/* ------------------------------------------------------------ toolbar and full screen */
var fsEl=$('treefs');
function fsOn(){return document.fullscreenElement===fsEl||document.webkitFullscreenElement===fsEl}
var fsOK=fsEl&&(fsEl.requestFullscreen||fsEl.webkitRequestFullscreen);
function toggleFs(){
  if(fsOn()){(document.exitFullscreen||document.webkitExitFullscreen).call(document)}
  else{(fsEl.requestFullscreen||fsEl.webkitRequestFullscreen).call(fsEl)}}
['fullscreenchange','webkitfullscreenchange'].forEach(function(e){document.addEventListener(e,bar)});
function bar(){
  var el=$('treebar');if(!el)return;
  el.innerHTML='<button type="button" class="tb-all" aria-pressed="'+treeAll+'">'+(treeAll?TT.collapse:TT.expand)+'</button>'
    +'<span class="seg" role="group" aria-label="'+TT.detail+'">'+['compact','verbose'].map(function(m){return '<button type="button" data-m="'+m+'" aria-pressed="'+(m===treeMode)+'">'+TT[m]+'</button>'}).join('')+'</span>'
    +'<label class="pw">'+TT.width+' <input type="range" min="220" max="560" step="10" value="'+boxW+'"></label>'
    +(fsOK?'<button type="button" class="tb-fs" aria-pressed="'+fsOn()+'">'+(fsOn()?TT.fs_off:TT.fs_on)+'</button>':'')
    +'<span class="legend"><span class="lg own">'+TT.lg_own+'</span><span class="lg fs">'+TT.lg_fs+'</span>'+(branch==='mm'?'<span class="lg it">'+TT.lg_it+'</span>':'')+'</span>';
  el.querySelector('.tb-all').onclick=function(){treeAll=!treeAll;bar();pedigree()};
  var f=el.querySelector('.tb-fs');if(f)f.onclick=toggleFs;
  var r=el.querySelector('.pw input');r.oninput=function(){boxW=+r.value;host.style.setProperty('--pw',boxW+'px')};
  r.onchange=function(){try{localStorage.setItem('treebox',boxW)}catch(e){}};
  [].forEach.call(el.querySelectorAll('.seg button'),function(b){b.onclick=function(){treeMode=b.dataset.m;try{localStorage.setItem('treemode',treeMode)}catch(e){}bar();pedigree()}});
}

/* ------------------------------------------------------------ pedigree */
var FIRST={},ROOT;
function yr(d){var m=/^(?:\d{1,2}\.){1,2}(\d{3,4})$/.exec(d||'');return m?m[1]:d}
function ev(k,d,pl){if(!d&&!pl)return '';
  if(treeMode==='compact')return d?'<span class="ev">'+{b:'👶',c:'💧',x:'💍',d:'🪦',u:'⚰️'}[k]+' '+esc(yr(d))+'</span>':'';
  return '<small class="ev"><i>'+TT.ev[k]+'</i> '+esc([d,pl].filter(Boolean).join(', '))+'</small>'}
function sources(p){
  var out=(p.s||[]).map(function(k){var s=SRC[k];if(!s)return '';var t=esc(s[lang]||s.en);
    return s.u?'<a href="'+esc(s.u)+'"'+(/^https?:/.test(s.u)?' target="_blank" rel="noopener"':'')+'>'+t+'</a>':t}).filter(Boolean);
  if(p.fs)out.push('<a href="https://www.familysearch.org/tree/person/details/'+esc(p.fs)+'" target="_blank" rel="noopener">FamilySearch '+esc(p.fs)+'</a>');
  if(!out.length)return '';
  return '<small class="src"><i>'+TT.src+'</i> '+out.join(' · ')+'</small>'}
function person(i,rep,has,open){
  var p=PP[i],cls='person'+(has?' has':'')+(p.it?' it':'')+(p.own?'':' fs')+(p.p?' pic':'')+(rep?' rep':'');
  var h='<div class="'+cls+'" data-i="'+i+'">'+(p.p?'<img src="../img/tree/'+p.p+'.jpg" alt="" width="56" height="56" loading="lazy">':'')+'<div class="pt"><b>'+named(p)+'</b>';
  if(rep){h+='<small>↱ '+TT.rep+' <button type="button" class="jump">'+TT.show+'</button></small>'}
  else if(treeMode==='compact'){
    var e=ev(p.b?'b':'c',p.b||p.c)+ev('x',p.x&&p.x.split(', ')[0])+ev(p.d?'d':'u',p.d||p.u);
    if(e)h+='<small class="evs">'+e+'</small>'}
  else{
    if(p.t)h+='<small class="ttl">'+esc(p.t)+'</small>';
    h+=ev('b',p.b,p.bp)+ev('c',p.c,p.cp)+(p.x?'<small class="ev"><i>'+TT.ev.x+'</i> '+esc(p.x)+'</small>':'')+ev('d',p.d,p.dp)+ev('u',p.u,p.up);
    if(p.a)h+='<small class="ev"><i>'+TT.alt+'</i> '+esc(p.a)+'</small>';
    if(p.own)h+='<small class="mine">'+TT.src_own+'</small>';
    h+=sources(p)}
  h+='</div>';
  if(has)h+='<button type="button" class="tog" aria-expanded="'+open+'" aria-label="'+esc(TT.tog)+'"></button>';
  return h+'</div>'}
function node(n,path){
  var rep=typeof n==='number'&&n<0,has=typeof n!=='number',open=has&&(treeAll||path.length<3);
  return '<div class="tnode'+(has&&!open?' closed':'')+'" data-path="'+path+'">'+person(idx(n),rep,has,open)
    +(has?'<div class="parents">'+(open?kids(n,path):'')+'</div>':'')+'</div>'}
function kids(n,path){return (n[1]!=null?node(n[1],path+'f'):'')+(n[2]!=null?node(n[2],path+'m'):'')}
function at(path){var n=ROOT;for(var k=0;k<path.length;k++)n=n[path[k]==='f'?1:2];return n}
function setOpen(t,open){var ps=t.lastElementChild;
  if(open&&!ps.firstChild)ps.innerHTML=kids(at(t.dataset.path),t.dataset.path);
  t.classList.toggle('closed',!open);t.firstElementChild.querySelector('.tog').setAttribute('aria-expanded',String(open))}
function jump(i){var path=FIRST[i];if(path==null)return;
  for(var k=0;k<path.length;k++){var t=host.querySelector('.tnode[data-path="'+path.slice(0,k)+'"]');if(t&&t.classList.contains('closed'))setOpen(t,true)}
  var el=host.querySelector('.tnode[data-path="'+path+'"]>.person');if(!el)return;
  el.scrollIntoView({behavior:'smooth',block:'center',inline:'center'});el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}
function pedigree(){
  ROOT=BB[branch];FIRST={};
  (function walk(n,path){if(typeof n==='number'){if(n>=0)FIRST[n]=path;return}FIRST[n[0]]=path;if(n[1]!=null)walk(n[1],path+'f');if(n[2]!=null)walk(n[2],path+'m')})(ROOT,'');
  host.classList.toggle('verbose',treeMode==='verbose');
  host.style.setProperty('--pw',boxW+'px');
  host.innerHTML=node(ROOT,'');
}
host.onclick=function(ev){
  if(ev.target.closest('a'))return;
  var j=ev.target.closest('.jump');if(j){jump(+j.closest('.person').dataset.i);return}
  var p=ev.target.closest('.person.has');if(!p)return;
  var t=p.parentNode;setOpen(t,t.classList.contains('closed'))};

/* ------------------------------------------------------------ search, across the four branches */
var WHERE=null;            /* person -> branch where it is drawn */
function fold(s){return s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase()}
function search(){
  var el=$('tsearch');if(!el)return;
  if(!el.firstChild){
    el.innerHTML='<input type="search" autocomplete="off" spellcheck="false"><ul class="tresults" hidden></ul>';
    var inp=el.firstChild,ul=el.lastChild;
    inp.oninput=function(){
      var q=fold(inp.value.trim());if(q.length<2){ul.hidden=true;return}
      if(!WHERE){WHERE={};KEYS.forEach(function(k){(function walk(n){if(typeof n==='number'){if(n>=0&&!(n in WHERE))WHERE[n]=k;return}if(!(n[0] in WHERE))WHERE[n[0]]=k;if(n[1]!=null)walk(n[1]);if(n[2]!=null)walk(n[2])})(BB[k])})}
      var words=q.split(/\s+/),hits=[];
      for(var i=0;i<PP.length;i++){var f=fold(PP[i].n+' '+(PP[i].a||''));if(words.every(function(w){return f.indexOf(w)>=0}))hits.push(i)}
      var starts=function(i){var w=' '+fold(PP[i].n+' '+(PP[i].a||''));return words.every(function(x){return w.indexOf(' '+x)>=0})?1:0};
      hits.sort(function(a,b){return starts(b)-starts(a)||(PP[b].own||0)-(PP[a].own||0)||(yearOf(PP[b].b||PP[b].c)||0)-(yearOf(PP[a].b||PP[a].c)||0)});
      var show=hits.slice(0,12);
      ul.innerHTML=show.length?show.map(function(i){var p=PP[i],y=[yearOf(p.b||p.c),yearOf(p.d||p.u)];
        return '<li><button type="button" data-i="'+i+'"><b>'+named(p)+'</b><span>'+(y[0]||y[1]?(y[0]||'?')+'–'+(y[1]||''):'')+' · '+esc(TT.br[WHERE[i]])+'</span></button></li>'}).join('')
        +(hits.length>12?'<li class="more">'+fill(TT.more,{n:num(hits.length-12)})+'</li>':''):'<li class="more">'+TT.none+'</li>';
      ul.hidden=false};
    inp.onkeydown=function(e){if(e.key==='Escape'){inp.value='';ul.hidden=true}};
    ul.onclick=function(e){var b=e.target.closest('button');if(!b)return;var i=+b.dataset.i,k=WHERE[i];
      ul.hidden=true;if(k!==branch){branch=k;treeAll=false;century='all';draw()}jump(i)};
    document.addEventListener('click',function(e){if(!el.contains(e.target))ul.hidden=true});
  }
  var inp=el.firstChild;inp.placeholder=TT.find;inp.setAttribute('aria-label',TT.find);
}

/* ------------------------------------------------------------ chart: people per generation */
var C_OWN='#26A97A',C_FS='#D18B2E';     /* validated on the panel colour #082E24 */
function chart(){
  var fig=$('tchart');if(!fig)return;
  var G=ST[branch].gen,name=PP[idx(BB[branch])].n;
  var W=Math.max(300,Math.round(fig.getBoundingClientRect().width)-(innerWidth<600?24:48)),H=W<600?220:270,L=44,R=8,T=16,B=36,n=G.length,slot=(W-L-R)/Math.max(n,12),bw=Math.max(2,Math.min(24,slot-2));
  var max=0;G.forEach(function(g){max=Math.max(max,g[0])});
  var step=[1,2,5,10,20,25,50,100,200,250,500,1000].filter(function(s){return max/s<=5})[0]||1000,top=Math.ceil(max/step)*step;
  var Y=function(v){return T+(H-T-B)*(1-v/top)};
  var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(fill(TT.ch_title,{name:name}))+'">';
  for(var v=0;v<=top;v+=step)s+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(v)+'" y2="'+Y(v)+'" class="grid"/><text x="'+(L-8)+'" y="'+(Y(v)+4)+'" class="ax" text-anchor="end">'+num(v)+'</text>';
  var every=Math.ceil(n/Math.max(3,Math.floor((W-L)/70)));
  G.forEach(function(g,i){
    var x=L+i*slot+(slot-bw)/2,fsN=g[0]-g[1],yTop=Y(g[0]),yMid=Y(g[1]);
    var r=Math.min(4,bw/2),base=Y(0);
    if(g[1]>0)s+=fsN>0?'<rect x="'+x+'" y="'+yMid+'" width="'+bw+'" height="'+(base-yMid)+'" fill="'+C_OWN+'"/>'
                     :'<path d="'+barPath(x,yMid,bw,base-yMid,r)+'" fill="'+C_OWN+'"/>';
    if(fsN>0){var bot=g[1]>0?yMid-2:base;s+='<path d="'+barPath(x,yTop,bw,Math.max(0,bot-yTop),r)+'" fill="'+C_FS+'"/>'}
    s+='<rect class="hit" data-g="'+i+'" x="'+(L+i*slot)+'" y="'+T+'" width="'+slot+'" height="'+(H-T-B)+'"/>';
    if(i%every===0&&g[2])s+='<text x="'+(x+bw/2)+'" y="'+(H-B+18)+'" class="ax" text-anchor="middle">'+g[2]+'</text>';
  });
  /* label the tallest column */
  var mi=0;G.forEach(function(g,i){if(g[0]>G[mi][0])mi=i});
  s+='<text x="'+(L+mi*slot+slot/2)+'" y="'+(Y(G[mi][0])-6)+'" class="val" text-anchor="middle">'+num(G[mi][0])+'</text>';
  s+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(0)+'" y2="'+Y(0)+'" class="base"/></svg>';
  var table='<details><summary>'+TT.ch_table+'</summary><table><thead><tr>'+TT.ch_cols.map(function(c){return '<th>'+c+'</th>'}).join('')+'</tr></thead><tbody>'
    +G.map(function(g,i){return '<tr><td>'+i+'</td><td>'+(g[2]||'')+'</td><td>'+num(g[0])+'</td><td>'+num(g[1])+'</td><td>'+num(Math.pow(2,i))+'</td></tr>'}).join('')+'</tbody></table></details>';
  fig.innerHTML='<figcaption><b>'+esc(fill(TT.ch_title,{name:name}))+'</b><span class="key"><span><i style="background:'+C_OWN+'"></i>'+TT.ch_own+'</span><span><i style="background:'+C_FS+'"></i>'+TT.ch_fs+'</span></span></figcaption>'
    +'<div class="plot">'+s+'<div class="tip" hidden></div></div>'+table;
  var plot=fig.querySelector('.plot'),tip=fig.querySelector('.tip');
  plot.onmousemove=function(e){var r=e.target.closest('.hit');if(!r){tip.hidden=true;return}
    var i=+r.dataset.g,g=G[i],p=Math.pow(2,i),pct=g[0]/p;
    tip.innerHTML='<b>'+fill(TT.ch_gen,{g:i})+'</b>'+(g[2]?'<span>'+fill(TT.ch_around,{y:g[2]})+'</span>':'')
      +'<span>'+fill(TT.ch_found,{n:num(g[0]),p:num(p),pct:(pct>=.01?Math.round(pct*100)+'%':pct>0?'<1%':'0%')})+'</span>'
      +'<span><i style="background:'+C_OWN+'"></i>'+fill(TT.ch_ownn,{n:num(g[1])})+'</span>';
    var box=plot.getBoundingClientRect();tip.hidden=false;
    var x=e.clientX-box.left+14;if(x+tip.offsetWidth>box.width)x=e.clientX-box.left-tip.offsetWidth-14;
    tip.style.left=x+'px';tip.style.top=Math.max(0,e.clientY-box.top-20)+'px'};
  plot.onmouseleave=function(){tip.hidden=true};
}
function barPath(x,y,w,h,r){r=Math.min(r,h);return 'M'+x+','+(y+h)+'V'+(y+r)+'Q'+x+','+y+' '+(x+r)+','+y+'H'+(x+w-r)+'Q'+(x+w)+','+y+' '+(x+w)+','+(y+r)+'V'+(y+h)+'Z'}

/* ------------------------------------------------------------ map: birthplaces by century */
var map=null,layer=null,mapKey='';
var ROMAN={1000:'XI',1100:'XII',1200:'XIII',1300:'XIV',1400:'XV',1500:'XVI',1600:'XVII',1700:'XVIII',1800:'XIX',1900:'XX'};
function edges(){                /* child -> parents in this branch */
  var E=[];(function walk(n){if(typeof n==='number')return;[n[1],n[2]].forEach(function(c){if(c!=null){E.push([n[0],idx(c)]);walk(c)}})})(BB[branch]);return E}
function members(){var M={};(function walk(n){M[idx(n)]=1;if(typeof n!=='number'){if(n[1]!=null)walk(n[1]);if(n[2]!=null)walk(n[2])}})(BB[branch]);return Object.keys(M).map(Number)}
function inCentury(i){if(century==='all')return true;var y=yearOf(PP[i].b||PP[i].c);if(y==null)return false;
  return century==='early'?y<1500:y>=century&&y<century+100}
function mapbar(){
  var el=$('tmapbar');if(!el)return;
  var ys={};members().forEach(function(i){var y=yearOf(PP[i].b||PP[i].c);if(y!=null&&PP[i].g!=null)ys[y<1500?'early':Math.floor(y/100)*100]=1});
  var opts=[['all',TT.m_all]];if(ys.early)opts.push(['early',TT.m_before]);
  [1500,1600,1700,1800,1900].forEach(function(c){if(ys[c])opts.push([c,fill(TT.m_c,{c:c,r:ROMAN[c]})])});
  if(!opts.some(function(o){return o[0]===century}))century='all';
  el.innerHTML=opts.map(function(o){return '<button type="button" data-c="'+o[0]+'" aria-pressed="'+(o[0]===century)+'">'+esc(o[1])+'</button>'}).join('');
  [].forEach.call(el.querySelectorAll('button'),function(b){b.onclick=function(){var c=b.dataset.c;century=c==='all'||c==='early'?c:+c;mapbar();mapdraw()}});
}
function mapdraw(){
  var el=$('tmap');if(!el||!window.L)return;
  if(!map){
    map=L.map(el,{scrollWheelZoom:false,worldCopyJump:true});
    el.addEventListener('click',function(){map.scrollWheelZoom.enable()});
    el.addEventListener('mouseleave',function(){map.scrollWheelZoom.disable()});
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
      {maxZoom:16,attribution:'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors; places: GeoNames'}).addTo(map);
    layer=L.layerGroup().addTo(map);
  }
  var key=branch+'|'+century+'|'+lang;if(key===mapKey)return;mapKey=key;
  layer.clearLayers();
  var at={},pts=[];
  members().forEach(function(i){var g=PP[i].g;if(g==null||!inCentury(i))return;(at[g]=at[g]||[]).push(i)});
  var lines={};
  edges().forEach(function(e){var c=PP[e[0]],p=PP[e[1]];if(c.g==null||p.g==null||c.g===p.g||!inCentury(e[0]))return;
    var k=p.g+'>'+c.g;lines[k]=(lines[k]||0)+1});
  Object.keys(lines).forEach(function(k){var a=k.split('>').map(Number),A=GEO[a[0]],B2=GEO[a[1]],w=lines[k];
    L.polyline(arc([A[0],A[1]],[B2[0],B2[1]]),{color:'#0D4636',weight:Math.min(1+w*.5,4),opacity:.35,interactive:false}).addTo(layer)});
  Object.keys(at).forEach(function(g){var P=GEO[g],who=at[g],own=who.some(function(i){return PP[i].own});
    who.sort(function(a,b){return (yearOf(PP[a].b||PP[a].c)||9999)-(yearOf(PP[b].b||PP[b].c)||9999)});
    var m=L.circleMarker([P[0],P[1]],{radius:Math.min(4+Math.sqrt(who.length)*2.2,18),color:'#F1F3EE',weight:2,fillColor:own?C_OWN:C_FS,fillOpacity:.95}).addTo(layer);
    m.bindTooltip('<b>'+esc(P[2])+'</b><br>'+num(who.length)+' '+TT.m_born+'<br><span>'+who.slice(0,6).map(function(i){var y=yearOf(PP[i].b||PP[i].c);return esc(PP[i].n)+(y?' ('+y+')':'')}).join('<br>')
      +(who.length>6?'<br>'+fill(TT.more,{n:num(who.length-6)}):'')+'</span>',{className:'sailtip',direction:'top',offset:[0,-6]});
    pts.push([P[0],P[1]])});
  var note=el.parentNode.querySelector('.tmapnone');
  if(!pts.length){if(!note){note=document.createElement('p');note.className='tmapnone scope-note';el.parentNode.insertBefore(note,el.nextSibling)}note.textContent=TT.m_none;map.setView([30,-20],2);return}
  if(note)note.remove();
  map.fitBounds(L.latLngBounds(pts),{padding:[30,30],maxZoom:9});
}
function arc(a,b){             /* a gentle curve, so lines between the same towns don't overlap */
  var mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[1]-a[1],dy=b[0]-a[0],k=.18,c=[mx-dx*k,my+dy*k],o=[];
  for(var t=0;t<=1.0001;t+=.1)o.push([(1-t)*(1-t)*a[0]+2*(1-t)*t*c[0]+t*t*b[0],(1-t)*(1-t)*a[1]+2*(1-t)*t*c[1]+t*t*b[1]]);return o}
var mapSeen=false;
function mapLater(){              /* the map and its tiles load only when the reader gets near it */
  var el=$('tmap');if(!el)return;
  if(mapSeen||!('IntersectionObserver' in window)){mapSeen=true;mapdraw();return}
  var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){io.disconnect();mapSeen=true;mapdraw()}},{rootMargin:'400px'});
  io.observe(el)}

/* ------------------------------------------------------------ all of it */
function draw(){cards();bar();search();pedigree();chart();mapbar();mapLater()}
var rz=null,lastW=innerWidth;window.addEventListener('resize',function(){if(innerWidth===lastW)return;lastW=innerWidth;clearTimeout(rz);rz=setTimeout(chart,200)});
window.TREE_DRAW=function(l){lang=TT_ok(l);TT=window.TREE_T[lang];loc=lang==='pt'?'pt-BR':lang==='fr'?'fr-FR':'en-US';cn=null;try{cn=new Intl.DisplayNames([loc],{type:'region'})}catch(e){}draw()};
function TT_ok(l){return window.TREE_T[l]?l:'en'}
})();
