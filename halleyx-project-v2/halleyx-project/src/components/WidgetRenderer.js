// src/components/WidgetRenderer.js - Renders any widget type from config+data
function WidgetRender(props){
  var h=React.createElement;
  var w=props.widget,orders=props.orders,t=w.type,c=w.color||'#6c63ff';
  var fOrders=(w.applyFilter&&w.filters&&w.filters.length)?
    orders.filter(function(o){return w.filters.every(function(f){return !f.field||!f.value||String(getVal(o,f.field)||'').toLowerCase().indexOf(f.value.toLowerCase())>=0;});}):orders;

  if(CHART_TYPES.indexOf(t)>=0){
    var data=aggData(fOrders,w.xAxis||'product',w.yAxis||'totalAmount');
    if(t==='Bar Chart')   return h('div',{style:{width:'100%',height:'100%',minHeight:180}},h(SvgBar,{data:data,color:c}));
    if(t==='Line Chart')  return h('div',{style:{width:'100%',height:'100%',minHeight:180}},h(SvgLine,{data:data,color:c}));
    if(t==='Area Chart')  return h('div',{style:{width:'100%',height:'100%',minHeight:180}},h(SvgLine,{data:data,color:c,isArea:true}));
    if(t==='Scatter Plot')return h('div',{style:{width:'100%',height:'100%',minHeight:180}},h(SvgScatter,{data:data,color:c}));
  }
  if(t==='Pie Chart'){
    var pd=pieData(fOrders,w.chartData||'status');
    return h('div',{style:{width:'100%',height:'100%',minHeight:180}},h(SvgPie,{data:pd,showLegend:!!w.showLegend}));
  }
  if(t==='Table'){
    var colDefs=(w.columns||[]).map(function(k){return TABLE_COLS.filter(function(c2){return c2.key===k;})[0];}).filter(Boolean);
    var rows=fOrders.slice();
    if(w.sortBy==='asc')rows.sort(function(a,b){return(a.totalAmount||0)-(b.totalAmount||0);});
    else if(w.sortBy==='desc')rows.sort(function(a,b){return(b.totalAmount||0)-(a.totalAmount||0);});
    else if(w.sortBy==='orderDate')rows.sort(function(a,b){return new Date(b.orderDate)-new Date(a.orderDate);});
    rows=rows.slice(0,w.pagination||10);
    var fs=w.fontSize||13,hbg=w.headerBg||'#54bd95';
    return h('div',{style:{overflowX:'auto',height:'100%',overflowY:'auto'}},
      h('table',{style:{width:'100%',borderCollapse:'collapse',fontSize:fs}},
        h('thead',null,h('tr',null,colDefs.map(function(c2){return h('th',{key:c2.key,style:{background:hbg,color:'#fff',padding:'7px 10px',textAlign:'left',fontSize:fs-2,fontFamily:'var(--ff)',fontWeight:700,whiteSpace:'nowrap'}},c2.label);}))),
        h('tbody',null,rows.length===0?h('tr',null,h('td',{colSpan:colDefs.length,style:{textAlign:'center',padding:20,color:'var(--text3)'}},'No data')):
          rows.map(function(o,i){return h('tr',{key:o.id,style:{background:i%2===0?'transparent':'rgba(255,255,255,.02)'}},
            colDefs.map(function(c2){return h('td',{key:c2.key,style:{padding:'7px 10px',borderBottom:'1px solid var(--border)',whiteSpace:'nowrap'}},
              c2.key==='status'?h('span',{className:'bdg '+(SCLS[o.status]||'')},o.status):c2.fn?c2.fn(o):(String(o[c2.key]||'--')));})
          );}))));
  }
  if(t==='KPI Value'){
    var val=kpiVal(fOrders,w.metric,w.aggregation,w.dataFormat,w.decimalPrecision);
    var mlabel=(KPI_METRICS.filter(function(m){return m.key===w.metric;})[0]||{label:w.metric||'Metric'}).label;
    return h('div',{style:{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',height:'100%',gap:8}},
      h('div',{style:{fontSize:'2.2rem',fontWeight:800,fontFamily:'var(--ff)',color:'var(--accent2)',lineHeight:1}},val),
      h('div',{style:{fontSize:11,color:'var(--text3)',textTransform:'uppercase',letterSpacing:'.08em',textAlign:'center'}},mlabel),
      w.aggregation&&h('div',{style:{fontSize:10,color:'var(--text3)'}},w.aggregation));
  }
  return h('div',{style:{display:'flex',alignItems:'center',justifyContent:'center',height:'100%',color:'var(--text3)',fontSize:12}},'Configure widget settings');
}