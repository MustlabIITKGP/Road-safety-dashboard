/* Minimal stand-in for the Claude "dash" runtime so the dashboard runs as a plain static site. */
(function(){
  var IDS=['states','national','factors','cities','victims','roadusers','timing','safety','citymaster','stateyears','vmatrix','cityyears','revisions','checks','fill','coverage'];
  if(window.RD_CONFIG&&window.RD_CONFIG.mode==='public')IDS=IDS.filter(function(x){return x!=='revisions'&&x!=='checks'&&x!=='coverage';});
  var DATA={},DRAWS={},ONDATA=[],PARAMS={state:'',metric:'accidents',role:'All road users',factor:'Traffic violation',fmeasure:'accidents',cmetric:'accidents',city:'',cfactor:'Traffic violation',cmeasure:'accidents',ex_ds:'',ex_rows:'',ex_cols:'',ex_measure:'',ex_agg:'',ex_chart:'',ex_top:'',ex_sort:'',ex_filters:'',map_metric:'killed',map_year:'',map_cmp:'',map_pal:'amber',map_cls:'quantile',map_lay:'',map_rc:'sev'};
  var READY=false,pending=null;
  IDS.forEach(function(id){DATA[id]={status:'loading',data:[]};});
  function load(id){
    var x=new XMLHttpRequest();x.open('GET','data/'+id+'.csv');
    x.onload=function(){if(x.status>=200&&x.status<300){DATA[id]={status:'ok',data:d3.csvParse(x.responseText)};}else DATA[id]={status:'error',data:[]};done();};
    x.onerror=function(){DATA[id]={status:'error',data:[]};done();};x.send();
  }
  var left=IDS.length;
  function done(){left--;if(left===0){READY=true;redrawAll();}}
  var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var prevNum={};
  function parseNum(t){var m=String(t).replace(/,/g,'').match(/^-?\d+(\.\d+)?$/);return m?parseFloat(m[0]):null;}
  function fmtLike(t,v){var dec=(String(t).split('.')[1]||'').length;return new Intl.NumberFormat('en-IN',{minimumFractionDigits:dec,maximumFractionDigits:dec}).format(v);}
  function animate(el,name){
    if(RM||!el.animate)return;
    if(el.classList.contains('rd-kpi-v')){
      var t=el.textContent,v=parseNum(t);if(v===null)return;
      var from=prevNum[name]!=null?prevNum[name]:0;prevNum[name]=v;if(from===v)return;
      var t0=null;(function step(ts){if(t0===null)t0=ts;var k=Math.min(1,(ts-t0)/800),e=1-Math.pow(1-k,3);el.textContent=fmtLike(t,from+(v-from)*e);if(k<1)requestAnimationFrame(step);else el.textContent=t;})(performance.now());
      return;
    }
    if(!el.classList.contains('rd-ch'))return;
    var svg=el.querySelector('svg');if(!svg)return;
    var i=0;svg.querySelectorAll('rect[rx]').forEach(function(r){
      var b=r.getBBox?r.getBBox():null;if(!b||b.width<1)return;
      var horiz=b.width>=b.height;r.style.transformBox='fill-box';r.style.transformOrigin=horiz?'0 50%':'50% 100%';
      r.animate([{transform:horiz?'scaleX(0)':'scaleY(0)',opacity:.4},{transform:'none',opacity:1}],{duration:650,delay:Math.min(i++*18,420),easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'});
    });
    svg.querySelectorAll('path[stroke-width="2"]').forEach(function(p){
      if(!p.getTotalLength)return;var L=p.getTotalLength();if(!L)return;
      p.animate([{strokeDasharray:L+' '+L,strokeDashoffset:L},{strokeDasharray:L+' '+L,strokeDashoffset:0}],{duration:1100,easing:'cubic-bezier(.2,.7,.2,1)'});
    });
    svg.querySelectorAll('circle').forEach(function(c,j){c.animate([{opacity:0,transform:'scale(.2)'},{opacity:1,transform:'none'}],{duration:400,delay:500+Math.min(j*20,500),fill:'backwards',easing:'ease-out'});c.style.transformBox='fill-box';c.style.transformOrigin='center';});
  }
  function visible(el){return !el.closest('[hidden]');}
  function run(name,force){
    var f=DRAWS[name];if(!f)return;
    document.querySelectorAll('[data-draw="'+name+'"]').forEach(function(el){
      if(!force&&!visible(el))return;
      try{f(el);}catch(e){console.error('draw '+name,e);}el.classList.remove('dash-skeleton');animate(el,name);try{el.dispatchEvent(new CustomEvent('rd-drawn',{bubbles:true}));}catch(e){}
    });
  }
  function redrawAll(){
    if(!READY)return;
    ONDATA.forEach(function(f){try{f();}catch(e){console.error(e);}});
    Object.keys(DRAWS).forEach(function(n){run(n,false);});
    ONDATA.forEach(function(f){try{f();}catch(e){console.error(e);}});
  }
  function schedule(){if(pending)return;pending=setTimeout(function(){pending=null;redrawAll();},0);}
  window.dash={
    colors:['#16181d','#f2b705','#d92d20','#7c8594','#1f8a4c','#2f6db5','#8a6d00','#b8bec9'],
    data:function(id){return DATA[id]||{status:'error',data:[]};},
    params:function(){return PARAMS;},
    setParams:function(o){Object.keys(o).forEach(function(k){PARAMS[k]=o[k];});schedule();},
    setLink:function(t){try{history.replaceState(null,'','#'+t);}catch(e){}},
    onData:function(f){ONDATA.push(f);if(READY)f();},
    draw:function(name,fn){
      if(typeof fn==='function'){DRAWS[name]=fn;if(READY)run(name,false);}
      else run(name,true);
    }
  };
  var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(redrawAll,200);});
  function start(){IDS.forEach(load);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
