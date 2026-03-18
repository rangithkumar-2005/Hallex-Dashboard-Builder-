// src/store/AppContext.js - Global state management
var AppCtx=React.createContext(null);

function appReducer(s,a){
  if(a.t==='VIEW') return Object.assign({},s,{view:a.v});
  if(a.t==='ADD_O') return Object.assign({},s,{orders:s.orders.concat([Object.assign({},a.d,{id:'ORD-'+Math.random().toString(36).slice(2,6).toUpperCase(),orderDate:new Date().toISOString()})])});
  if(a.t==='UPD_O') return Object.assign({},s,{orders:s.orders.map(function(o){return o.id===a.d.id?Object.assign({},o,a.d):o;})});
  if(a.t==='DEL_O') return Object.assign({},s,{orders:s.orders.filter(function(o){return o.id!==a.id;})});
  if(a.t==='SET_W') return Object.assign({},s,{widgets:a.w});
  if(a.t==='DEL_W') return Object.assign({},s,{widgets:s.widgets.filter(function(w){return w.id!==a.id;})});
  if(a.t==='DATE')  return Object.assign({},s,{dateFilter:a.v});
  if(a.t==='NOTIF') return Object.assign({},s,{showNotif:a.v});
  return s;
}

function AppProvider(props){
  var rd=React.useReducer(appReducer,{orders:[],widgets:[],view:'dashboard',dateFilter:'all'});
  var s=rd[0],d=rd[1];
  React.useEffect(function(){
    genOrders().forEach(function(o){d({t:'ADD_O',d:o});});
  },[]);
  return React.createElement(AppCtx.Provider,{value:{s:s,d:d}},props.children);
}

function useApp(){return React.useContext(AppCtx);}

function useFiltered(orders,filter){return filterByDate(orders,filter);}