// src/utils/helpers.js - Pure utility functions
function uid(){return Math.random().toString(36).slice(2)+Date.now().toString(36);}

function genOrders(){
  var first=['Alice','Bob','Carol','David','Emma','Frank','Grace','Henry','Irene','Jack','Karen','Leo'];
  var last=['Smith','Johnson','Williams','Brown','Davis','Miller','Wilson','Moore','Taylor','Anderson','Thomas','Jackson'];
  var cities=['New York','Toronto','Sydney','Singapore','Hong Kong','Los Angeles','Chicago'];
  var now=Date.now();
  return first.map(function(fn,i){
    var prod=PRODUCTS[i%PRODUCTS.length];
    var qty=Math.floor(Math.random()*4)+1;
    var days=Math.floor(Math.random()*90);
    return{id:'ORD-'+Math.random().toString(36).slice(2,7).toUpperCase(),
      firstName:fn,lastName:last[i],email:'user'+(i+1)+'@example.com',phone:'+1-555-'+(1000+i*111),
      streetAddress:(100+i)+' Main St',city:cities[i%7],state:'NY',postalCode:String(10000+i*111),country:COUNTRIES[i%5],
      product:prod.label,quantity:qty,unitPrice:prod.price,totalAmount:+(prod.price*qty).toFixed(2),
      status:STATUSES[i%3],createdBy:CREATORS[i%4],orderDate:new Date(now-days*86400000).toISOString()};
  });
}

function filterByDate(orders,filter){
  var now=new Date();
  return orders.filter(function(o){
    if(filter==='all')return true;
    var diff=(now-new Date(o.orderDate))/86400000;
    if(filter==='today')return diff<1;
    return diff<=parseInt(filter);
  });
}

function getVal(o,key){
  if(key==='customerName')return o.firstName+' '+o.lastName;
  return o[key];
}

function aggData(orders,xKey,yKey){
  var map={};
  orders.forEach(function(o){
    var x=String(getVal(o,xKey)||'?');
    var y=parseFloat(getVal(o,yKey))||0;
    if(!map[x])map[x]={name:x,value:0};
    map[x].value+=y;
  });
  return Object.keys(map).map(function(k){return{name:k,value:+map[k].value.toFixed(2)};});
}

function pieData(orders,field){
  var map={};
  orders.forEach(function(o){var v=String(getVal(o,field)||'?');map[v]=(map[v]||0)+1;});
  return Object.keys(map).map(function(k){return{name:k,value:map[k]};});
}

function kpiVal(orders,metric,agg,fmt,prec){
  if(!orders.length)return '--';
  var vals=orders.map(function(o){return parseFloat(getVal(o,metric))||0;});
  var r;
  if(agg==='Count')r=orders.length;
  else if(agg==='Sum')r=vals.reduce(function(a,b){return a+b;},0);
  else r=vals.reduce(function(a,b){return a+b;},0)/vals.length;
  var s=r.toFixed(prec||0);
  return fmt==='Currency'?'$'+s:s;
}

function pwStrength(pw){
  if(!pw)return{label:'',color:'transparent',width:'0%'};
  var score=0;
  if(pw.length>=8)score++;if(pw.length>=12)score++;
  if(/[A-Z]/.test(pw))score++;if(/[0-9]/.test(pw))score++;if(/[^A-Za-z0-9]/.test(pw))score++;
  if(score<=1)return{label:'Weak',color:'var(--red)',width:'25%'};
  if(score<=2)return{label:'Fair',color:'var(--orange)',width:'50%'};
  if(score<=3)return{label:'Good',color:'var(--blue)',width:'75%'};
  return{label:'Strong',color:'var(--green)',width:'100%'};
}