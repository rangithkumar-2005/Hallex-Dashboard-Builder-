// src/components/SearchBar.js - Global search bar for orders (NEW FEATURE)
function SearchBar(props){
  var h=React.createElement;
  var val=props.value||'';
  return h('div',{className:'search-wrap'},
    h('span',{className:'search-icon'},h(Ic,{d:'M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0',s:14})),
    h('input',{className:'search-input',placeholder:props.placeholder||'Search orders...',value:val,onChange:function(e){props.onChange(e.target.value);}}),
    val&&h('button',{className:'search-clear',onClick:function(){props.onChange('');}},h(Ic,{d:IC.x,s:12})));
}