import{r as e,t}from"./jsx-runtime-DGeXAQPT.js";import{r as n}from"./useRouter-Cfzt9-WT.js";import{B as r,v as i}from"./command-CJ5sx5b-.js";import{O as a,a as o,o as s,w as c}from"./index-DcOA3SqU.js";import{t as l}from"./button-CKuSMkZC.js";import{t as u}from"./arrow-left-B8s9gjPe.js";import{t as d}from"./loader-circle-DzgIamw7.js";import{t as f}from"./label-BHqPYxIy.js";import{a as p,i as m,n as h,t as g}from"./card-R3WCHOtp.js";import{t as _}from"./searchable-select-BBCT4_Tq.js";var v=e(n()),y=t(),b=`__independent__`,x=`
.idt{
  --ink:#0f172a; --muted:#64748b; --line:#dbe3f0; --field:#f6f8fc; --blue:#2f6bff; --indigo:#4f46e5;
  color:#fff;
  background:
    radial-gradient(800px 500px at 85% 0,rgba(59,91,219,.35),transparent 60%),
    linear-gradient(165deg,#0b1437,#14286b 60%,#1d3d9c);
}
.idt .idt-back{color:#c3d0f5;font-weight:600}
.idt .idt-back:hover{color:#fff}
.idt .idt-lead{color:#c3d0f5}

/* lanyard + clip (strap fades out upward into the page) */
.idt .idt-hang{position:relative;padding-top:96px}
.idt .idt-strap{
  position:absolute;top:0;left:50%;width:54px;margin-left:-27px;height:92px;
  background:repeating-linear-gradient(135deg,#ffcf3a 0 10px,#f5b800 10px 20px);
  box-shadow:inset 0 0 0 2px rgba(0,0,0,.12);
  -webkit-mask-image:linear-gradient(transparent,#000 70%);mask-image:linear-gradient(transparent,#000 70%);
}
.idt .idt-clip{
  position:absolute;top:76px;left:50%;width:30px;height:34px;margin-left:-15px;border-radius:6px;z-index:2;
  background:linear-gradient(#e5e7eb,#9ca3af);box-shadow:0 3px 6px rgba(0,0,0,.35);
}

/* the ID card (overrides shadcn Card) */
.idt .idt-card{
  position:relative;overflow:hidden;background:#fff!important;color:var(--ink)!important;
  border:0!important;border-radius:22px!important;box-shadow:0 40px 80px rgba(0,0,20,.5)!important;
  transform-origin:50% -70px;animation:idt-swing 1.8s ease-out;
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
.idt .idt-bar{
  height:44px;margin:4px 24px 22px;border-radius:3px;opacity:.85;
  background:repeating-linear-gradient(90deg,#0f172a 0 2px,transparent 2px 5px,#0f172a 5px 6px,transparent 6px 10px,#0f172a 10px 13px,transparent 13px 15px);
}
.idt .idt-card .text-muted-foreground{color:var(--muted)!important}

/* labels + dropdown triggers */
.idt .idt-card label{display:block;font-weight:700;font-size:13px;color:var(--ink)}
.idt .idt-card button[role=combobox]{
  height:48px;border-radius:12px!important;border:1.5px solid var(--line)!important;background:var(--field)!important;
  color:var(--ink);font-size:15px;box-shadow:none!important;
}
.idt .idt-card button[role=combobox]:disabled{opacity:.55}
.idt .idt-card button[role=combobox]:focus-visible{
  outline:none!important;border-color:var(--blue)!important;background:#fff!important;box-shadow:0 0 0 4px rgba(47,107,255,.18)!important;
}

/* button */
.idt .idt-btn{
  height:50px;font-weight:800;font-size:16px;border-radius:12px!important;color:#fff!important;
  background:linear-gradient(135deg,var(--blue),var(--indigo))!important;
  box-shadow:0 10px 22px rgba(47,107,255,.35);transition:transform .15s,box-shadow .15s;
}
.idt .idt-btn:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 14px 28px rgba(47,107,255,.45)}
.idt .idt-btn:active:not(:disabled){transform:translateY(0) scale(.99)}
.idt .idt-btn:disabled{opacity:.55;box-shadow:none}

@media (max-width:480px){
  .idt .idt-hang{padding-top:84px}
  .idt .idt-strap{height:80px}
  .idt .idt-clip{top:64px}
}
@media (prefers-reduced-motion:reduce){
  .idt .idt-card,.idt .idt-holo{animation:none}
}
`;function S(){let{data:e,isLoading:t}=i(),n=a(),S=s(),[C,w]=(0,v.useState)(null),[T,E]=(0,v.useState)(null),[D,O]=(0,v.useState)(null),[k,A]=(0,v.useState)(null),[j,M]=(0,v.useState)(!1),[N,P]=(0,v.useState)(!1);(0,v.useEffect)(()=>{if(N||!e?.profile)return;let t=e.profile;t.university_id?w(t.university_id):t.college_id&&w(b),t.college_id&&E(t.college_id),t.department_id&&O(t.department_id),t.semester_id&&A(t.semester_id),P(!0)},[e,N]);let F=r({queryKey:[`onb-universities`],queryFn:async()=>(await c.from(`universities`).select(`id, name`).order(`name`)).data??[]}),I=r({queryKey:[`onb-colleges`,C],enabled:!!C,queryFn:async()=>{let e=c.from(`colleges`).select(`id, name, is_independent, university_id`).order(`name`),{data:t}=C===b?await e.eq(`is_independent`,!0):await e.eq(`university_id`,C);return t??[]}}),L=r({queryKey:[`onb-departments`,C,T],enabled:!!C&&(C!==b||!!T),queryFn:async()=>{let e=c.from(`departments`).select(`id, name, code`).order(`name`);T?e=e.eq(`college_id`,T):C&&C!==b&&(e=e.eq(`university_id`,C));let{data:t,error:n}=await e;if(n)throw n;return t??[]}}),R=r({queryKey:[`onb-semesters`,D],enabled:!!D,queryFn:async()=>{let{data:e,error:t}=await c.from(`semesters`).select(`id, number`).eq(`department_id`,D).order(`number`);if(t)throw t;return e??[]}}),z=!!D&&!!k&&!!C&&(C!==b||!!T);async function B(){if(z){M(!0);try{let{data:e}=await c.auth.getUser();if(!e.user)throw Error(`Not signed in`);let{error:t}=await c.from(`profiles`).update({university_id:C===b?null:C,college_id:T,department_id:D,semester_id:k}).eq(`user_id`,e.user.id);if(t)throw t;await S.invalidateQueries(),o.success(`Welcome to CampOne`),n({to:`/dashboard`})}catch(e){o.error(e.message)}finally{M(!1)}}}let V=(0,v.useMemo)(()=>[...(F.data??[]).map(e=>({value:e.id,label:e.name})),{value:b,label:`Independent college`,hint:`Not affiliated with any university`}],[F.data]),H=(0,v.useMemo)(()=>(I.data??[]).map(e=>({value:e.id,label:e.name})),[I.data]),U=(0,v.useMemo)(()=>(L.data??[]).map(e=>({value:e.id,label:e.name,hint:e.code??void 0})),[L.data]);if(t)return(0,y.jsxs)(`div`,{className:`idt min-h-screen flex items-center justify-center`,children:[(0,y.jsx)(`style`,{children:x}),(0,y.jsx)(d,{className:`h-6 w-6 animate-spin text-white/70`})]});async function W(){await c.auth.signOut(),S.clear(),n({to:`/auth`,replace:!0})}return(0,y.jsxs)(`div`,{className:`idt min-h-screen`,children:[(0,y.jsx)(`style`,{children:x}),(0,y.jsxs)(`div`,{className:`mx-auto max-w-[480px] px-5 pt-8 pb-12`,children:[(0,y.jsxs)(`button`,{onClick:W,className:`idt-back inline-flex items-center gap-1.5 text-sm`,children:[(0,y.jsx)(u,{className:`h-4 w-4`}),` Back to sign in`]}),(0,y.jsxs)(`div`,{className:`mt-5`,children:[(0,y.jsx)(`h1`,{className:`font-display text-3xl font-extrabold tracking-tight`,children:`Set up your campus`}),(0,y.jsx)(`p`,{className:`idt-lead mt-1 text-sm`,children:`Your data will be scoped to this selection. Ask an admin to change it later.`})]}),(0,y.jsxs)(`div`,{className:`idt-hang`,children:[(0,y.jsx)(`div`,{className:`idt-strap`,"aria-hidden":`true`}),(0,y.jsx)(`div`,{className:`idt-clip`,"aria-hidden":`true`}),(0,y.jsxs)(g,{className:`idt-card`,children:[(0,y.jsx)(`div`,{className:`idt-slot`,"aria-hidden":`true`}),(0,y.jsxs)(`div`,{className:`idt-head`,children:[(0,y.jsx)(`span`,{children:`CAMPONE`}),(0,y.jsx)(`span`,{children:`STUDENT ID`})]}),(0,y.jsx)(`div`,{className:`idt-holo`,"aria-hidden":`true`}),(0,y.jsx)(m,{children:(0,y.jsx)(p,{className:`font-display text-lg`,children:`Academic scope`})}),(0,y.jsxs)(h,{className:`space-y-5`,children:[(0,y.jsxs)(`div`,{className:`space-y-2`,children:[(0,y.jsx)(f,{children:`University`}),(0,y.jsx)(_,{options:V,value:C,onChange:e=>{w(e),E(null),O(null),A(null)},placeholder:`Choose university`,searchPlaceholder:`Search universities…`})]}),(0,y.jsxs)(`div`,{className:`space-y-2`,children:[(0,y.jsxs)(f,{children:[`College `,C===b?``:`(optional)`]}),(0,y.jsx)(_,{options:H,value:T,onChange:e=>{E(e),O(null),A(null)},placeholder:C?I.isLoading?`Loading…`:`Choose college`:`Pick university first`,searchPlaceholder:`Search colleges…`,disabled:!C})]}),(0,y.jsxs)(`div`,{className:`space-y-2`,children:[(0,y.jsx)(f,{children:`Department`}),(0,y.jsx)(_,{options:U,value:D,onChange:e=>{O(e),A(null)},placeholder:C?C===b&&!T?`Pick college first`:L.isLoading?`Loading…`:`Choose department`:`Pick university first`,searchPlaceholder:`Search departments…`,disabled:!C||C===b&&!T}),D===null&&L.data?.length===0&&(0,y.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:`No departments yet in this scope. Ask an admin.`})]}),(0,y.jsxs)(`div`,{className:`space-y-2`,children:[(0,y.jsx)(f,{children:`Semester`}),(0,y.jsx)(_,{options:(R.data??[]).map(e=>({value:e.id,label:`Semester ${e.number}`})),value:k,onChange:A,placeholder:D?R.isLoading?`Loading…`:`Choose semester`:`Pick department first`,searchPlaceholder:`Search semesters…`,disabled:!D})]}),(0,y.jsxs)(l,{className:`idt-btn w-full`,disabled:!z||j,onClick:B,children:[j&&(0,y.jsx)(d,{className:`h-4 w-4 mr-2 animate-spin`}),`Finish setup`]})]}),(0,y.jsx)(`div`,{className:`idt-bar`,"aria-hidden":`true`})]})]})]})]})}export{S as component};