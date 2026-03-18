// src/components/Charts.js - Pure SVG chart components
// BUG FIX: SvgBar had '++(x+bw/2)' (increment operator bug) - fixed to (x+bw/2)

function SvgBar(props){
  var h=React.createElement;
  var data=props.data,color=props.color||'#6c63ff';
  if(!data||!data.length)return h('div',{style:{color:'var(--text3)',textAlign:'center',paddingTop:40,fontSize:12}},'No data');
  var W=500,H=220,pad={t:16,r:16,b:60,l:48};
  var cw=W-pad.l-pad.r,ch=H-pad.t-pad.b;
  var maxV=Math.max.apply(null,data.map(function(d){return d.value;}));
  if(maxV===0)maxV=1;
  var bw=Math.max(8,Math.floor(cw/data.length)-6);
  return h('svg',{viewBox:'0 0 '+W+' '+H,style:{width:'100%',height:'100%'},preserveAspectRatio:'xMidYMid meet'},
    [0,0.25,0.5,0.75,1].map(function(t){
      var y=pad.t+ch*(1-t);
      return h('g',{key:t},h('line',{x1:pad.l,y1:y,x2:pad.l+cw,y2:y,stroke:'var(--border)',strokeDasharray:'3 3'}),h('text',{x:pad.l-4,y:y+4,textAnchor:'end',fontSize:9,fill:'var(--text3)'},Math.round(maxV*t)));
    }),
    data.map(function(d,i){
      var x=pad.l+(cw/data.length)*i+(cw/data.length-bw)/2;
      var bh=Math.max(2,(d.value/maxV)*ch);
      var y=pad.t+ch-bh;
      var lx=x+bw/2;  // FIXED: was '++(x+bw/2)' which is a JS increment bug
      var ly=pad.t+ch+14;
      return h('g',{key:i},
        h('rect',{x:x,y:y,width:bw,height:bh,fill:color,rx:3,opacity:.9}),
        h('text',{x:lx,y:ly,textAnchor:'middle',fontSize:8,fill:'var(--text2)',transform:'rotate(-20,'+lx+','+ly+')'},d.name.length>10?d.name.slice(0,10)+'...':d.name));
    }),
    h('line',{x1:pad.l,y1:pad.t,x2:pad.l,y2:pad.t+ch,stroke:'var(--border)'}),
    h('line',{x1:pad.l,y1:pad.t+ch,x2:pad.l+cw,y2:pad.t+ch,stroke:'var(--border)'}));
}

