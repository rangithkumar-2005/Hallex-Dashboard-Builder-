// src/pages/DashboardPage.js - Main dashboard with widgets and date filter
function DashboardPage(){
  var h=React.createElement,app=useApp(),s=app.s,d=app.d;
  var di=React.useState(null);var delId=di[0],setDelId=di[1];
  var fOrders=useFiltered(s.orders,s.dateFilter);
  var has=s.widgets.length>0;
  function gs(w){return{gridColumn:'span '+Math.min(w.width||5,12),minHeight:(w.height||5)*56+'px'};}

  return h('div',{style:{padding:'24px 28px',maxWidth:1600,margin:'0 auto'}},
    h('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:20,flexWrap:'wrap',gap:10}},
      h('div',null,h('h1',{style:{marginBottom:3}},'Dashboard'),has&&h('p',{style:{color:'var(--text2)',fontSize:13}},fOrders.length+' order(s) shown | '+s.widgets.length+' widget(s)')),
      h('div',{style:{display:'flex',alignItems:'center',gap:10,flexWrap:'wrap'}},
        has&&h('div',{style:{display:'flex',alignItems:'center',gap:8}},
          h('span',{style:{fontSize:12,color:'var(--text3)'}},'Show data for'),
          h('select',{className:'fsel',style:{width:'auto',minWidth:130,fontSize:13,padding:'7px 10px'},value:s.dateFilter,onChange:function(e){d({t:'DATE',v:e.target.value});}},DATE_OPTS.map(function(o){return h('option',{key:o.v,value:o.v},o.l);}))),
        h('button',{className:'btn btn-p',onClick:function(){d({t:'VIEW',v:'config'});}},h(Ic,{d:IC.gear,s:13}),' Configure Dashboard'))),
    !has?
      h('div',{className:'card',style:{border:'2px dashed var(--border2)'}},
        h('div',{className:'es'},h(Ic,{d:IC.layout,s:44}),h('h3',null,'No widgets configured'),h('p',null,'Your dashboard is empty. Click Configure Dashboard to add charts, tables, and KPI cards.'),h('button',{className:'btn btn-p',onClick:function(){d({t:'VIEW',v:'config'});}},h(Ic,{d:IC.gear,s:13}),' Configure Dashboard')))
    :
      h('div',{style:{display:'grid',gridTemplateColumns:'repeat(12,1fr)',gap:13,alignItems:'start'}},
        s.widgets.map(function(w){
          return h('div',{key:w.id,className:'wc wi',style:Object.assign({},gs(w),{background:'var(--surface)',border:'1px solid var(--border)',borderRadius:'var(--rl)',overflow:'hidden',display:'flex',flexDirection:'column'})},
            h('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'9px 12px',borderBottom:'1px solid var(--border)',background:'var(--bg2)',flexShrink:0}},
              h('span',{style:{fontSize:12,fontWeight:700,fontFamily:'var(--ff)'}},w.title),
              h('div',{className:'wa',style:{display:'flex',gap:4,opacity:0,transition:'opacity .15s'}},
                h('button',{className:'btn btn-g btn-i btn-s',onClick:function(){d({t:'VIEW',v:'config'});}},h(Ic,{d:IC.gear,s:12})),
                h('button',{className:'btn btn-d btn-i btn-s',onClick:function(){setDelId(w.id);}},h(Ic,{d:IC.trash,s:12})))),
            h('div',{style:{flex:1,padding:'10px 12px',minHeight:0}},h(WidgetRender,{widget:w,orders:fOrders})));
        })),
    delId&&h(Confirm,{title:'Remove Widget',msg:'Remove this widget from the dashboard?',onOk:function(){d({t:'DEL_W',id:delId});setDelId(null);},onCancel:function(){setDelId(null);}}),
    h('style',null,'.wc:hover .wa{opacity:1!important}'));
}