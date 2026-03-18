// src/pages/ForgotPasswordPage.js - Password reset request flow
function ForgotPasswordPage(props){
  var h=React.createElement;
  var ef=React.useState('');var email=ef[0],setEmail=ef[1];
  var ok=React.useState(false);var sent=ok[0],setSent=ok[1];
  var ld=React.useState(false);var loading=ld[0],setLoading=ld[1];
  var er=React.useState('');var err=er[0],setErr=er[1];

  function handle(ev){
    ev.preventDefault();
    if(!email.trim()||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setErr('Enter a valid email address');return;}
    setLoading(true);setErr('');
    setTimeout(function(){setSent(true);setLoading(false);},900);
  }

  return h('div',{className:'auth-wrap'},
    h('div',{className:'auth-box',style:{maxWidth:400}},
      h('div',{className:'auth-logo'},'halley',h('span',null,'x')),
      h('div',{className:'auth-title'},'Reset Password'),
      h('p',{style:{color:'var(--text3)',fontSize:13,marginBottom:22}},"Enter your email and we'll send a reset link."),
      sent?
        h('div',{style:{textAlign:'center',padding:'16px 0'}},
          h('div',{className:'forgot-icon'},h(Ic,{d:IC.check,s:20})),
          h('p',{style:{color:'var(--text2)',fontSize:13,marginBottom:18}},'Reset link sent if the account exists.'),
          h('button',{className:'btn btn-p',style:{width:'100%',justifyContent:'center'},onClick:function(){props.onSwitch('login');}},'Back to Sign In'))
      :
        h('form',{onSubmit:handle,style:{display:'flex',flexDirection:'column',gap:14}},
          err&&h('div',{className:'auth-err'},err),
          h('div',{className:'fg'},h('label',{className:'fl'},'Email Address'),h('input',{className:'fi',type:'email',placeholder:'you@example.com',value:email,onChange:function(e){setEmail(e.target.value);setErr('');}})),
          h('button',{type:'submit',className:'btn btn-p',style:{width:'100%',justifyContent:'center',padding:'10px'},disabled:loading},loading?'Sending...':'Send Reset Link'),
          h('button',{type:'button',className:'btn btn-g',style:{width:'100%',justifyContent:'center'},onClick:function(){props.onSwitch('login');}},'Back to Sign In'))));
}