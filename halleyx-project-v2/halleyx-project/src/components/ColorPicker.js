// src/components/ColorPicker.js - Color picker with hex input + presets
function ColorPick(props){
  var h=React.createElement;
  var ref=React.useRef(null);
  var val=props.value||'#6c63ff';
  return h('div',{style:{display:'flex',flexDirection:'column',gap:7}},
    h('div',{style:{display:'flex',alignItems:'center',gap:8}},
      h('div',{style:{width:28,height:28,borderRadius:6,background:val,border:'2px solid var(--border)',cursor:'pointer',flexShrink:0},onClick:function(){if(ref.current)ref.current.click();}}),
      h('input',{ref:ref,type:'color',value:val,onChange:function(e){props.onChange(e.target.value);},style:{position:'absolute',opacity:0,pointerEvents:'none',width:0,height:0}}),
      h('input',{className:'fi',value:val,onChange:function(e){if(/^#[0-9A-Fa-f]{0,6}$/.test(e.target.value))props.onChange(e.target.value);},style:{flex:1,fontFamily:'monospace',fontSize:13}})),
    h('div',{style:{display:'flex',gap:5,flexWrap:'wrap'}},
      COLORS.map(function(c){return h('div',{key:c,onClick:function(){props.onChange(c);},style:{width:20,height:20,borderRadius:5,background:c,cursor:'pointer',border:val===c?'2px solid #fff':'2px solid transparent',boxShadow:val===c?'0 0 0 2px '+c:'none'}});})));
}