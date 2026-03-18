// src/pages/ProfilePage.js - User profile & settings page (NEW FEATURE)
function ProfilePage(props){
  var h=React.createElement;
  var user=props.user||{firstName:'Admin',lastName:'User',email:'admin@halleyx.com',role:'Admin'};
  var ns=React.useState({firstName:user.firstName,lastName:user.lastName,email:user.email,phone:'',timezone:'UTC',language:'English'});
  var formData=ns[0],setFormData=ns[1];
  var ss=React.useState(false);var saved=ss[0],setSaved=ss[1];
  var ps=React.useState({emailNotif:true,orderAlerts:true,weeklyReport:false,darkMode:document.body.classList.contains('light')?false:true});
  var prefs=ps[0],setPrefs=ps[1];

  function setField(k,v){setFormData(function(f){return Object.assign({},f,{[k]:v});});}
  function setPref(k,v){setPrefs(function(p){return Object.assign({},p,{[k]:v});});}

  function saveProfile(e){
    e.preventDefault();setSaved(true);
    setTimeout(function(){setSaved(false);},2200);
  }

  var initials=((user.firstName||'U')[0]+(user.lastName||'S')[0]).toUpperCase();
  var app=useApp(),s=app.s;
  var orderCount=s.orders.length;
  var totalRev=s.orders.reduce(function(a,o){return a+(o.totalAmount||0);},0);

  function Toggle(label,sub,key){
    return h('div',{className:'pref-row'},
      h('div',null,h('div',{className:'pref-label'},label),h('div',{className:'pref-sub'},sub)),
      h('label',{className:'toggle-sw'},
        h('input',{type:'checkbox',checked:!!prefs[key],onChange:function(e){
          setPref(key,e.target.checked);
          if(key==='darkMode'){document.body.classList.toggle('light',!e.target.checked);}
        }}),
        h('div',{className:'toggle-track'}),
        h('div',{className:'toggle-thumb'})));
  }

  return h('div',{style:{padding:'24px 0',overflowY:'auto',height:'100%'}},
    h('div',{className:'profile-wrap'},
      // Header
      h('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:24}},
        h('div',null,h('h1',{style:{marginBottom:4}},'Profile & Settings'),h('p',{style:{color:'var(--text2)',fontSize:13}},'Manage your account and preferences')),
        h('button',{className:'btn btn-g',onClick:props.onClose},h(Ic,{d:IC.back,s:13}),' Back')),

      // Profile card
      h('div',{className:'profile-section'},
        h('div',{style:{display:'flex',alignItems:'center',gap:18,marginBottom:20}},
          h('div',{className:'profile-avatar-big'},initials),
          h('div',null,
            h('div',{style:{fontSize:'1.1rem',fontWeight:700,fontFamily:'var(--ff)',marginBottom:3}},user.firstName+' '+user.lastName),
            h('div',{style:{fontSize:13,color:'var(--text3)',marginBottom:6}},user.email),
            h('span',{className:'bdg bi'},user.role||'User'))),
        h('div',{style:{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:12,borderTop:'1px solid var(--border)',paddingTop:16}},
          h('div',{style:{textAlign:'center'}},h('div',{style:{fontSize:'1.4rem',fontWeight:800,fontFamily:'var(--ff)',color:'var(--accent2)'}},orderCount),h('div',{style:{fontSize:11,color:'var(--text3)'}},'Orders')),
          h('div',{style:{textAlign:'center'}},h('div',{style:{fontSize:'1.4rem',fontWeight:800,fontFamily:'var(--ff)',color:'var(--green)'}},'$'+totalRev.toFixed(0)),h('div',{style:{fontSize:11,color:'var(--text3)'}},'Revenue')),
          h('div',{style:{textAlign:'center'}},h('div',{style:{fontSize:'1.4rem',fontWeight:800,fontFamily:'var(--ff)',color:'var(--orange)'}},s.widgets.length),h('div',{style:{fontSize:11,color:'var(--text3)'}},'Widgets')))),

      // Edit profile form
      h('div',{className:'profile-section'},
        h('div',{className:'profile-section-title'},'Personal Information'),
        saved&&h('div',{style:{background:'rgba(34,211,165,.1)',border:'1px solid rgba(34,211,165,.3)',borderRadius:'var(--rs)',padding:'8px 12px',fontSize:12,color:'var(--green)',marginBottom:14}},'Profile saved successfully!'),
        h('form',{onSubmit:saveProfile},
          h('div',{className:'g2',style:{marginBottom:12}},
            h('div',{className:'fg'},h('label',{className:'fl'},'First Name'),h('input',{className:'fi',value:formData.firstName,onChange:function(e){setField('firstName',e.target.value);}})),
            h('div',{className:'fg'},h('label',{className:'fl'},'Last Name'),h('input',{className:'fi',value:formData.lastName,onChange:function(e){setField('lastName',e.target.value);}}))),
          h('div',{className:'fg',style:{marginBottom:12}},h('label',{className:'fl'},'Email Address'),h('input',{className:'fi',type:'email',value:formData.email,onChange:function(e){setField('email',e.target.value);}})),
          h('div',{className:'g2',style:{marginBottom:16}},
            h('div',{className:'fg'},h('label',{className:'fl'},'Phone'),h('input',{className:'fi',placeholder:'+1-555-0000',value:formData.phone,onChange:function(e){setField('phone',e.target.value);}})),
            h('div',{className:'fg'},h('label',{className:'fl'},'Timezone'),
              h('select',{className:'fsel',value:formData.timezone,onChange:function(e){setField('timezone',e.target.value);}},
                ['UTC','UTC-5 (EST)','UTC-8 (PST)','UTC+1 (CET)','UTC+5:30 (IST)','UTC+8 (SGT)'].map(function(tz){return h('option',{key:tz,value:tz},tz);})))),
          h('button',{type:'submit',className:'btn btn-p',style:{width:'100%',justifyContent:'center'}},'Save Profile'))),

      // Preferences
      h('div',{className:'profile-section'},
        h('div',{className:'profile-section-title'},'Preferences'),
        Toggle('Email Notifications','Receive order confirmation emails','emailNotif'),
        Toggle('Order Alerts','Get notified on status changes','orderAlerts'),
        Toggle('Weekly Report','Receive weekly analytics summary','weeklyReport'),
        Toggle('Dark Mode','Toggle between dark and light theme','darkMode')),

      // Security
      h('div',{className:'profile-section'},
        h('div',{className:'profile-section-title'},'Security'),
        h('div',{className:'pref-row'},
          h('div',null,h('div',{className:'pref-label'},'Password'),h('div',{className:'pref-sub'},'Last changed: Never')),
          h('button',{className:'btn btn-g btn-s',onClick:function(){alert('Password change would be handled by your auth backend.');}},'Change Password')),
        h('div',{className:'pref-row'},
          h('div',null,h('div',{className:'pref-label'},'Two-Factor Authentication'),h('div',{className:'pref-sub'},'Add an extra layer of security')),
          h('button',{className:'btn btn-g btn-s',onClick:function(){alert('2FA setup would be handled by your auth backend.');}},'Enable 2FA')),
        h('div',{style:{paddingTop:14}},
          h('button',{className:'btn btn-d',style:{width:'100%',justifyContent:'center'},onClick:props.onLogout},h(Ic,{d:IC.logout,s:13}),' Sign Out of All Devices')))));
}