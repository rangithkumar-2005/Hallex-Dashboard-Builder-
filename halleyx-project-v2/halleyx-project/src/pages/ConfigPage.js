// src/pages/ConfigPage.js - Dashboard configuration with drag-and-drop
function ConfigPage(){
  var h=React.createElement,app=useApp(),s=app.s,d=app.d;
  var ws=React.useState(s.widgets.length?s.widgets.slice():[]);var widgets=ws[0],setWidgets=ws[1];
  var pw=React.useState(null);var panelW=pw[0],setPanelW=pw[1];
  var di=React.useState(null);var delId=di[0],setDelId=di[1];
  var dg=React.useState(null);var dragging=dg[0],setDragging=dg[1];
  var ex=React.useState({Charts:true,Tables:true,KPIs:true});var exp=ex[0],setExp=ex[1];
  var dragSrc=React.useRef(null),dragType=React.useRef(null),dragId=React.useRef(null);
  var fOrders=useFiltered(s.orders,s.dateFilter);

  function gs(w){return{gridColumn:'span '+Math.min(w.width||5,12),minHeight:(w.height||5)*56+'px'};}
  function dropWidget(e,idx){
    e.preventDefault();
    if(dragSrc.current==='palette'){
      var t=dragType.current;
      var nw=Object.assign({id:uid(),type:t,title:'Untitled',description:''},W_DEFS[t]||{});
      var arr=widgets.slice();arr.splice(idx,0,nw);setWidgets(arr);setPanelW(nw);
    } else if(dragSrc.current==='canvas'&&dragId.current){
      var fi=widgets.findIndex(function(w2){return w2.id===dragId.current;});
      if(fi<0||fi===idx){setDragging(null);return;}
      var arr2=widgets.slice();var moved=arr2.splice(fi,1)[0];arr2.splice(idx>fi?idx-1:idx,0,moved);setWidgets(arr2);
    }
    dragSrc.current=null;dragId.current=null;dragType.current=null;setDragging(null);
  }

  return h('div',{style:{display:'flex',height:'calc(100vh - 60px)',overflow:'hidden'}},
    // Widget palette sidebar
    h('div',{style:{width:200,flexShrink:0,background:'var(--bg2)',borderRight:'1px solid var(--border)',overflowY:'auto',padding:'12px 0'}},
      h('div',{style:{padding:'0 13px 9px',fontSize:10,fontWeight:700,color:'var(--text3)',textTransform:'uppercase',letterSpacing:'.1em'}},'Widget Library'),
      GROUPS.map(function(g){
        return h('div',{key:g.label},
          h('div',{onClick:function(){setExp(function(e2){return Object.assign({},e2,{[g.label]:!e2[g.label]});});},style:{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'7px 13px',cursor:'pointer',color:'var(--text2)',fontSize:12,fontWeight:600,userSelect:'none'}},g.label,exp[g.label]?h(Ic,{d:IC.chevD,s:12}):h(Ic,{d:IC.chevR,s:12})),
          exp[g.label]&&g.items.map(function(t){return h('div',{key:t,draggable:true,className:'pi',onDragStart:function(e){dragSrc.current='palette';dragType.current=t;e.dataTransfer.effectAllowed='copy';}},h('span',null,t),h(Ic,{d:IC.grip,s:12}));})
        );
      }),
      h('div',{style:{padding:'12px 13px',borderTop:'1px solid var(--border)',marginTop:8}},h('p',{style:{fontSize:11,color:'var(--text3)',lineHeight:1.6}},'Drag widgets onto the canvas to build your dashboard.'))),

    // Canvas area
    h('div',{style:{flex:1,overflowY:'auto',padding:'20px 24px',background:'var(--bg)'}},
      h('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:16}},
        h('div',{style:{display:'flex',alignItems:'center',gap:10}},
          h('button',{className:'btn btn-g btn-s',onClick:function(){d({t:'VIEW',v:'dashboard'});}},h(Ic,{d:IC.back,s:13}),' Back'),
          h('div',null,h('h2',{style:{margin:0,fontSize:'1rem'}},'Configure Dashboard'),h('p',{style:{color:'var(--text3)',fontSize:12,margin:0}},widgets.length+' widget(s)'))),
        h('button',{className:'btn btn-p',onClick:function(){d({t:'SET_W',w:widgets});d({t:'VIEW',v:'dashboard'});}},h(Ic,{d:IC.save,s:13}),' Save Configuration')),
      h('div',{onDragOver:function(e){e.preventDefault();},onDrop:function(e){dropWidget(e,widgets.length);},style:{minHeight:450}},
        widgets.length===0?
          h('div',{style:{border:'2px dashed var(--border2)',borderRadius:'var(--rl)',minHeight:360,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:10,color:'var(--text3)'}},h('div',{style:{fontSize:34,opacity:.15}},'[+]'),h('p',{style:{fontSize:13}},'Drag widgets from the left panel to get started'))
        :
          h('div',{style:{display:'grid',gridTemplateColumns:'repeat(12,1fr)',gap:11,alignItems:'start'}},
            widgets.map(function(w,idx){
              return h('div',{key:w.id,
                style:Object.assign({},gs(w),{background:'var(--surface)',border:'1px solid '+(panelW&&panelW.id===w.id?'var(--accent)':'var(--border)'),borderRadius:'var(--rl)',overflow:'hidden',opacity:dragging===w.id?.4:1,display:'flex',flexDirection:'column',transition:'border-color .15s'}),
                draggable:true,onDragStart:function(e){dragSrc.current='canvas';dragId.current=w.id;setDragging(w.id);e.dataTransfer.effectAllowed='move';},onDragOver:function(e){e.preventDefault();},onDrop:function(e){dropWidget(e,idx);},onDragEnd:function(){setDragging(null);}},
                h('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'8px 12px',borderBottom:'1px solid var(--border)',background:'var(--bg2)',cursor:'grab',flexShrink:0}},
                  h('div',{style:{display:'flex',alignItems:'center',gap:7}},h(Ic,{d:IC.grip,s:12}),h('span',{style:{fontSize:12,fontWeight:600,fontFamily:'var(--ff)'}},w.title||'Untitled'),h('span',{style:{fontSize:10,color:'var(--text3)',background:'var(--surface2)',padding:'1px 7px',borderRadius:10}},w.type)),
                  h('div',{style:{display:'flex',gap:4}},
                    h('button',{className:'btn btn-g btn-i btn-s',style:{color:panelW&&panelW.id===w.id?'var(--accent2)':undefined},onClick:function(){setPanelW(panelW&&panelW.id===w.id?null:w);}},h(Ic,{d:IC.gear,s:12})),
                    h('button',{className:'btn btn-d btn-i btn-s',onClick:function(){setDelId(w.id);}},h(Ic,{d:IC.trash,s:12})))),
                h('div',{style:{flex:1,padding:12,minHeight:0}},h(WidgetRender,{widget:w,orders:fOrders})));
            })))),
    panelW&&h(ConfigPanel,{widget:panelW,onClose:function(){setPanelW(null);},onSave:function(upd){setWidgets(function(ws2){return ws2.map(function(w){return w.id===upd.id?upd:w;});});setPanelW(null);}}),
    delId&&h(Confirm,{title:'Remove Widget',msg:'Remove this widget from the dashboard?',onOk:function(){setWidgets(function(ws2){return ws2.filter(function(w){return w.id!==delId;});});setDelId(null);if(panelW&&panelW.id===delId)setPanelW(null);},onCancel:function(){setDelId(null);}}));
}