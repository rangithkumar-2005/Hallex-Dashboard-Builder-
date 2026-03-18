// src/pages/LoginPage.js - Login with email/password + social buttons
function LoginPage(props){
  var h=React.createElement;
  var ef=React.useState('');var email=ef[0],setEmail=ef[1];
  var pf=React.useState('');var pw=pf[0],setPw=pf[1];
  var sp=React.useState(false);var showPw=sp[0],setShowPw=sp[1];
  var er=React.useState('');var err=er[0],setErr=er[1];
  var ld=React.useState(false);var loading=ld[0],setLoading=ld[1];
  var fe=React.useState({});var ferrs=fe[0],setFerrs=fe[1];

  function validate(){var e={};if(!email.trim())e.email='Email is required';else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))e.email='Enter a valid email';if(!pw)e.pw='Password is required';setFerrs(e);return Object.keys(e).length===0;}
  function clr(k){setFerrs(function(f){var n=Object.assign({},f);delete n[k];return n;});}
  function handleLogin(ev){
    ev.preventDefault();if(!validate())return;setLoading(true);setErr('');
    setTimeout(function(){
      var user=DEMO_USERS.filter(function(u){return u.email===email&&u.password===pw;})[0];
      if(user)props.onLogin(user);else setErr('Invalid email or password. Try admin@halleyx.com / Admin@123');
      setLoading(false);
    },800);
  }

  return h('div',{className:'auth-wrap'},
    h('div',{className:'auth-box'},
      h('div',{className:'auth-logo'},'halley',h('span',null,'x')),
      h('p',{className:'auth-sub'},'Custom Dashboard Builder Platform'),
      h('div',{className:'auth-title'},'Welcome back'),
      err&&h('div',{className:'auth-err',style:{marginBottom:12}},err),
      h('form',{className:'auth-form',onSubmit:handleLogin},
        h('div',{className:'fg'},h('label',{className:'fl'},'Email Address'),h('input',{className:'fi'+(ferrs.email?' er':''),type:'email',placeholder:'you@example.com',value:email,onChange:function(e){setEmail(e.target.value);clr('email');}}),ferrs.email&&h('span',{className:'ferr'},ferrs.email)),
        h('div',{className:'fg'},h('label',{className:'fl'},'Password'),
          h('div',{className:'auth-pw-wrap'},h('input',{className:'fi'+(ferrs.pw?' er':''),type:showPw?'text':'password',placeholder:'Enter your password',value:pw,onChange:function(e){setPw(e.target.value);clr('pw');}}),h('button',{type:'button',className:'auth-pw-btn',onClick:function(){setShowPw(!showPw);}},h(Ic,{d:showPw?IC.eyeOff:IC.eye,s:15}))),
          ferrs.pw&&h('span',{className:'ferr'},ferrs.pw)),
        h('div',{style:{textAlign:'right'}},h('span',{style:{fontSize:12,color:'var(--accent2)',cursor:'pointer'},onClick:props.onForgot},'Forgot password?')),
        h('button',{type:'submit',className:'btn btn-p',style:{width:'100%',justifyContent:'center',padding:'10px',fontSize:14},disabled:loading},loading?'Signing in...':'Sign In')),
      h('div',{className:'auth-divider',style:{margin:'16px 0'}},'or'),
      h('div',{style:{display:'flex',gap:10,marginBottom:4}},
        h('button',{className:'social-btn',onClick:function(){setErr('Social login not available in demo.');}},
          h('svg',{width:15,height:15,viewBox:'0 0 24 24'},h('path',{d:'M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z',fill:'#4285F4'}),h('path',{d:'M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z',fill:'#34A853'}),h('path',{d:'M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z',fill:'#FBBC05'}),h('path',{d:'M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z',fill:'#EA4335'})),
          'Google'),
        h('button',{className:'social-btn',onClick:function(){setErr('Social login not available in demo.');}},h('svg',{width:15,height:15,viewBox:'0 0 24 24',fill:'#0077B5'},h('path',{d:'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'})),'LinkedIn')),
      h('p',{className:'auth-switch'},"Don't have an account? ",h('a',{onClick:function(){props.onSwitch('signup');}},'Create one'))));
}