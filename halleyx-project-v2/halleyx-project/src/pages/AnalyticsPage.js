// src/pages/AnalyticsPage.js - Analytics & insights page (NEW FEATURE)
function AnalyticsPage(){
  var h=React.createElement,app=useApp(),s=app.s;
  var orders=s.orders;

  // Compute summary stats
  var totalRevenue=orders.reduce(function(a,o){return a+(o.totalAmount||0);},0);
  var totalOrders=orders.length;
  var avgOrder=totalOrders?totalRevenue/totalOrders:0;
  var pending=orders.filter(function(o){return o.status==='Pending';}).length;
  var completed=orders.filter(function(o){return o.status==='Completed';}).length;
  var inProgress=orders.filter(function(o){return o.status==='In progress';}).length;

  // Revenue by product
  var byProduct={};
  orders.forEach(function(o){byProduct[o.product]=(byProduct[o.product]||0)+(o.totalAmount||0);});
  var productList=Object.keys(byProduct).map(function(k){return{name:k,val:byProduct[k]};}).sort(function(a,b){return b.val-a.val;});
  var maxProd=productList.length?productList[0].val:1;

  // Revenue by creator
  var byCreator={};
  orders.forEach(function(o){byCreator[o.createdBy]=(byCreator[o.createdBy]||0)+(o.totalAmount||0);});
  var creatorList=Object.keys(byCreator).map(function(k){return{name:k,val:byCreator[k]};}).sort(function(a,b){return b.val-a.val;});
  var maxCreator=creatorList.length?creatorList[0].val:1;

  // Orders by day (last 14 days)
  var now=Date.now();
  var dayBuckets={};
  for(var dd=13;dd>=0;dd--){
    var d2=new Date(now-dd*86400000);
    var key=d2.toLocaleDateString('en',{month:'short',day:'numeric'});
    dayBuckets[key]=0;
  }
  orders.forEach(function(o){
    var diff=(now-new Date(o.orderDate))/86400000;
    if(diff<=14){
      var key2=new Date(o.orderDate).toLocaleDateString('en',{month:'short',day:'numeric'});
      if(dayBuckets[key2]!==undefined)dayBuckets[key2]++;
    }
  });
  var dayList=Object.keys(dayBuckets).map(function(k){return{name:k,val:dayBuckets[k]};});
  var maxDay=Math.max.apply(null,dayList.map(function(d3){return d3.val;}));
  if(!maxDay)maxDay=1;

  function StatCard(label,value,sub,color){
    return h('div',{className:'stat-card'},
      h('div',{className:'stat-label'},label),
      h('div',{className:'stat-value',style:{color:color||'var(--accent2)'}},value),
      h('div',{className:'stat-sub'},sub));
  }

  function BarRow(name,val,max,color){
    var pct=max?Math.round(val/max*100):0;
    return h('div',{className:'bar-row'},
      h('div',{className:'bar-label',title:name},name.length>20?name.slice(0,20)+'...':name),
      h('div',{className:'bar-track'},h('div',{className:'bar-fill',style:{width:pct+'%',background:color||'var(--accent)'}})),
      h('div',{className:'bar-val'},'$'+Math.round(val).toLocaleString()));
  }

  return h('div',{style:{padding:'24px 28px',maxWidth:1400,margin:'0 auto'}},
    h('div',{style:{marginBottom:24}},
      h('h1',{style:{marginBottom:4}},'Analytics'),
      h('p',{style:{color:'var(--text2)',fontSize:13}},'Summary insights from '+totalOrders+' orders')),

    // Summary KPIs
    h('div',{className:'stat-grid'},
      StatCard('Total Revenue','$'+totalRevenue.toFixed(2),'All time','var(--green)'),
      StatCard('Total Orders',totalOrders,'Customer orders','var(--accent2)'),
      StatCard('Avg Order Value','$'+avgOrder.toFixed(2),'Per order','var(--blue)'),
      StatCard('Completed',completed,'Orders done','var(--green)'),
      StatCard('In Progress',inProgress,'Being processed','var(--orange)'),
      StatCard('Pending',pending,'Awaiting action','var(--text2)')),

    // Charts row
    h('div',{className:'analytics-grid'},

      // Revenue by product
      h('div',{className:'analytics-card'},
        h('h3',null,'Revenue by Product'),
        productList.length===0?h('p',{style:{color:'var(--text3)',fontSize:13}},'No data yet'):
        productList.map(function(p,i){return BarRow(p.name,p.val,maxProd,COLORS[i%COLORS.length]);})
      ),

      // Revenue by creator
      h('div',{className:'analytics-card'},
        h('h3',null,'Revenue by Sales Rep'),
        creatorList.length===0?h('p',{style:{color:'var(--text3)',fontSize:13}},'No data yet'):
        creatorList.map(function(c,i){return BarRow(c.name,c.val,maxCreator,COLORS[(i+3)%COLORS.length]);})
      )),

    // Order status breakdown
    h('div',{className:'analytics-grid'},
      h('div',{className:'analytics-card'},
        h('h3',null,'Order Status Distribution'),
        h('div',{className:'progress-ring-wrap'},
          [{label:'Pending',val:pending,color:'var(--orange)'},{label:'In Progress',val:inProgress,color:'var(--blue)'},{label:'Completed',val:completed,color:'var(--green)'}].map(function(item){
            var pct=totalOrders?Math.round(item.val/totalOrders*100):0;
            return h('div',{key:item.label,className:'donut-item'},
              h('svg',{width:80,height:80,viewBox:'0 0 80 80'},
                h('circle',{cx:40,cy:40,r:30,fill:'none',stroke:'var(--border2)',strokeWidth:8}),
                h('circle',{cx:40,cy:40,r:30,fill:'none',stroke:item.color,strokeWidth:8,strokeDasharray:2*Math.PI*30,strokeDashoffset:2*Math.PI*30*(1-pct/100),strokeLinecap:'round',transform:'rotate(-90 40 40)',style:{transition:'stroke-dashoffset .6s ease'}}),
                h('text',{x:40,y:44,textAnchor:'middle',fontSize:14,fontWeight:700,fill:'var(--text)',fontFamily:'var(--ff)'},pct+'%')),
              h('div',{className:'donut-lbl'},item.label),
              h('div',{className:'donut-val',style:{color:item.color}},item.val+' orders'));
          }))),

      // Daily orders (last 14 days)
      h('div',{className:'analytics-card'},
        h('h3',null,'Orders - Last 14 Days'),
        h('div',{style:{display:'flex',alignItems:'flex-end',gap:4,height:120,paddingTop:10}},
          dayList.map(function(d4,i){
            var hpct=maxDay?Math.round(d4.val/maxDay*100):0;
            return h('div',{key:i,style:{flex:1,display:'flex',flexDirection:'column',alignItems:'center',gap:3}},
              h('div',{style:{width:'100%',height:hpct+'%',minHeight:d4.val?3:0,background:'var(--accent)',borderRadius:'3px 3px 0 0',opacity:.8,transition:'height .4s ease'}}),
              i%3===0&&h('div',{style:{fontSize:8,color:'var(--text3)',textAlign:'center',marginTop:3,writingMode:'vertical-rl',transform:'rotate(180deg)',height:22}},d4.name));
          })))))
  );
}