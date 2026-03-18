// src/App.js - Root app with auth routing
// Flow: Login -> Dashboard | Signup | ForgotPassword
//       Dashboard -> ConfigPage (drag-drop) | OrdersPage

function App(){
  var h=React.createElement;
  var au=React.useState(null);var authedUser=au[0],setAuthedUser=au[1];
  var ap=React.useState('login');var authPage=ap[0],setAuthPage=ap[1];

  // Show auth pages when not logged in
  if(!authedUser){
    if(authPage==='signup')  return h(SignupPage,{onSwitch:setAuthPage,onLogin:setAuthedUser});
    if(authPage==='forgot')  return h(ForgotPasswordPage,{onSwitch:setAuthPage});
    return h(LoginPage,{onLogin:setAuthedUser,onSwitch:setAuthPage,onForgot:function(){setAuthPage('forgot');}});
  }

  // Authenticated: wrap with AppProvider and show authed layout
  return h(AppProvider,null,
    h(AuthedLayout,{user:authedUser,onLogout:function(){setAuthedUser(null);setAuthPage('login');}}));
}

function AuthedLayout(props){
  var h=React.createElement,app=useApp(),s=app.s,d=app.d,user=props.user;
  var th=React.useState(false);var isLight=th[0],setIsLight=th[1];
  var np=React.useState(false);var showNotif=np[0],setShowNotif=np[1];
  var sp=React.useState(false);var showProfile=sp[0],setShowProfile=sp[1];
  var sq=React.useState('');var searchQ=sq[0],setSearchQ=sq[1];
  var unread=React.useMemo(function(){
    var now=Date.now();
    return s.orders.filter(function(o){return (now-new Date(o.orderDate))/86400000<1;}).length;
  },[s.orders]);

  function toggleTheme(){
    var next=!isLight;
    setIsLight(next);
    document.body.classList.toggle('light',next);
  }

  return h('div',{style:{minHeight:'100vh',display:'flex',flexDirection:'column'}},
    // --- NAVBAR (enhanced with new feature buttons) ---
    h('nav',{className:'nav'},
      h('div',{className:'nlogo'},'halley',h('span',null,'x')),
      h('button',{className:'ntab'+((s.view==='dashboard'||s.view==='config')?' act':''),onClick:function(){d({t:'VIEW',v:'dashboard'});setShowNotif(false);setShowProfile(false);}},h(Ic,{d:IC.layout,s:13}),' Dashboard'),
      h('button',{className:'ntab'+(s.view==='orders'?' act':''),onClick:function(){d({t:'VIEW',v:'orders'});setShowNotif(false);setShowProfile(false);}},h(Ic,{d:IC.cart,s:13}),' Customer Orders'),
      h('button',{className:'ntab'+(s.view==='analytics'?' act':''),onClick:function(){d({t:'VIEW',v:'analytics'});setShowNotif(false);setShowProfile(false);}},h(Ic,{d:'M18 20V10M12 20V4M6 20v-6',s:13}),' Analytics'),

      // Search bar (shows when on orders page)
      s.view==='orders'&&h(SearchBar,{value:searchQ,onChange:setSearchQ,placeholder:'Search orders...'}),

      h('div',{style:{marginLeft:'auto',display:'flex',alignItems:'center',gap:6}}),

      // Theme toggle
      h('button',{className:'theme-btn',onClick:toggleTheme,title:isLight?'Switch to Dark':'Switch to Light'},
        h(Ic,{d:isLight?'M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z':'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z',s:14}),
        isLight?'Light':'Dark'),

      // Notifications bell
      h('div',{style:{position:'relative',display:'inline-flex'}},
        h('button',{className:'theme-btn notif-trigger',onClick:function(){setShowNotif(!showNotif);setShowProfile(false);}},
          h(Ic,{d:'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0',s:14})),
        unread>0&&h('span',{style:{position:'absolute',top:-4,right:-4,background:'var(--red)',color:'#fff',borderRadius:'50%',width:16,height:16,fontSize:9,fontWeight:700,display:'flex',alignItems:'center',justifyContent:'center',pointerEvents:'none'}},unread)),

      h(UserMenu,{user:user,onLogout:props.onLogout,onProfile:function(){setShowProfile(true);setShowNotif(false);}})),

    // --- PAGE CONTENT ---
    h('div',{style:{flex:1,overflow:'auto',position:'relative'}},
      s.view==='dashboard'&&h(DashboardPage,null),
      s.view==='config'   &&h(ConfigPage,null),
      s.view==='analytics'&&h(AnalyticsPage,null),
      s.view==='orders'   &&h(OrdersPage,{searchQuery:searchQ}),
      showProfile         &&h('div',{style:{position:'absolute',inset:0,background:'var(--bg)',zIndex:10,overflowY:'auto'}},h(ProfilePage,{user:user,onClose:function(){setShowProfile(false);},onLogout:props.onLogout}))),

    // --- NOTIFICATIONS PANEL ---
    showNotif&&h(NotificationsPanel,{onClose:function(){setShowNotif(false);}}));
}

// Mount the app
var root=ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App,null));