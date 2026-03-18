// src/components/WidgetConfigPanel.js - Side panel for widget configuration
function ConfigPanel(props){
  var h=React.createElement,w=props.widget;
  var cs=React.useState(Object.assign({},w));var cfg=cs[0],setCfg=cs[1];
  var es=React.useState({});var errs=es[0],setErrs=es[1];
  var sff=React.useState(!!w.applyFilter);var showFilter=sff[0],setShowFilter=sff[1];
  var fls=React.useState(w.filters||[{field:'',value:''}]);var filters=fls[0],setFilters=fls[1];

  function set(k,v){setCfg(function(c2){return Object.assign({},c2,{[k]:v});});if(errs[k])setErrs(function(e){var n=Object.assign({},e);delete n[k];return n;});}
  var isChart=CHART_TYPES.indexOf(cfg.type)>=0,isPie=cfg.type==='Pie Chart',isTbl=cfg.type==='Table',isKPI=cfg.type==='KPI Value';

  function validate(){
    var e={};
    if(!cfg.title||!cfg.title.trim())e.title='Required';
    if((cfg.width||1)<1)e.width='Min 1';if((cfg.height||1)<1)e.height='Min 1';
    if(isChart&&!cfg.xAxis)e.xAxis='Required';if(isChart&&!cfg.yAxis)e.yAxis='Required';
    if(isPie&&!cfg.chartData)e.chartData='Required';
    if(isTbl&&(!cfg.columns||!cfg.columns.length))e.columns='Select at least one column';
    if(isKPI&&!cfg.metric)e.metric='Required';
    setErrs(e);return Object.keys(e).length===0;
  }

  function ST(t){return h('div',{className:'stitle'},t);}

  return h(React.Fragment,null,
    h('div',{style:{position:'fixed',inset:0,zIndex:89},onClick:props.onClose}),
    h('div',{className:'sp'},
      h('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'16px 16px 13px',borderBottom:'1px solid var(--border)',position:'sticky',top:0,background:'var(--bg2)',zIndex:1}},
        h('div',{style:{display:'flex',alignItems:'center',gap:8}},h(Ic,{d:IC.gear,s:15}),h('span',{style:{fontFamily:'var(--ff)',fontWeight:700,fontSize:14}},'Widget Settings')),
        h('button',{className:'btn btn-g btn-i btn-s',onClick:props.onClose},h(Ic,{d:IC.x,s:13}))),
      h('div',{style:{padding:16,display:'flex',flexDirection:'column',gap:15}},
        h('div',null,ST('General'),
          h('div',{style:{display:'flex',flexDirection:'column',gap:11}},
            h('div',{className:'fg'},h('label',{className:'fl'},'Widget Title *'),h('input',{className:'fi'+(errs.title?' er':''),value:cfg.title||'',onChange:function(e){set('title',e.target.value);}}),errs.title&&h('span',{className:'ferr'},errs.title)),
            h('div',{className:'fg'},h('label',{className:'fl'},'Widget Type'),h('input',{className:'fi',value:cfg.type,readOnly:true})),
            h('div',{className:'fg'},h('label',{className:'fl'},'Description'),h('textarea',{className:'fta',value:cfg.description||'',onChange:function(e){set('description',e.target.value);},style:{minHeight:54}})))),
        h('div',null,ST('Widget Size'),
          h('div',{className:'g2'},
            h('div',{className:'fg'},h('label',{className:'fl'},'Width (Cols) *'),h('input',{className:'fi'+(errs.width?' er':''),type:'number',min:1,max:12,value:cfg.width||5,onChange:function(e){set('width',Math.max(1,parseInt(e.target.value)||1));}}),errs.width&&h('span',{className:'ferr'},errs.width)),
            h('div',{className:'fg'},h('label',{className:'fl'},'Height (Rows) *'),h('input',{className:'fi'+(errs.height?' er':''),type:'number',min:1,value:cfg.height||5,onChange:function(e){set('height',Math.max(1,parseInt(e.target.value)||1));}}),errs.height&&h('span',{className:'ferr'},errs.height)))),
        h('div',null,ST('Data Settings'),
          isKPI&&h('div',{style:{display:'flex',flexDirection:'column',gap:11}},
            h('div',{className:'fg'},h('label',{className:'fl'},'Select Metric *'),h('select',{className:'fsel'+(errs.metric?' er':''),value:cfg.metric||'',onChange:function(e){set('metric',e.target.value);}},h('option',{value:''},'Choose metric'),KPI_METRICS.map(function(o){return h('option',{key:o.key,value:o.key},o.label);})),errs.metric&&h('span',{className:'ferr'},errs.metric)),
            h('div',{className:'fg'},h('label',{className:'fl'},'Aggregation'),h('select',{className:'fsel',value:cfg.aggregation||'Count',onChange:function(e){set('aggregation',e.target.value);}},['Sum','Average','Count'].map(function(v){return h('option',{key:v,value:v},v);}))),
            h('div',{className:'fg'},h('label',{className:'fl'},'Data Format'),h('select',{className:'fsel',value:cfg.dataFormat||'Number',onChange:function(e){set('dataFormat',e.target.value);}},['Number','Currency'].map(function(v){return h('option',{key:v,value:v},v);}))),
            h('div',{className:'fg'},h('label',{className:'fl'},'Decimal Precision'),h('input',{className:'fi',type:'number',min:0,value:cfg.decimalPrecision||0,onChange:function(e){set('decimalPrecision',Math.max(0,parseInt(e.target.value)||0));}})));,
          isChart&&!isPie&&h('div',{style:{display:'flex',flexDirection:'column',gap:11}},
            h('div',{className:'fg'},h('label',{className:'fl'},'X-Axis Data *'),h('select',{className:'fsel'+(errs.xAxis?' er':''),value:cfg.xAxis||'',onChange:function(e){set('xAxis',e.target.value);}},h('option',{value:''},'Select field'),CHART_AXES.map(function(o){return h('option',{key:o.key,value:o.key},o.label);})),errs.xAxis&&h('span',{className:'ferr'},errs.xAxis)),
            h('div',{className:'fg'},h('label',{className:'fl'},'Y-Axis Data *'),h('select',{className:'fsel'+(errs.yAxis?' er':''),value:cfg.yAxis||'',onChange:function(e){set('yAxis',e.target.value);}},h('option',{value:''},'Select field'),CHART_AXES.map(function(o){return h('option',{key:o.key,value:o.key},o.label);})),errs.yAxis&&h('span',{className:'ferr'},errs.yAxis))),
          isPie&&h('div',{className:'fg'},h('label',{className:'fl'},'Chart Data *'),h('select',{className:'fsel'+(errs.chartData?' er':''),value:cfg.chartData||'',onChange:function(e){set('chartData',e.target.value);}},h('option',{value:''},'Select field'),[{key:'status',label:'Status'},{key:'product',label:'Product'},{key:'createdBy',label:'Created by'},{key:'quantity',label:'Quantity'},{key:'totalAmount',label:'Total amount'}].map(function(o){return h('option',{key:o.key,value:o.key},o.label);})),errs.chartData&&h('span',{className:'ferr'},errs.chartData)),
          isTbl&&h('div',{style:{display:'flex',flexDirection:'column',gap:11}},
            h('div',{className:'fg'},h('label',{className:'fl'},'Columns *'),h(MultiSel,{options:TABLE_COLS.map(function(c2){return{key:c2.key,label:c2.label};}),value:cfg.columns||[],onChange:function(v){set('columns',v);},placeholder:'Select columns...'}),errs.columns&&h('span',{className:'ferr'},errs.columns)),
            h('div',{className:'fg'},h('label',{className:'fl'},'Sort By'),h('select',{className:'fsel',value:cfg.sortBy||'',onChange:function(e){set('sortBy',e.target.value);}},  [{v:'',l:'None'},{v:'asc',l:'Ascending'},{v:'desc',l:'Descending'},{v:'orderDate',l:'Order Date'}].map(function(o){return h('option',{key:o.v,value:o.v},o.l);}))),
            h('div',{className:'fg'},h('label',{className:'fl'},'Pagination'),h('select',{className:'fsel',value:cfg.pagination||10,onChange:function(e){set('pagination',parseInt(e.target.value));}},[5,10,15].map(function(v){return h('option',{key:v,value:v},v);}))),
            h('label',{style:{display:'flex',alignItems:'center',gap:7,cursor:'pointer',fontSize:13,userSelect:'none'}},h('input',{type:'checkbox',checked:!!cfg.applyFilter,onChange:function(e){set('applyFilter',e.target.checked);setShowFilter(e.target.checked);},style:{accentColor:'var(--accent)'}}), ' Apply Filter'),
            showFilter&&h('div',{style:{background:'var(--bg3)',borderRadius:8,padding:10,display:'flex',flexDirection:'column',gap:7}},
              filters.map(function(f,i){return h('div',{key:i,style:{display:'flex',gap:7}},
                h('select',{className:'fsel',style:{flex:1},value:f.field,onChange:function(e){var n=filters.slice();n[i]=Object.assign({},n[i],{field:e.target.value});setFilters(n);}},h('option',{value:''},'Field'),TABLE_COLS.map(function(c2){return h('option',{key:c2.key,value:c2.key},c2.label);})),
                h('input',{className:'fi',style:{flex:1},placeholder:'Value',value:f.value,onChange:function(e){var n=filters.slice();n[i]=Object.assign({},n[i],{value:e.target.value});setFilters(n);}}),
                filters.length>1&&h('button',{className:'btn btn-d btn-i btn-s',onClick:function(){setFilters(filters.filter(function(_,j){return j!==i;}));}},h(Ic,{d:IC.x,s:11})));}),
              h('button',{className:'btn btn-g btn-s',style:{marginTop:2},onClick:function(){setFilters(filters.concat([{field:'',value:''}]));}},'+ Add Filter')))),
        (isChart||isTbl)&&h('div',null,ST('Styling'),
          isChart&&h('div',{style:{display:'flex',flexDirection:'column',gap:11}},
            h('div',{className:'fg'},h('label',{className:'fl'},'Chart Color'),h(ColorPick,{value:cfg.color||'#6c63ff',onChange:function(v){set('color',v);}})),
            !isPie&&h('label',{style:{display:'flex',alignItems:'center',gap:7,cursor:'pointer',fontSize:13,userSelect:'none'}},h('input',{type:'checkbox',checked:!!cfg.showDataLabel,onChange:function(e){set('showDataLabel',e.target.checked);},style:{accentColor:'var(--accent)'}}), ' Show Data Labels'),
            isPie&&h('label',{style:{display:'flex',alignItems:'center',gap:7,cursor:'pointer',fontSize:13,userSelect:'none'}},h('input',{type:'checkbox',checked:!!cfg.showLegend,onChange:function(e){set('showLegend',e.target.checked);},style:{accentColor:'var(--accent)'}}), ' Show Legend')),
          isTbl&&h('div',{style:{display:'flex',flexDirection:'column',gap:11}},
            h('div',{className:'fg'},h('label',{className:'fl'},'Font Size (12-18)'),h('input',{className:'fi',type:'number',min:12,max:18,value:cfg.fontSize||13,onChange:function(e){set('fontSize',Math.min(18,Math.max(12,parseInt(e.target.value)||13)));}})),
            h('div',{className:'fg'},h('label',{className:'fl'},'Header Background'),h(ColorPick,{value:cfg.headerBg||'#54bd95',onChange:function(v){set('headerBg',v);}})))),
        h('div',{style:{display:'flex',gap:8,paddingTop:8,borderTop:'1px solid var(--border)'}},
          h('button',{className:'btn btn-g btn-s',onClick:props.onClose,style:{flex:1}},'Cancel'),
          h('button',{className:'btn btn-p btn-s',onClick:function(){if(validate())props.onSave(Object.assign({},cfg,{filters:showFilter?filters:[]}));},style:{flex:1}},'Apply')))));
}