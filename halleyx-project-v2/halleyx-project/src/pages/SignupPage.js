// src/pages/SignupPage.js - Registration with password strength meter
function SignupPage(props){
  var h=React.createElement;
  var ff=React.useState('');var firstName=ff[0],setFirstName=ff[1];
  var lf=React.useState('');var lastName=lf[0],setLastName=lf[1];
  var ef=React.useState('');var email=ef[0],setEmail=ef[1];
  var pf=React.useState('');var pw=pf[0],setPw=pf[1];
  var cf=React.useState('');var confirmPw=cf[0],setConfirmPw=cf[1];
  var sp=React.useState(false);var showPw=sp[0],setShowPw=sp[1];
  var sc=React.useState(false);var showCp=sc[0],setShowCp=sc[1];
  var ag=React.useState(false);var agreed=ag[0],setAgreed=ag[1];
  var er=React.useState('');var err=er[0],setErr=er[1];
  var ok=React.useState('');var success=ok[0],setSuccess=ok[1];
  var ld=React.useState(false);var loading=ld[0],setLoading=ld[1];
  var fe=React.useState({});var ferrs=fe[0],setFerrs=fe[1];
  var strength=pwStrength(pw);

  function clr(k){setFerrs(function(f){var n=Object.assign({},f);delete n[k];return n;});}
  function validate(){
    var e={};
    if(!firstName.trim())e.fn='Required';if(!lastName.trim())e.ln='Required';
    if(!email.trim())e.email='Required';else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))e.email='Invalid email';else if(DEMO_USERS.filter(function(u){return u.email===email;}).length)e.email='Already registered';
    if(!pw)e.pw='Required';else if(pw.length<8)e.pw='Min 8 characters';
    if(!confirmPw)e.cp='Required';else if(pw!==confirmPw)e.cp='Passwords do not match';
    if(!agreed)e.ag='Accept terms to continue';
    setFerrs(e);return Object.keys(e).length===0;
  }
  function handle(ev){
    ev.preventDefault();if(!validate())return;setLoading(true);setErr('');
    setTimeout(function(){
      DEMO_USERS.push({email:email,password:pw,firstName:firstName,lastName:lastName,role:'User'});
      setSuccess('Account created! Redirecting to sign in...');setLoading(false);
      setTimeout(function(){props.onSwitch('login');},1600);
    },900);
  }

  return h('div',{className:'auth-wrap'},
    h('div',{className:'auth-box auth-box-wide'},
      h('div',{className:'auth-logo'},'halley',h('span',null,'x')),
      h('p',{className:'auth-sub'},'Create your account to get started'),
      h('div',{className:'auth-title'},'Create Account'),
      err&&h('div',{className:'auth-err',style:{marginBottom:12}},err),
      success&&h('div',{className:'auth-ok',style:{marginBottom:12}},success),
      h('form',{className:'auth-form',onSubmit:handle},
        h('div',{style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}},
          h('div',{className:'fg'},h('label',{className:'fl'},'First Name'),h('input',{className:'fi'+(ferrs.fn?' er':''),type:'text',placeholder:'Alice',value:firstName,onChange:function(e){setFirstName(e.target.value);clr('fn');}}),ferrs.fn&&h('span',{className:'ferr'},ferrs.fn)),
          h('div',{className:'fg'},h('label',{className:'fl'},'Last Name'),h('input',{className:'fi'+(ferrs.ln?' er':''),type:'text',placeholder:'Smith',value:lastName,onChange:function(e){setLastName(e.target.value);clr('ln');}}),ferrs.ln&&h('span',{className:'ferr'},ferrs.ln))),
        h('div',{className:'fg'},h('label',{className:'fl'},'Email Address'),h('input',{className:'fi'+(ferrs.email?' er':''),type:'email',placeholder:'you@example.com',value:email,onChange:function(e){setEmail(e.target.value);clr('email');}}),ferrs.email&&h('span',{className:'ferr'},ferrs.email)),
        h('div',{className:'fg'},h('label',{className:'fl'},'Password'),
          h('div',{className:'auth-pw-wrap'},h('input',{className:'fi'+(ferrs.pw?' er':''),type:showPw?'text':'password',placeholder:'Min. 8 characters',value:pw,onChange:function(e){setPw(e.target.value);clr('pw');}}),h('button',{type:'button',className:'auth-pw-btn',onClick:function(){setShowPw(!showPw);}},h(Ic,{d:showPw?IC.eyeOff:IC.eye,s:15}))),
          pw&&h('div',{style:{marginTop:4}},h('div',{className:'strength-bar-wrap'},h('div',{className:'strength-bar',style:{width:strength.width,background:strength.color}})),h('div',{className:'strength-lbl',style:{color:strength.color}},strength.label)),
          ferrs.pw&&h('span',{className:'ferr'},ferrs.pw)),
        h('div',{className:'fg'},h('label',{className:'fl'},'Confirm Password'),
          h('div',{className:'auth-pw-wrap'},h('input',{className:'fi'+(ferrs.cp?' er':''),type:showCp?'text':'password',placeholder:'Re-enter password',value:confirmPw,onChange:function(e){setConfirmPw(e.target.value);clr('cp');}}),h('button',{type:'button',className:'auth-pw-btn',onClick:function(){setShowCp(!showCp);}},h(Ic,{d:showCp?IC.eyeOff:IC.eye,s:15}))),
          ferrs.cp&&h('span',{className:'ferr'},ferrs.cp)),
        h('label',{className:'auth-check'},h('input',{type:'checkbox',checked:agreed,onChange:function(e){setAgreed(e.target.checked);clr('ag');}}),h('span',null,'I agree to the ',h('span',{style:{color:'var(--accent2)'}},'Terms of Service'),' and ',h('span',{style:{color:'var(--accent2)'}},'Privacy Policy'))),
        ferrs.ag&&h('span',{className:'ferr'},ferrs.ag),
        h('button',{type:'submit',className:'btn btn-p',style:{width:'100%',justifyContent:'center',padding:'10px',fontSize:14},disabled:loading},loading?'Creating account...':'Create Account')),
      h('p',{className:'auth-switch'},'Already have an account? ',h('a',{onClick:function(){props.onSwitch('login');}},'Sign in'))));
}