function SvgLine(props){
  var h=React.createElement;
  var data=props.data,color=props.color||'#6c63ff',isArea=props.isArea;
  if(!data||!data.length)return h('div',{style:{color:'var(--text3)',textAlign:'center',paddingTop:40,fontSize:12}},'No data');
  var W=500,H=220,pad={t:16,r:16,b:60,l:48};
  var cw=W-pad.l-pad.r,ch=H-pad.t-pad.b;
  var maxV=Math.max.apply(null,data.map(function(d){return d.value;}));
  if(maxV===0)maxV=1;
  var pts=data.map(function(d,i){return[pad.l+(cw/(data.length-1||1))*i,pad.t+ch-(d.value/maxV)*ch];});
  var pathD=pts.map(function(p,i){return(i===0?'M':'L')+p[0]+' '+p[1];}).join(' ');
  var areaD=pathD+' L'+pts[pts.length-1][0]+' '+(pad.t+ch)+' L'+pad.l+' '+(pad.t+ch)+' Z';
  var gid='ag'+uid();
  return h('svg',{viewBox:'0 0 '+W+' '+H,style:{width:'100%',height:'100%'},preserveAspectRatio:'xMidYMid meet'},
    isArea&&h('defs',null,h('linearGradient',{id:gid,x1:'0',y1:'0',x2:'0',y2:'1'},h('stop',{offset:'0%',stopColor:color,stopOpacity:.4}),h('stop',{offset:'100%',stopColor:color,stopOpacity:0}))),
    [0,0.25,0.5,0.75,1].map(function(t){var y=pad.t+ch*(1-t);return h('g',{key:t},h('line',{x1:pad.l,y1:y,x2:pad.l+cw,y2:y,stroke:'var(--border)',strokeDasharray:'3 3'}),h('text',{x:pad.l-4,y:y+4,textAnchor:'end',fontSize:9,fill:'var(--text3)'},Math.round(maxV*t)));}),
    isArea&&h('path',{d:areaD,fill:'url(#'+gid+')',strokeWidth:0}),
    h('path',{d:pathD,fill:'none',stroke:color,strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'}),
    pts.map(function(p,i){return h('g',{key:i},h('circle',{cx:p[0],cy:p[1],r:4,fill:color}),h('text',{x:p[0],y:pad.t+ch+14,textAnchor:'middle',fontSize:8,fill:'var(--text2)',transform:'rotate(-20,'+p[0]+','+(pad.t+ch+14)+')'},data[i].name.length>10?data[i].name.slice(0,10)+'...':data[i].name));}),
    h('line',{x1:pad.l,y1:pad.t,x2:pad.l,y2:pad.t+ch,stroke:'var(--border)'}),
    h('line',{x1:pad.l,y1:pad.t+ch,x2:pad.l+cw,y2:pad.t+ch,stroke:'var(--border)'}));
}

function SvgScatter(props){
  var h=React.createElement;
  var data=props.data,color=props.color||'#f59e42';
  if(!data||!data.length)return h('div',{style:{color:'var(--text3)',textAlign:'center',paddingTop:40,fontSize:12}},'No data');
  var W=500,H=220,pad={t:16,r:16,b:60,l:48};
  var cw=W-pad.l-pad.r,ch=H-pad.t-pad.b;
  var maxV=Math.max.apply(null,data.map(function(d){return d.value;}));
  if(maxV===0)maxV=1;
  return h('svg',{viewBox:'0 0 '+W+' '+H,style:{width:'100%',height:'100%'},preserveAspectRatio:'xMidYMid meet'},
    [0,0.25,0.5,0.75,1].map(function(t){var y=pad.t+ch*(1-t);return h('g',{key:t},h('line',{x1:pad.l,y1:y,x2:pad.l+cw,y2:y,stroke:'var(--border)',strokeDasharray:'3 3'}),h('text',{x:pad.l-4,y:y+4,textAnchor:'end',fontSize:9,fill:'var(--text3)'},Math.round(maxV*t)));}),
    data.map(function(d,i){
      var x=pad.l+(cw/(data.length||1))*i+(cw/data.length/2);
      var y=pad.t+ch-(d.value/maxV)*ch;
      return h('g',{key:i},h('circle',{cx:x,cy:y,r:6,fill:color,opacity:.8}),h('text',{x:x,y:pad.t+ch+14,textAnchor:'middle',fontSize:8,fill:'var(--text2)',transform:'rotate(-20,'+x+','+(pad.t+ch+14)+')'},d.name.length>9?d.name.slice(0,9)+'...':d.name));
    }),
    h('line',{x1:pad.l,y1:pad.t,x2:pad.l,y2:pad.t+ch,stroke:'var(--border)'}),
    h('line',{x1:pad.l,y1:pad.t+ch,x2:pad.l+cw,y2:pad.t+ch,stroke:'var(--border)'}));
}

function SvgPie(props){
  var h=React.createElement;
  var data=props.data,showLegend=props.showLegend;
  if(!data||!data.length)return h('div',{style:{color:'var(--text3)',textAlign:'center',paddingTop:40,fontSize:12}},'No data');
  var total=data.reduce(function(a,d){return a+d.value;},0);
  if(total===0)return h('div',{style:{color:'var(--text3)',textAlign:'center',paddingTop:40,fontSize:12}},'No data');
  var cx=120,cy=110,r=90;
  var slices=[],angle=-Math.PI/2;
  data.forEach(function(d,i){
    var sweep=(d.value/total)*Math.PI*2;
    var x1=cx+r*Math.cos(angle),y1=cy+r*Math.sin(angle);
    angle+=sweep;
    var x2=cx+r*Math.cos(angle),y2=cy+r*Math.sin(angle);
    var large=sweep>Math.PI?1:0;
    var mid=angle-sweep/2;
    slices.push({path:'M'+cx+' '+cy+' L'+x1+' '+y1+' A'+r+' '+r+' 0 '+large+' 1 '+x2+' '+y2+' Z',color:COLORS[i%COLORS.length],lx:cx+(r+18)*Math.cos(mid),ly:cy+(r+18)*Math.sin(mid),name:d.name,pct:Math.round(d.value/total*100),sweep:sweep});
  });
  var W=showLegend?360:260,H=240;
  return h('svg',{viewBox:'0 0 '+W+' '+H,style:{width:'100%',height:'100%'},preserveAspectRatio:'xMidYMid meet'},
    slices.map(function(s,i){return h('g',{key:i},h('path',{d:s.path,fill:s.color,stroke:'var(--bg2)',strokeWidth:2}),s.sweep>0.25&&h('text',{x:s.lx,y:s.ly,textAnchor:'middle',fontSize:9,fill:'var(--text)',fontWeight:'bold'},s.pct+'%'));}),
    showLegend&&data.map(function(d,i){return h('g',{key:i,transform:'translate(250,'+(20+i*20)+')'},h('rect',{x:0,y:0,width:12,height:12,fill:COLORS[i%COLORS.length],rx:2}),h('text',{x:16,y:10,fontSize:10,fill:'var(--text2)'},d.name.length>14?d.name.slice(0,14)+'...':d.name));}));
}