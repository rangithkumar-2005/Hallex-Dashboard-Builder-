// src/utils/exportCSV.js - CSV export utility (NEW FEATURE)
function exportOrdersCSV(orders){
  if(!orders||!orders.length){alert('No orders to export.');return;}
  var headers=['Order ID','First Name','Last Name','Email','Phone','Address','City','Country','Product','Quantity','Unit Price','Total Amount','Status','Created By','Order Date'];
  var rows=orders.map(function(o){
    return [
      o.id||'',o.firstName||'',o.lastName||'',o.email||'',o.phone||'',
      o.streetAddress||'',o.city||'',o.country||'',o.product||'',
      o.quantity||0,o.unitPrice||0,o.totalAmount||0,
      o.status||'',o.createdBy||'',
      o.orderDate?new Date(o.orderDate).toLocaleDateString():''
    ].map(function(v){return '"'+String(v).replace(/"/g,'""')+'"';}).join(',');
  });
  var csv=[headers.map(function(h2){return '"'+h2+'"';}).join(',')].concat(rows).join('\n');
  var blob=new Blob([csv],{type:'text/csv;charset=utf-8;'});
  var url=URL.createObjectURL(blob);
  var a=document.createElement('a');
  a.href=url;a.download='halleyx-orders-'+new Date().toISOString().slice(0,10)+'.csv';
  document.body.appendChild(a);a.click();document.body.removeChild(a);
  URL.revokeObjectURL(url);
}