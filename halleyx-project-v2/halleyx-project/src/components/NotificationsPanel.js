// src/components/NotificationsPanel.js - Slide-in notifications panel (NEW FEATURE)
function NotificationsPanel(props){
  var h=React.createElement,app=useApp(),s=app.s;
  var rs=React.useState([]);var read=rs[0],setRead=rs[1];
  var ref=React.useRef(null);

  // Click outside to close
  React.useEffect(function(){
    function handler(e){if(ref.current&&!ref.current.contains(e.target)&&!e.target.closest('.notif-trigger'))props.onClose();}
    document.addEventListener('mousedown',handler);
    return function(){document.removeEventListener('mousedown',handler);};
  },[]);

  // Build notifications from orders
  var notifs=[];
  var now=Date.now();
  s.orders.forEach(function(o){
    var diff=(now-new Date(o.orderDate))/86400000;
    if(diff<1){
      notifs.push({id:'new-'+o.id,type:'new_order',title:'New order received',desc:o.firstName+' '+o.lastName+' ordered '+o.product,time:'Today',orderId:o.id});
    }
    if(o.status==='Completed'&&diff<3){
      notifs.push({id:'done-'+o.id,type:'completed',title:'Order completed',desc:'Order '+o.id+' for '+o.firstName+' '+o.lastName+' was completed',time:diff<1?'Today':Math.round(diff)+'d ago',orderId:o.id});
    }
    if(o.status==='In progress'&&diff>3){
      notifs.push({id:'slow-'+o.id,type:'alert',title:'Order still in progress',desc:'Order '+o.id+' has been in progress for '+Math.round(diff)+' days',time:Math.round(diff)+'d ago',orderId:o.id});
    }
  });
  // Add system notifs
  notifs.push({id:'sys-1',type:'system',title:'Dashboard Builder ready',desc:'Your custom dashboard is set up. Add widgets to get started.',time:'Now'});
  if(s.widgets.length>0)notifs.push({id:'sys-2',type:'system',title:s.widgets.length+' widgets active',desc:'Your dashboard has '+s.widgets.length+' configured widget(s).',time:'Session'});

  // Keep max 15
  notifs=notifs.slice(0,15);
  var unreadCount=notifs.filter(function(n){return read.indexOf(n.id)<0;}).length;

  function markAllRead(){setRead(notifs.map(function(n){return n.id;}));}

  var typeColor={'new_order':'var(--green)','completed':'var(--blue)','alert':'var(--orange)','system':'var(--accent)'};
  var typeIcon={'new_order':IC.cart,'completed':IC.check,'alert':IC.warn,'system':IC.gear};

  return h('div',{ref:ref,className:'notif-panel'},
    h('div',{className:'notif-header'},
      h('div',{style:{display:'flex',alignItems:'center',gap:8}},
        h(Ic,{d:IC.warn,s:15}),
        h('span',{style:{fontFamily:'var(--ff)',fontWeight:700,fontSize:14}},'Notifications'),
        unreadCount>0&&h('span',{className:'notif-badge'},unreadCount)),
      h('div',{style:{display:'flex',gap:8,alignItems:'center'}},
        unreadCount>0&&h('button',{className:'btn btn-g btn-s',onClick:markAllRead},'Mark all read'),
        h('button',{className:'btn btn-g btn-i btn-s',onClick:props.onClose},h(Ic,{d:IC.x,s:13})))),

    notifs.length===0?
      h('div',{className:'notif-empty'},h(Ic,{d:IC.check,s:40}),h('p',null,'All caught up! No notifications.'))
    :
      h('div',{style:{flex:1}},
        notifs.map(function(n){
          var isUnread=read.indexOf(n.id)<0;
          return h('div',{key:n.id,className:'notif-item'+(isUnread?' unread':''),onClick:function(){setRead(function(r){return r.indexOf(n.id)>=0?r:r.concat([n.id]);});}},
            h('div',{className:'notif-dot'}),
            h('div',{style:{width:32,height:32,borderRadius:8,background:'rgba(108,99,255,.12)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,color:typeColor[n.type]||'var(--accent)'}},
              h(Ic,{d:typeIcon[n.type]||IC.warn,s:15})),
            h('div',{className:'notif-content'},
              h('div',{className:'notif-title'},n.title),
              h('div',{className:'notif-desc'},n.desc),
              h('div',{className:'notif-time'},n.time)));
        })));
}