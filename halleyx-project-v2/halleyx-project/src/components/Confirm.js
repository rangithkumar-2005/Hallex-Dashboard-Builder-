// src/components/Confirm.js - Reusable confirm/alert dialog
function Confirm(props){
  var h=React.createElement;
  return h('div',{className:'ov',onClick:props.onCancel},
    h('div',{className:'mdl',style:{maxWidth:360},onClick:function(e){e.stopPropagation();}},
      h('div',{style:{display:'flex',gap:13,alignItems:'flex-start',marginBottom:16}},
        h('div',{style:{background:'rgba(255,92,106,.1)',borderRadius:10,padding:9,flexShrink:0,color:'var(--red)'}},h(Ic,{d:IC.warn,s:18})),
        h('div',null,
          h('h3',{style:{marginBottom:5,fontFamily:'var(--ff)'}},props.title),
          h('p',{style:{color:'var(--text2)',fontSize:13}},props.msg))),
      h('div',{style:{display:'flex',justifyContent:'flex-end',gap:8}},
        h('button',{className:'btn btn-g btn-s',onClick:props.onCancel},'Cancel'),
        h('button',{className:'btn btn-d btn-s',onClick:props.onOk},props.label||'Delete'))));
}