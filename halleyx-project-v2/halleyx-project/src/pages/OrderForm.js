// src/pages/OrderForm.js - Create / Edit order modal
function OrderForm(props){
  var h=React.createElement,order=props.order;
  var fs=React.useState(order?Object.assign({},order):Object.assign({},EMPTY_ORDER));var form=fs[0],setForm=fs[1];
  var es=React.useState({});var errs=es[0],setErrs=es[1];

  React.useEffect(function(){
    var p=PRODUCTS.filter(function(x){return x.label===form.product;})[0];
    var price=p?p.price:(form.unitPrice||0);
    var qty=Math.max(1,parseInt(form.quantity)||1);
    setForm(function(f){return Object.assign({},f,{unitPrice:price,totalAmount:+(price*qty).toFixed(2)});});
  },[form.product,form.quantity]);

  function set(k,v){setForm(function(f){return Object.assign({},f,{[k]:v});});if(errs[k])setErrs(function(e){var n=Object.assign({},e);delete n[k];return n;});}
  function validate(){
    var e={};
    ORDER_REQ.forEach(function(k){if(!form[k]&&form[k]!==0)e[k]='Please fill the field';});
    if(parseInt(form.quantity)<1)e.quantity='Cannot be reduced below 1';
    setErrs(e);return Object.keys(e).length===0;
  }
  function F(k,label,type,ro){
    return h('div',{key:k,className:'fg'},
      h('label',{className:'fl'},label,' ',ORDER_REQ.indexOf(k)>=0&&h('span',{style:{color:'var(--red)'}},'*')),
      h('input',{className:'fi'+(errs[k]?' er':''),type:type||'text',value:form[k]||'',readOnly:ro||false,onChange:function(e){set(k,type==='number'?+e.target.value:e.target.value);}}),
      errs[k]&&h('span',{className:'ferr'},errs[k]));
  }

  return h('div',{className:'ov',onClick:props.onClose},
    h('div',{className:'mdl',onClick:function(e){e.stopPropagation();}},
      h('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:18}},h('h2',{style:{fontFamily:'var(--ff)'}},order?'Edit Order':'Create Order'),h('button',{className:'btn btn-g btn-i',onClick:props.onClose},h(Ic,{d:IC.x,s:14}))),
      h('div',{className:'stitle'},'Customer Information'),
      h('div',{className:'g2',style:{marginBottom:12}},F('firstName','First Name'),F('lastName','Last Name'),F('email','Email ID','email'),F('phone','Phone Number'),F('streetAddress','Street Address'),F('city','City'),F('state','State / Province'),F('postalCode','Postal Code')),
      h('div',{className:'fg',style:{marginBottom:14}},
        h('label',{className:'fl'},'Country *'),
        h('select',{className:'fsel'+(errs.country?' er':''),value:form.country,onChange:function(e){set('country',e.target.value);}},h('option',{value:''},'Select country'),COUNTRIES.map(function(c){return h('option',{key:c,value:c},c);})),
        errs.country&&h('span',{className:'ferr'},errs.country)),
      h('div',{className:'stitle',style:{marginTop:8}},'Order Information'),
      h('div',{className:'fg',style:{marginBottom:12}},
        h('label',{className:'fl'},'Choose Product *'),
        h('select',{className:'fsel'+(errs.product?' er':''),value:form.product,onChange:function(e){set('product',e.target.value);}},h('option',{value:''},'Select product'),PRODUCTS.map(function(p){return h('option',{key:p.label,value:p.label},p.label);})),
        errs.product&&h('span',{className:'ferr'},errs.product)),
      h('div',{className:'g3',style:{marginBottom:12}},
        h('div',{className:'fg'},h('label',{className:'fl'},'Quantity *'),h('input',{className:'fi'+(errs.quantity?' er':''),type:'number',min:1,value:form.quantity,onChange:function(e){set('quantity',Math.max(1,parseInt(e.target.value)||1));}}),errs.quantity&&h('span',{className:'ferr'},errs.quantity)),
        h('div',{className:'fg'},h('label',{className:'fl'},'Unit Price *'),h('div',{className:'cwrap'},h('span',{className:'csym'},'$'),h('input',{className:'fi',style:{paddingLeft:24},type:'number',value:form.unitPrice,readOnly:true}))),
        h('div',{className:'fg'},h('label',{className:'fl'},'Total Amount'),h('div',{className:'cwrap'},h('span',{className:'csym'},'$'),h('input',{className:'fi',style:{paddingLeft:24},type:'number',value:form.totalAmount,readOnly:true})))),
      h('div',{className:'g2',style:{marginBottom:18}},
        h('div',{className:'fg'},h('label',{className:'fl'},'Status *'),h('select',{className:'fsel'+(errs.status?' er':''),value:form.status,onChange:function(e){set('status',e.target.value);}},STATUSES.map(function(s){return h('option',{key:s,value:s},s);})),errs.status&&h('span',{className:'ferr'},errs.status)),
        h('div',{className:'fg'},h('label',{className:'fl'},'Created By *'),h('select',{className:'fsel'+(errs.createdBy?' er':''),value:form.createdBy,onChange:function(e){set('createdBy',e.target.value);}},h('option',{value:''},'Select person'),CREATORS.map(function(p){return h('option',{key:p,value:p},p);})),errs.createdBy&&h('span',{className:'ferr'},errs.createdBy))),
      h('div',{style:{display:'flex',justifyContent:'flex-end',gap:9,borderTop:'1px solid var(--border)',paddingTop:16}},
        h('button',{className:'btn btn-g btn-s',onClick:props.onClose},'Cancel'),
        h('button',{className:'btn btn-p btn-s',onClick:function(){if(validate())props.onSave(form);}},order?'Save Changes':'Submit'))));
}