// src/components/UserMenu.js - User avatar + dropdown in navbar
function UserMenu(props){
  var h=React.createElement,user=props.user;
  var op=React.useState(false);var open=op[0],setOpen=op[1];
  var ref=React.useRef(null);
  React.useEffect(function(){
    function handler(e){if(ref.current&&!ref.current.contains(e.target))setOpen(false);}
    document.addEventListener('mousedown',handler);
    return function(){document.removeEventListener('mousedown',handler);};
  },[]);
  var initials=((user.firstName||'U')[0]+(user.lastName||'S')[0]).toUpperCase();
  return h('div',{ref:ref,style:{position:'relative',marginLeft:'auto'}},
    h('div',{onClick:function(){setOpen(!open);},style:{display:'flex',alignItems:'center',gap:8,cursor:'pointer',padding:'4px 8px',borderRadius:'var(--rs)',transition:'.15s'},onMouseEnter:function(e){e.currentTarget.style.background='var(--surface)';},onMouseLeave:function(e){e.currentTarget.style.background='transparent';}},
      h('div',{className:'avatar-ring',style:{width:32,height:32,fontSize:'.75rem'}},initials),
      h('div',{style:{display:'flex',flexDirection:'column',lineHeight:1.2}},h('span',{style:{fontSize:12,fontWeight:600,color:'var(--text)'}},user.firstName+' '+user.lastName),h('span',{style:{fontSize:10,color:'var(--text3)'}},user.role||'User')),
      h(Ic,{d:IC.chevD,s:11})),
    open&&h('div',{style:{position:'absolute',right:0,top:'calc(100% + 6px)',background:'var(--bg2)',border:'1px solid var(--border)',borderRadius:'var(--rs)',padding:6,minWidth:190,boxShadow:'0 8px 32px rgba(0,0,0,.4)',zIndex:200}},
      h('div',{style:{padding:'9px 11px',borderBottom:'1px solid var(--border)',marginBottom:4}},h('div',{style:{fontSize:13,fontWeight:600,color:'var(--text)'}},user.firstName+' '+user.lastName),h('div',{style:{fontSize:11,color:'var(--text3)',marginTop:1}},user.email)),
      h('div',{style:{height:1,background:'var(--border)',margin:'2px 0'}}),
      h('div',{style:{padding:'7px 10px',cursor:'pointer',borderRadius:6,fontSize:13,color:'var(--text2)',display:'flex',gap:8,alignItems:'center'},onClick:function(){setOpen(false);if(props.onProfile)props.onProfile();},onMouseEnter:function(e){e.currentTarget.style.background='var(--surface)';},onMouseLeave:function(e){e.currentTarget.style.background='transparent';}},h(Ic,{d:IC.gear,s:13}),' Profile & Settings'),
      h('div',{style:{height:1,background:'var(--border)',margin:'2px 0'}}),
      h('div',{style:{padding:'7px 10px',cursor:'pointer',borderRadius:6,fontSize:13,color:'var(--red)',display:'flex',gap:8,alignItems:'center'},onClick:function(){setOpen(false);props.onLogout();},onMouseEnter:function(e){e.currentTarget.style.background='rgba(255,92,106,.08)';},onMouseLeave:function(e){e.currentTarget.style.background='transparent';}},h(Ic,{d:IC.logout,s:13}),' Sign Out')));
}