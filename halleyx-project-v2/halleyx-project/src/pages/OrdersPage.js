// src/pages/OrdersPage.js - Customer orders list with CRUD
function OrdersPage(props){
  var h=React.createElement,app=useApp(),s=app.s,d=app.d;
  var searchQ=(props.searchQuery||'').toLowerCase();
  var sf=React.useState(false);var showForm=sf[0],setShowForm=sf[1];
  var eo=React.useState(null);var editOrder=eo[0],setEditOrder=eo[1];
  var di=React.useState(null);var delId=di[0],setDelId=di[1];
  var cx=React.useState(null);var ctx=cx[0],setCtx=cx[1];
  var displayOrders=searchQ?s.orders.filter(function(o){
    return (o.id||'').toLowerCase().indexOf(searchQ)>=0||
           ((o.firstName||'')+' '+(o.lastName||'')).toLowerCase().indexOf(searchQ)>=0||
           (o.email||'').toLowerCase().indexOf(searchQ)>=0||
           (o.product||'').toLowerCase().indexOf(searchQ)>=0||
           (o.status||'').toLowerCase().indexOf(searchQ)>=0||
           (o.createdBy||'').toLowerCase().indexOf(searchQ)>=0;
  }):s.orders;
  var SHOW=['id','name','email','product','quantity','totalAmount','status','createdBy','orderDate'];
  var cols=TABLE_COLS.filter(function(c){return SHOW.indexOf(c.key)>=0;});

  function save(data){
    if(editOrder)d({t:'UPD_O',d:Object.assign({},data,{id:editOrder.id,orderDate:editOrder.orderDate})});
    else d({t:'ADD_O',d:data});
    setShowForm(false);setEditOrder(null);
  }
  function cellVal(o,col){
    if(col.key==='status')return h('span',{className:'bdg '+(SCLS[o.status]||'')},o.status);
    if(col.fn)return col.fn(o);
    return String(o[col.key]||'--');
  }

  return h('div',{style:{padding:'24px 28px',maxWidth:1400,margin:'0 auto'}},
    h('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:20}},
      h('div',null,h('h1',{style:{marginBottom:3}},'Customer Orders'),h('p',{style:{color:'var(--text2)',fontSize:13}},displayOrders.length+(searchQ?' results':'  orders total')+(searchQ?' for "'+props.searchQuery+'"':''))),
      h('div',{style:{display:'flex',gap:9}},
        h('button',{className:'export-btn',onClick:function(){exportOrdersCSV(displayOrders);}},h(Ic,{d:'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',s:13}),' Export CSV'),
        h('button',{className:'btn btn-p',onClick:function(){setEditOrder(null);setShowForm(true);}},h(Ic,{d:IC.plus,s:13}),' Create Order'))),
    displayOrders.length===0?
      h('div',{className:'card'},h('div',{className:'es'},h(Ic,{d:IC.cart,s:44}),h('h3',null,'No orders yet'),h('p',null,'Click Create Order to add your first order.'),h('button',{className:'btn btn-p',onClick:function(){setShowForm(true);}},h(Ic,{d:IC.plus,s:13}),' Create Order')))
    :
      h('div',{className:'card',style:{padding:0,overflow:'hidden'}},
        h('div',{style:{overflowX:'auto'}},
          h('table',{className:'dt'},
            h('thead',null,h('tr',null,cols.map(function(c){return h('th',{key:c.key},c.label);}),h('th',null,'Actions'))),
            h('tbody',null,displayOrders.map(function(o){
              return h('tr',{key:o.id,onContextMenu:function(e){e.preventDefault();setCtx({x:e.clientX,y:e.clientY,o:o});}},
                cols.map(function(c){return h('td',{key:c.key},cellVal(o,c));}),
                h('td',null,h('div',{style:{display:'flex',gap:5}},
                  h('button',{className:'btn btn-g btn-i btn-s',onClick:function(){setEditOrder(o);setShowForm(true);}},h(Ic,{d:IC.edit,s:12})),
                  h('button',{className:'btn btn-d btn-i btn-s',onClick:function(){setDelId(o.id);}},h(Ic,{d:IC.trash,s:12})))));
            }))))),
    ctx&&h(React.Fragment,null,
      h('div',{style:{position:'fixed',inset:0,zIndex:200},onClick:function(){setCtx(null);}}),
      h('div',{style:{position:'fixed',left:ctx.x,top:ctx.y,zIndex:201,background:'var(--bg2)',border:'1px solid var(--border)',borderRadius:'var(--rs)',padding:5,minWidth:130,boxShadow:'0 4px 24px rgba(0,0,0,.4)'}},
        h('div',{style:{padding:'8px 11px',cursor:'pointer',borderRadius:6,fontSize:13,display:'flex',gap:7,alignItems:'center',color:'var(--text)'},onClick:function(){setEditOrder(ctx.o);setShowForm(true);setCtx(null);},onMouseEnter:function(e){e.currentTarget.style.background='var(--surface)';},onMouseLeave:function(e){e.currentTarget.style.background='transparent';}},h(Ic,{d:IC.edit,s:12}),' Edit'),
        h('div',{style:{padding:'8px 11px',cursor:'pointer',borderRadius:6,fontSize:13,display:'flex',gap:7,alignItems:'center',color:'var(--red)'},onClick:function(){setDelId(ctx.o.id);setCtx(null);},onMouseEnter:function(e){e.currentTarget.style.background='rgba(255,92,106,.08)';},onMouseLeave:function(e){e.currentTarget.style.background='transparent';}},h(Ic,{d:IC.trash,s:12}),' Delete'))),
    showForm&&h(OrderForm,{order:editOrder,onClose:function(){setShowForm(false);setEditOrder(null);},onSave:save}),
    delId&&h(Confirm,{title:'Delete Order',msg:'This will permanently remove the order.',onOk:function(){d({t:'DEL_O',id:delId});setDelId(null);},onCancel:function(){setDelId(null);}}));
}