// src/components/MultiSelect.js - Multi-select dropdown
function MultiSel(props){
  var h=React.createElement;
  var st=React.useState(false);var open=st[0],setOpen=st[1];
  var ref=React.useRef(null);
  var opts=props.options||[],val=props.value||[];
  React.useEffect(function(){
    function handler(e){if(ref.current&&!ref.current.contains(e.target))setOpen(false);}
    document.addEventListener('mousedown',handler);
    return function(){document.removeEventListener('mousedown',handler);};
  },[]);
  var sel=opts.filter(function(o){return val.indexOf(o.key)>=0;});
  function toggle(key){
    if(val.indexOf(key)>=0)props.onChange(val.filter(function(v){return v!==key;}));
    else props.onChange(val.concat([key]));
  }
  return h('div',{ref:ref,style:{position:'relative'}},
    h('div',{className:'fi',style:{cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'space-between',minHeight:38},onClick:function(){setOpen(!open);}},
      h('span',{style:{color:sel.length?'var(--text)':'var(--text3)'}},sel.length?sel.length+' selected':props.placeholder||'Select...'),
      h(Ic,{d:IC.chevD,s:12})),
    sel.length>0&&h('div',{style:{display:'flex',flexWrap:'wrap',gap:5,marginTop:5}},
      sel.map(function(o){return h('span',{key:o.key,className:'tag'},o.label,' ',h('span',{style:{cursor:'pointer',opacity:.7,marginLeft:2},onClick:function(){toggle(o.key);}},'x'));})),
    open&&h('div',{style:{position:'absolute',top:'100%',left:0,right:0,zIndex:300,background:'var(--bg2)',border:'1px solid var(--border)',borderRadius:'var(--rs)',marginTop:3,maxHeight:190,overflowY:'auto',boxShadow:'0 4px 24px rgba(0,0,0,.4)'}},
      opts.map(function(o){
        var isSel=val.indexOf(o.key)>=0;
        return h('div',{key:o.key,style:{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'8px 11px',cursor:'pointer',background:isSel?'rgba(108,99,255,.1)':'transparent',color:isSel?'var(--accent2)':'var(--text)',fontSize:13},
          onClick:function(){toggle(o.key);},
          onMouseEnter:function(e){if(!isSel)e.currentTarget.style.background='var(--surface)';},
          onMouseLeave:function(e){e.currentTarget.style.background=isSel?'rgba(108,99,255,.1)':'transparent';}},
          o.label,isSel&&h(Ic,{d:IC.check,s:12}));
      })));
}