// src/data/constants.js - All static data and widget definitions
var PRODUCTS=[{label:'Fiber Internet 300 Mbps',price:49.99},{label:'5G Unlimited Mobile Plan',price:39.99},{label:'Fiber Internet 1 Gbps',price:89.99},{label:'Business Internet 500 Mbps',price:129.99},{label:'VoIP Corporate Package',price:199.99}];
var COUNTRIES=['United States','Canada','Australia','Singapore','Hong Kong'];
var STATUSES=['Pending','In progress','Completed'];
var CREATORS=['Mr. Michael Harris','Mr. Ryan Cooper','Ms. Olivia Carter','Mr. Lucas Martin'];
var SCLS={'Pending':'bp','In progress':'bi','Completed':'bc'};
var COLORS=['#6c63ff','#22d3a5','#f59e42','#ff5c6a','#38bdf8','#a78bfa','#34d399','#fb923c','#f472b6','#60a5fa'];
var CHART_TYPES=['Bar Chart','Line Chart','Area Chart','Scatter Plot'];
var TABLE_COLS=[
  {key:'id',label:'Order ID'},
  {key:'name',label:'Customer',fn:function(r){return r.firstName+' '+r.lastName;}},
  {key:'email',label:'Email'},{key:'phone',label:'Phone'},
  {key:'address',label:'Address',fn:function(r){return r.streetAddress+', '+r.city;}},
  {key:'orderDate',label:'Order Date',fn:function(r){return new Date(r.orderDate).toLocaleDateString();}},
  {key:'product',label:'Product'},{key:'quantity',label:'Qty'},
  {key:'unitPrice',label:'Unit Price',fn:function(r){return '$'+(r.unitPrice||0).toFixed(2);}},
  {key:'totalAmount',label:'Total',fn:function(r){return '$'+(r.totalAmount||0).toFixed(2);}},
  {key:'status',label:'Status'},{key:'createdBy',label:'Created By'}
];
var KPI_METRICS=[
  {key:'id',label:'Order Count'},{key:'totalAmount',label:'Total Revenue'},
  {key:'quantity',label:'Total Quantity'},{key:'unitPrice',label:'Avg Unit Price'},
  {key:'product',label:'Product'},{key:'status',label:'Status'},{key:'createdBy',label:'Created By'}
];
var CHART_AXES=[
  {key:'product',label:'Product'},{key:'quantity',label:'Quantity'},
  {key:'unitPrice',label:'Unit Price'},{key:'totalAmount',label:'Total Amount'},
  {key:'status',label:'Status'},{key:'createdBy',label:'Created By'}
];
var W_DEFS={
  'Bar Chart':{width:6,height:5,color:'#6c63ff',xAxis:'product',yAxis:'totalAmount'},
  'Line Chart':{width:6,height:5,color:'#22d3a5',xAxis:'product',yAxis:'totalAmount'},
  'Area Chart':{width:6,height:5,color:'#38bdf8',xAxis:'product',yAxis:'totalAmount'},
  'Scatter Plot':{width:6,height:5,color:'#f59e42',xAxis:'product',yAxis:'totalAmount'},
  'Pie Chart':{width:4,height:5,chartData:'status'},
  'Table':{width:6,height:5,columns:['id','name','product','totalAmount','status'],fontSize:13,headerBg:'#54bd95',pagination:10},
  'KPI Value':{width:3,height:3,metric:'id',aggregation:'Count',dataFormat:'Number',decimalPrecision:0}
};
var GROUPS=[
  {label:'Charts',items:['Bar Chart','Line Chart','Pie Chart','Area Chart','Scatter Plot']},
  {label:'Tables',items:['Table']},
  {label:'KPIs',items:['KPI Value']}
];
var DATE_OPTS=[{v:'all',l:'All time'},{v:'today',l:'Today'},{v:'7',l:'Last 7 Days'},{v:'30',l:'Last 30 Days'},{v:'90',l:'Last 90 Days'}];
var ORDER_REQ=['firstName','lastName','email','phone','streetAddress','city','state','postalCode','country','product','quantity','status','createdBy'];
var EMPTY_ORDER={firstName:'',lastName:'',email:'',phone:'',streetAddress:'',city:'',state:'',postalCode:'',country:'',product:'',quantity:1,unitPrice:0,totalAmount:0,status:'Pending',createdBy:''};
// In-memory demo users (persists per session)
var DEMO_USERS=[{email:'admin@halleyx.com',password:'Admin@123',firstName:'Admin',lastName:'User',role:'Admin'}];