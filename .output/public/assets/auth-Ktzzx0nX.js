import{r as e,t}from"./jsx-runtime-DGeXAQPT.js";import{r as n}from"./useRouter-Cfzt9-WT.js";import{t as r}from"./link-D2s1B4HX.js";import{O as i,a,i as o,w as s}from"./index-DcOA3SqU.js";import{i as c,t as l}from"./button-CKuSMkZC.js";import{u}from"./dist-C8-w41uY.js";import{t as d}from"./circle-Ck-ihvkJ.js";import{t as f}from"./eye-CY9p33Uj.js";import{t as p}from"./graduation-cap-8enZ-0Df.js";import{t as m}from"./loader-circle-DzgIamw7.js";import{t as h}from"./input-FA2jeUED.js";import{t as g}from"./label-BHqPYxIy.js";import{i as _,n as v,r as y,t as b}from"./tabs-G23D2Grk.js";var x=c(`eye-off`,[[`path`,{d:`M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49`,key:`ct8e1f`}],[`path`,{d:`M14.084 14.158a3 3 0 0 1-4.242-4.242`,key:`151rxh`}],[`path`,{d:`M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143`,key:`13bj9a`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}]]),S=e(n()),C=t(),w=`
.idt{
  --ink:#0f172a; --muted:#64748b; --line:#dbe3f0; --field:#f6f8fc; --blue:#2f6bff; --indigo:#4f46e5; --ok:#15803d;
  color:#fff;
  background:
    radial-gradient(800px 500px at 85% 0,rgba(59,91,219,.35),transparent 60%),
    linear-gradient(165deg,#0b1437,#14286b 60%,#1d3d9c);
}

/* left side */
.idt .idt-logo-box{background:#fff;color:var(--blue);box-shadow:0 8px 20px rgba(0,0,0,.25)}
.idt .idt-lead{color:#c3d0f5}
.idt .idt-hl{color:#8fb0ff}

/* lanyard + clip */
.idt .idt-strap{
  position:absolute;top:0;left:50%;width:54px;margin-left:-27px;height:90px;
  background:repeating-linear-gradient(135deg,#ffcf3a 0 10px,#f5b800 10px 20px);
  box-shadow:inset 0 0 0 2px rgba(0,0,0,.12);
}
.idt .idt-clip{
  position:absolute;top:84px;left:50%;width:30px;height:34px;margin-left:-15px;border-radius:6px;z-index:2;
  background:linear-gradient(#e5e7eb,#9ca3af);box-shadow:0 3px 6px rgba(0,0,0,.35);
}

/* the ID card */
.idt .idt-card{
  position:relative;margin-top:108px;width:100%;max-width:448px;background:#fff;color:var(--ink);
  border-radius:22px;overflow:hidden;box-shadow:0 40px 80px rgba(0,0,20,.5);
  transform-origin:50% -60px;animation:idt-swing 1.8s ease-out;
}
@keyframes idt-swing{
  0%{transform:rotate(7deg)} 25%{transform:rotate(-5deg)} 50%{transform:rotate(3deg)} 75%{transform:rotate(-1.5deg)} 100%{transform:rotate(0)}
}
.idt .idt-slot{width:64px;height:10px;border-radius:6px;background:#0f1b4d;margin:12px auto 0;box-shadow:inset 0 2px 3px rgba(0,0,0,.5)}
.idt .idt-head{
  display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding:12px 22px;color:#fff;
  font-weight:800;letter-spacing:.14em;font-size:12px;background:linear-gradient(135deg,var(--blue),var(--indigo));
}
.idt .idt-holo{
  height:6px;background:linear-gradient(90deg,#ff8fb1,#ffd93d,#7ce3b4,#6fb4ff,#c39bff,#ff8fb1);
  background-size:200% 100%;animation:idt-holo 5s linear infinite;
}
@keyframes idt-holo{to{background-position:200% 0}}
.idt .idt-body{padding:22px 22px 12px}
.idt .idt-bar{
  height:44px;margin:6px 22px 20px;border-radius:3px;opacity:.85;
  background:repeating-linear-gradient(90deg,#0f172a 0 2px,transparent 2px 5px,#0f172a 5px 6px,transparent 6px 10px,#0f172a 10px 13px,transparent 13px 15px);
}
.idt .idt-muted{color:var(--muted)}

/* tabs */
.idt .idt-card [role=tablist]{background:#eaf0fb!important;border-radius:12px;padding:4px;height:auto}
.idt .idt-card [role=tab]{font-weight:700;color:var(--muted)!important;border-radius:9px;padding-top:9px;padding-bottom:9px;box-shadow:none!important}
.idt .idt-card [role=tab][data-state=active]{background:#fff!important;color:var(--ink)!important;box-shadow:0 4px 12px rgba(15,23,42,.12)!important}

/* labels + inputs */
.idt .idt-card label{display:block;font-weight:700;font-size:13px;color:var(--ink);margin-bottom:6px}
.idt .idt-card input{
  height:48px;border-radius:12px!important;border:1.5px solid var(--line)!important;background:var(--field)!important;
  color:var(--ink);font-size:16px;box-shadow:none!important;
}
.idt .idt-card input::placeholder{color:#a3afc0}
.idt .idt-card input:focus-visible{
  outline:none!important;border-color:var(--blue)!important;background:#fff!important;
  box-shadow:0 0 0 4px rgba(47,107,255,.18)!important;
}

/* password requirements */
.idt .idt-req{color:var(--muted)}
.idt .idt-req.met{color:var(--ok);font-weight:700}

/* button */
.idt .idt-btn{
  height:50px;font-weight:800;font-size:16px;border-radius:12px!important;color:#fff!important;
  background:linear-gradient(135deg,var(--blue),var(--indigo))!important;
  box-shadow:0 10px 22px rgba(47,107,255,.35);transition:transform .15s,box-shadow .15s;
}
.idt .idt-btn:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 14px 28px rgba(47,107,255,.45)}
.idt .idt-btn:active:not(:disabled){transform:translateY(0) scale(.99)}
.idt .idt-btn:disabled{opacity:.7}

.idt .idt-back{color:#c3d0f5;font-weight:600}
.idt .idt-back:hover{color:#fff}

@media (max-width:767px){
  .idt .idt-strap{height:70px}
  .idt .idt-clip{top:64px}
  .idt .idt-card{margin-top:88px}
  .idt .idt-body{padding:20px 16px 8px}
}
@media (prefers-reduced-motion:reduce){
  .idt .idt-card,.idt .idt-holo{animation:none}
}
`;function T(){let e=i(),{mode:t}=o.useSearch(),[n,c]=(0,S.useState)(t??`signin`),[T,E]=(0,S.useState)(``),[D,O]=(0,S.useState)(``),[k,A]=(0,S.useState)(``),[j,M]=(0,S.useState)(!1),[N,P]=(0,S.useState)(``),[F,I]=(0,S.useState)(!1),L=[{label:`At least 8 characters`,met:D.length>=8},{label:`One uppercase letter`,met:/[A-Z]/.test(D)},{label:`One lowercase letter`,met:/[a-z]/.test(D)},{label:`One number`,met:/[0-9]/.test(D)},{label:`One special character`,met:/[^A-Za-z0-9]/.test(D)}],R=L.every(e=>e.met);(0,S.useEffect)(()=>{s.auth.getUser().then(({data:t})=>{t.user&&e({to:`/dashboard`,replace:!0})})},[e]);async function z(t){if(t.preventDefault(),n===`signup`&&!R){a.error(`Please meet all password requirements.`);return}if(n===`signup`&&D!==k){a.error(`Passwords do not match.`);return}I(!0);try{if(n===`signup`){let{error:t}=await s.auth.signUp({email:T,password:D,options:{emailRedirectTo:`${window.location.origin}/onboarding`,data:{full_name:N}}});if(t)throw t;let{data:n}=await s.auth.getSession();n.session?e({to:`/onboarding`}):a.success(`Account created. Check your email if confirmation is required.`)}else{let{error:t}=await s.auth.signInWithPassword({email:T,password:D});if(t)throw t;a.success(`Welcome back.`),e({to:`/dashboard`})}}catch(e){a.error(e.message)}finally{I(!1)}}return(0,C.jsxs)(`div`,{className:`idt min-h-screen grid md:grid-cols-2`,children:[(0,C.jsx)(`style`,{children:w}),(0,C.jsxs)(`div`,{className:`hidden md:flex flex-col justify-between p-10 lg:px-14`,children:[(0,C.jsxs)(r,{to:`/`,className:`flex items-center gap-2 font-display text-lg font-semibold`,children:[(0,C.jsx)(`span`,{className:`idt-logo-box inline-flex h-8 w-8 items-center justify-center rounded-lg`,children:(0,C.jsx)(p,{className:`h-4 w-4`})}),`CampOne`]}),(0,C.jsxs)(`div`,{children:[(0,C.jsxs)(`h2`,{className:`font-display text-4xl lg:text-5xl font-extrabold leading-[1.05] tracking-tight max-w-md`,children:[`One quiet place for your `,(0,C.jsx)(`span`,{className:`idt-hl`,children:`entire semester.`})]}),(0,C.jsx)(`p`,{className:`idt-lead mt-4 max-w-md text-lg`,children:`Notes, PYQs, routines & CGPA — scoped to your campus.`})]}),(0,C.jsxs)(`div`,{className:`text-sm text-white/70`,children:[`© `,new Date().getFullYear(),` CampOne`]})]}),(0,C.jsxs)(`div`,{className:`relative flex flex-col items-center px-4 pb-10 md:px-6`,children:[(0,C.jsx)(`div`,{className:`idt-strap`,"aria-hidden":`true`}),(0,C.jsx)(`div`,{className:`idt-clip`,"aria-hidden":`true`}),(0,C.jsxs)(`div`,{className:`idt-card`,children:[(0,C.jsx)(`div`,{className:`idt-slot`,"aria-hidden":`true`}),(0,C.jsxs)(`div`,{className:`idt-head`,children:[(0,C.jsx)(`span`,{children:`CAMPONE`}),(0,C.jsx)(`span`,{children:`STUDENT ID`})]}),(0,C.jsx)(`div`,{className:`idt-holo`,"aria-hidden":`true`}),(0,C.jsxs)(`div`,{className:`idt-body`,children:[(0,C.jsx)(`h1`,{className:`font-display text-2xl font-semibold`,children:`Welcome to CampOne`}),(0,C.jsx)(`p`,{className:`idt-muted mt-1 text-sm`,children:`Use your college email for the best experience.`}),(0,C.jsxs)(b,{value:n,onValueChange:e=>c(e),className:`mt-6`,children:[(0,C.jsxs)(y,{className:`grid grid-cols-2 w-full`,children:[(0,C.jsx)(_,{value:`signin`,children:`Sign in`}),(0,C.jsx)(_,{value:`signup`,children:`Create account`})]}),(0,C.jsxs)(`form`,{onSubmit:z,className:`mt-6 space-y-4`,children:[(0,C.jsx)(v,{value:`signup`,className:`space-y-4 mt-0`,children:(0,C.jsxs)(`div`,{children:[(0,C.jsx)(g,{htmlFor:`name`,children:`Full name`}),(0,C.jsx)(h,{id:`name`,value:N,onChange:e=>P(e.target.value),required:!0})]})}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(g,{htmlFor:`email`,children:`Email`}),(0,C.jsx)(h,{id:`email`,type:`email`,value:T,onChange:e=>E(e.target.value),required:!0})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(g,{htmlFor:`password`,children:`Password`}),(0,C.jsxs)(`div`,{className:`relative`,children:[(0,C.jsx)(h,{id:`password`,type:j?`text`:`password`,autoComplete:n===`signup`?`new-password`:`current-password`,value:D,onChange:e=>O(e.target.value),required:!0,"aria-describedby":n===`signup`?`password-requirements`:void 0,className:`pr-10`}),(0,C.jsx)(`button`,{type:`button`,onClick:()=>M(e=>!e),"aria-label":j?`Hide password`:`Show password`,title:j?`Hide password`:`Show password`,className:`absolute inset-y-0 right-0 flex w-10 items-center justify-center text-slate-500 hover:text-slate-900`,children:j?(0,C.jsx)(x,{className:`h-4 w-4`}):(0,C.jsx)(f,{className:`h-4 w-4`})})]}),n===`signup`&&(0,C.jsx)(`ul`,{id:`password-requirements`,className:`mt-2 grid grid-cols-1 gap-1 text-xs sm:grid-cols-2`,children:L.map(({label:e,met:t})=>(0,C.jsxs)(`li`,{className:`idt-req ${t?`met`:``}`,children:[t?(0,C.jsx)(u,{className:`mr-1 inline h-3 w-3`,"aria-hidden":`true`}):(0,C.jsx)(d,{className:`mr-1 inline h-3 w-3`,"aria-hidden":`true`}),e]},e))})]}),n===`signup`&&(0,C.jsxs)(`div`,{children:[(0,C.jsx)(g,{htmlFor:`confirm-password`,children:`Confirm password`}),(0,C.jsx)(h,{id:`confirm-password`,type:j?`text`:`password`,autoComplete:`new-password`,value:k,onChange:e=>A(e.target.value),required:!0,"aria-invalid":k.length>0&&D!==k}),k.length>0&&D!==k&&(0,C.jsx)(`p`,{className:`mt-1 text-xs font-semibold text-destructive`,role:`alert`,children:`Passwords do not match.`})]}),(0,C.jsxs)(l,{type:`submit`,disabled:F,className:`idt-btn w-full`,children:[F&&(0,C.jsx)(m,{className:`h-4 w-4 mr-2 animate-spin`}),n===`signup`?`Create account`:`Sign in`]}),n===`signup`&&(0,C.jsx)(`p`,{className:`idt-muted text-xs text-center`,children:`You'll pick your university, college, department & semester right after this.`})]})]})]}),(0,C.jsx)(`div`,{className:`idt-bar`,"aria-hidden":`true`})]}),(0,C.jsx)(`div`,{className:`mt-6 text-center text-sm`,children:(0,C.jsx)(r,{to:`/`,className:`idt-back`,children:`← Back to home`})})]})]})}export{T as component};