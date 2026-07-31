import { useState } from "react";

/* ── Colour tokens ── */
const C = {
  plum:"#4A1942", mauve:"#8C5C7E", rose:"#D4756A", blush:"#F2C4B5",
  sage:"#7A9E8A", gold:"#C9A96E", cream:"#FAF6F0", mist:"#F5EEE8",
  border:"rgba(210,160,140,0.28)", white:"#fff", dark:"#1E1A1E",
};

/* ── Tiny shared atoms ── */
const Btn = ({children,onClick,style={}}) => (
  <div onClick={onClick} style={{background:C.plum,color:C.white,borderRadius:10,padding:"0.65rem",fontSize:"0.8rem",fontWeight:600,textAlign:"center",cursor:"pointer",...style}}>{children}</div>
);
const OutlineBtn = ({children,onClick,style={}}) => (
  <div onClick={onClick} style={{border:`1.5px solid ${C.border}`,color:C.plum,borderRadius:10,padding:"0.6rem",fontSize:"0.76rem",textAlign:"center",cursor:"pointer",...style}}>{children}</div>
);
const Input = ({label,value,password}) => (
  <div>
    <div style={{fontSize:"0.68rem",fontWeight:600,color:C.plum,marginBottom:"0.15rem"}}>{label}</div>
    <div style={{background:C.white,border:`1.5px solid ${C.border}`,borderRadius:9,padding:"0.55rem 0.85rem",fontSize:"0.76rem",color:C.dark}}>{password?"••••••••":value}</div>
  </div>
);
const Screen = ({children,bg=C.cream,scroll=true}) => (
  <div style={{background:bg,height:"100%",overflowY:scroll?"auto":"hidden",display:"flex",flexDirection:"column",padding:"3.8rem 1.5rem 1.5rem",gap:"0.75rem"}}>
    {children}
  </div>
);
const Header = ({children,sub,light}) => (
  <div style={{marginBottom:"0.1rem"}}>
    <div style={{fontFamily:"Georgia,serif",fontSize:"1.35rem",color:light?C.white:C.plum,fontWeight:600,lineHeight:1.2}}>{children}</div>
    {sub && <div style={{fontSize:"0.68rem",color:light?"rgba(255,255,255,0.55)":C.mauve,fontStyle:"italic",marginTop:"0.2rem"}}>{sub}</div>}
  </div>
);
const Card = ({children,style={}}) => (
  <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:14,padding:"0.85rem",...style}}>{children}</div>
);
const Divider = () => <div style={{height:1,background:C.border,margin:"0.2rem 0"}}/>;

/* ── Flow map: each screen knows its navigation ── */
const FLOW = {
  splash:     { next:"login" },
  login:      { next:"home", alt1:"register", alt2:"forgot" },
  register:   { next:"signup" },
  signup:     { next:"settings" },
  settings:   { next:"portal" },
  portal:     { next:"intro" },
  forgot:     { next:"verify" },
  verify:     { next:"newpass" },
  newpass:    { next:"login" },
  intro:      { next:"menu" },
  menu:       { next:"epds", alt1:"provider", alt2:"moms", alt3:"videos", alt4:"resources", alt5:"crisis" },
  epds:       { next:"results" },
  results:    { next:"menu", alt1:"provider", alt2:"resources" },
  provider:   { next:"appt" },
  appt:       { next:"menu" },
  resources:  { next:"menu" },
  crisis:     { next:"menu" },
  videos:     { next:"menu" },
  moms:       { next:"profile", alt1:"chat" },
  profile:    { next:"moms" },
  chat:       { next:"moms" },
};

/* ══════════════════════════════════════
   SCREENS
══════════════════════════════════════ */
function SplashScreen({go}) {
  return (
    <div style={{background:"linear-gradient(160deg,#4A1942 0%,#7A3068 55%,#C47D6C 100%)",height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"1rem",padding:"3rem 2rem"}}>
      <div style={{width:76,height:76,background:"rgba(255,255,255,0.14)",borderRadius:22,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"2rem",border:"1px solid rgba(255,255,255,0.22)"}}>💗</div>
      <div style={{fontFamily:"Georgia,serif",color:C.white,fontSize:"2rem",fontWeight:400,textAlign:"center"}}>PostPal</div>
      <div style={{color:"rgba(255,255,255,0.55)",fontSize:"0.7rem",textAlign:"center",lineHeight:1.7}}>Postpartum Pal<br/>A PEACE for Moms Initiative<br/>Georgia Tech × Emory</div>
      <div onClick={()=>go("login")} style={{background:"rgba(255,255,255,0.15)",border:"1px solid rgba(255,255,255,0.3)",color:C.white,padding:"0.6rem 2rem",borderRadius:"2rem",fontSize:"0.8rem",marginTop:"0.5rem",cursor:"pointer"}}>Welcome →</div>
    </div>
  );
}

function LoginScreen({go}) {
  return (
    <Screen bg={C.mist}>
      <div style={{fontSize:"0.7rem",fontWeight:700,color:C.rose,letterSpacing:"0.1em",textTransform:"uppercase"}}>PEACE FOR MOMS</div>
      <Header>Log In</Header>
      <Input label="Username" value="audrey_t" />
      <Input label="Password" password />
      <Btn onClick={()=>go("home")}>Login</Btn>
      <OutlineBtn onClick={()=>go("register")}>Sign Up</OutlineBtn>
      <div onClick={()=>go("forgot")} style={{textAlign:"center",fontSize:"0.7rem",color:C.mauve,cursor:"pointer"}}>Forgot password?</div>
    </Screen>
  );
}

function RegisterScreen({go}) {
  return (
    <Screen bg={C.mist}>
      <Header>Patient Details</Header>
      <Input label="Name" value="Jane Doe" />
      <Input label="Age" value="28" />
      <Input label="Pronoun" value="She / Her" />
      <Input label="Demographic" value="African American" />
      <Input label="Phone Number" value="404-xxx-xxxx" />
      <div style={{display:"flex",gap:"0.6rem"}}>
        <OutlineBtn onClick={()=>go("login")} style={{flex:1}}>Back</OutlineBtn>
        <Btn onClick={()=>go("signup")} style={{flex:1}}>Next →</Btn>
      </div>
    </Screen>
  );
}

function SignupScreen({go}) {
  return (
    <Screen bg={C.mist}>
      <Header>Sign Up</Header>
      <Input label="Email" value="jane@example.com" />
      <Input label="Password" password />
      <Input label="Confirm Password" password />
      <div style={{display:"flex",alignItems:"center",gap:"0.5rem",fontSize:"0.67rem",color:C.mauve}}>
        <div style={{width:14,height:14,borderRadius:3,background:C.sage,flexShrink:0}}></div>
        I agree to the terms &amp; conditions
      </div>
      <Btn onClick={()=>go("settings")}>Register</Btn>
      <div onClick={()=>go("login")} style={{textAlign:"center",fontSize:"0.68rem",color:C.mauve,cursor:"pointer"}}>Already have an account? Sign In</div>
    </Screen>
  );
}

function SettingsScreen({go}) {
  const items = [
    {icon:"👤",title:"Profile",sub:"Name, email, photo"},
    {icon:"🔐",title:"Security & Privacy",sub:"Password, 2-step verification"},
    {icon:"👨‍👩‍👧",title:"User Authorization",sub:"Add family & friends"},
    {icon:"🔔",title:"Notifications",sub:"Daily, weekly, monthly"},
  ];
  return (
    <Screen bg={C.cream}>
      <Header>Account Settings</Header>
      {items.map((item,i)=>(
        <div key={i} onClick={()=>go("portal")} style={{display:"flex",alignItems:"center",gap:"0.8rem",background:C.white,border:`1px solid ${C.border}`,borderRadius:14,padding:"0.75rem",cursor:"pointer"}}>
          <div style={{width:36,height:36,borderRadius:10,background:"rgba(74,25,66,0.08)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem"}}>{item.icon}</div>
          <div style={{flex:1}}>
            <div style={{fontSize:"0.76rem",fontWeight:600,color:C.plum}}>{item.title}</div>
            <div style={{fontSize:"0.62rem",color:C.mauve}}>{item.sub}</div>
          </div>
          <div style={{color:C.mauve}}>›</div>
        </div>
      ))}
      <Btn onClick={()=>go("portal")} style={{marginTop:"auto"}}>Continue →</Btn>
    </Screen>
  );
}

function PortalScreen({go}) {
  const providers = ["Emory University","Grady Memorial","Piedmont Hospital","Northside Hospital","University Hospital Augusta","NE Georgia Medical Center","Other"];
  return (
    <Screen bg={C.mist}>
      <Header>Healthcare Portal" sub="Select your healthcare provider" />
      {providers.map((p,i)=>(
        <div key={i} onClick={()=>go("intro")} style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:12,padding:"0.7rem 1rem",fontSize:"0.74rem",color:C.plum,fontWeight:500,cursor:"pointer"}}>🏥 &nbsp;{p}</div>
      ))}
    </Screen>
  );
}

function ForgotScreen({go}) {
  return (
    <Screen bg={C.mist}>
      <div style={{textAlign:"center",fontSize:"2rem"}}>🔑</div>
      <Header>Forgot Password</Header>
      <div style={{fontSize:"0.7rem",color:C.mauve,lineHeight:1.6}}>Enter your email and we'll send a reset link.</div>
      <Input label="Email Address" value="jane@example.com" />
      <Btn onClick={()=>go("verify")}>Send Reset Link</Btn>
      <OutlineBtn onClick={()=>go("login")}>Back to Login</OutlineBtn>
    </Screen>
  );
}

function VerifyScreen({go}) {
  return (
    <Screen bg={C.mist}>
      <div style={{textAlign:"center",fontSize:"2rem"}}>📩</div>
      <Header>Verification Code" sub="Enter the 4-digit code sent to your email" />
      <div style={{display:"flex",gap:"0.6rem",justifyContent:"center",margin:"0.5rem 0"}}>
        {["4","7","_","_"].map((d,i)=>(
          <div key={i} style={{width:52,height:52,background:C.white,border:`2px solid ${i<2?C.rose:C.border}`,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem",fontWeight:600,color:i<2?C.plum:C.mauve}}>{d}</div>
        ))}
      </div>
      <Btn onClick={()=>go("newpass")}>Submit</Btn>
      <div style={{textAlign:"center",fontSize:"0.7rem",color:C.mauve,cursor:"pointer"}}>Resend Code</div>
    </Screen>
  );
}

function NewPassScreen({go}) {
  return (
    <Screen bg={C.mist}>
      <div style={{textAlign:"center",fontSize:"2rem"}}>✅</div>
      <Header>Create New Password</Header>
      <Input label="New Password" password />
      <Input label="Confirm Password" password />
      <Btn onClick={()=>go("login")}>Submit</Btn>
      <div style={{textAlign:"center",fontSize:"0.72rem",color:C.sage}}>🔒 Password changed successfully!</div>
    </Screen>
  );
}

function IntroScreen({go}) {
  return (
    <div style={{background:C.plum,height:"100%",display:"flex",flexDirection:"column",padding:"3.8rem 1.5rem 1.5rem",gap:"0.9rem"}}>
      <div style={{fontSize:"0.7rem",fontWeight:700,color:C.blush,letterSpacing:"0.1em",textTransform:"uppercase"}}>PEACE FOR MOMS</div>
      <div style={{fontFamily:"Georgia,serif",fontSize:"1.4rem",color:C.white,fontStyle:"italic"}}>WHO WE ARE</div>
      <div style={{background:"rgba(255,255,255,0.09)",borderRadius:14,padding:"1rem",fontSize:"0.72rem",color:"rgba(255,255,255,0.75)",lineHeight:1.75}}>
        Connects Georgia healthcare professionals with psychiatrists specializing in perinatal mental health.<br/><br/>
        Free, confidential consultations. Get a psychiatrist on the phone within 30 minutes.
      </div>
      <div style={{marginTop:"auto",display:"flex",gap:"0.6rem"}}>
        <div onClick={()=>go("login")} style={{flex:1,background:"rgba(220,50,50,0.3)",color:C.white,borderRadius:10,padding:"0.65rem",fontSize:"0.75rem",textAlign:"center",cursor:"pointer"}}>Sign Out</div>
        <div onClick={()=>go("menu")} style={{flex:1,background:C.sage,color:C.white,borderRadius:10,padding:"0.65rem",fontSize:"0.75rem",textAlign:"center",cursor:"pointer"}}>Continue →</div>
      </div>
    </div>
  );
}

function HomeScreen({go}) {
  const items = [
    {icon:"📋",title:"Symptoms Assessment",desc:"EPDS screening",key:"epds"},
    {icon:"👩‍👩‍👧",title:"Mothers' Platform",desc:"Peer community",key:"moms"},
    {icon:"🏥",title:"Connect to Provider",desc:"Book appointments",key:"provider"},
    {icon:"🎬",title:"Health Videos",desc:"Selfcare resources",key:"videos"},
    {icon:"📚",title:"Resources",desc:"Support links",key:"resources"},
    {icon:"🆘",title:"Crisis Helpline",desc:"Immediate help",key:"crisis",crisis:true},
  ];
  return (
    <div style={{background:C.plum,height:"100%",overflowY:"auto",paddingTop:"3.8rem"}}>
      <div style={{padding:"0 1.2rem 1rem"}}>
        <div style={{fontFamily:"Georgia,serif",fontSize:"1.25rem",color:C.white,fontWeight:400,fontStyle:"italic",lineHeight:1.3}}>Welcome,<br/>Let's Begin Healing 💗</div>
        <div style={{fontSize:"0.62rem",color:"rgba(255,255,255,0.42)",marginTop:"0.25rem"}}>PostPal · PEACE for Moms</div>
      </div>
      <div style={{height:1,background:"rgba(255,255,255,0.1)",margin:"0 1.2rem 0.9rem"}}></div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.6rem",padding:"0 1rem 1rem"}}>
        {items.map((c,i)=>(
          <div key={i} onClick={()=>go(c.key)} style={{background:c.crisis?"rgba(255,60,100,0.18)":"rgba(255,255,255,0.09)",border:`1px solid ${c.crisis?"rgba(255,80,80,0.35)":"rgba(255,255,255,0.13)"}`,borderRadius:14,padding:"0.85rem 0.75rem",cursor:"pointer",transition:"background 0.2s"}}>
            <div style={{fontSize:"1.25rem",marginBottom:"0.3rem"}}>{c.icon}</div>
            <div style={{fontSize:"0.67rem",fontWeight:600,color:C.white,lineHeight:1.3}}>{c.title}</div>
            <div style={{fontSize:"0.57rem",color:"rgba(255,255,255,0.42)",marginTop:"0.18rem"}}>{c.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EPDSScreen({go}) {
  const qs = [
    "I have been able to laugh and see the funny side of things",
    "I have looked forward with enjoyment to things",
    "I have blamed myself unnecessarily when things went wrong",
    "I have been anxious or worried for no good reason",
    "I have felt scared or panicky for no very good reason",
  ];
  const [scores, setScores] = useState({});
  return (
    <Screen bg={C.mist}>
      <Header>Symptoms Assessment" sub="Edinburgh Postnatal Depression Scale" />
      <div style={{height:4,background:C.border,borderRadius:2}}>
        <div style={{height:"100%",width:`${(Object.keys(scores).length/10)*100}%`,background:`linear-gradient(90deg,${C.rose},${C.gold})`,borderRadius:2,transition:"width 0.3s"}}></div>
      </div>
      <div style={{fontSize:"0.66rem",fontStyle:"italic",color:C.mauve}}>Rate each: 1 (Never) → 5 (Always)</div>
      {qs.map((q,qi)=>(
        <Card key={qi} style={{borderLeft:`3px solid ${C.blush}`}}>
          <div style={{fontSize:"0.7rem",color:C.dark,lineHeight:1.5,marginBottom:"0.5rem"}}>{qi+1}. {q}</div>
          <div style={{display:"flex",gap:"0.4rem"}}>
            {[1,2,3,4,5].map(n=>(
              <div key={n} onClick={()=>setScores({...scores,[qi]:n})} style={{width:26,height:26,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.58rem",fontWeight:700,cursor:"pointer",background:scores[qi]===n?C.rose:C.mist,border:`1.5px solid ${scores[qi]===n?C.rose:C.border}`,color:scores[qi]===n?C.white:C.mauve}}>{n}</div>
            ))}
          </div>
        </Card>
      ))}
      <div style={{fontSize:"0.66rem",color:C.mauve,fontStyle:"italic",textAlign:"center"}}>Questions 1–5 of 10 shown</div>
      <div style={{display:"flex",gap:"0.6rem",marginTop:"0.2rem"}}>
        <OutlineBtn onClick={()=>go("menu")} style={{flex:1}}>Back</OutlineBtn>
        <Btn onClick={()=>go("results")} style={{flex:1}}>Calculate Score</Btn>
      </div>
    </Screen>
  );
}

function ResultsScreen({go}) {
  return (
    <div style={{background:`linear-gradient(160deg,${C.plum},${C.mauve})`,height:"100%",overflowY:"auto",display:"flex",flexDirection:"column",alignItems:"center",padding:"3.8rem 1.5rem 2rem",gap:"0.9rem"}}>
      <div style={{fontSize:"0.68rem",fontWeight:600,letterSpacing:"0.12em",textTransform:"uppercase",color:"rgba(255,255,255,0.45)"}}>Assessment Results</div>
      <div style={{width:88,height:88,borderRadius:"50%",border:"4px solid rgba(255,255,255,0.15)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",boxShadow:`0 0 0 4px rgba(201,169,110,0.45)`,flexShrink:0}}>
        <div style={{fontFamily:"Georgia,serif",fontSize:"1.8rem",color:C.white,lineHeight:1}}>14</div>
        <div style={{fontSize:"0.5rem",color:"rgba(255,255,255,0.5)",letterSpacing:"0.1em"}}>/50</div>
      </div>
      <div style={{background:"rgba(255,255,255,0.14)",border:"1px solid rgba(255,255,255,0.22)",borderRadius:10,padding:"0.5rem 1rem",fontSize:"0.74rem",color:C.white,fontWeight:500}}>⚠️ &nbsp;Moderate Risk Detected</div>
      <div style={{fontSize:"0.7rem",color:"rgba(255,255,255,0.6)",textAlign:"center",lineHeight:1.65}}>Your score suggests possible PPD symptoms. Please consult a healthcare provider.</div>
      <div style={{width:"100%",display:"flex",flexDirection:"column",gap:"0.55rem"}}>
        {[
          {label:"📧 Email Results to Provider",primary:true,dest:"provider"},
          {label:"🏥 Connect to Healthcare Provider",primary:false,dest:"provider"},
          {label:"📚 View Resources",primary:false,dest:"resources"},
          {label:"🔄 Take Another Assessment",primary:false,dest:"epds"},
          {label:"🏠 Back to Home",primary:false,dest:"menu"},
        ].map((b,i)=>(
          <div key={i} onClick={()=>go(b.dest)} style={{borderRadius:10,padding:"0.65rem",fontSize:"0.72rem",fontWeight:500,textAlign:"center",cursor:"pointer",background:b.primary?C.gold:"rgba(255,255,255,0.11)",color:b.primary:C.dark:C.white,border:b.primary?"none":"1px solid rgba(255,255,255,0.18)"}}>{b.label}</div>
        ))}
      </div>
    </div>
  );
}

function ProviderScreen({go}) {
  return (
    <Screen bg={C.mist}>
      <Header>Select Provider</Header>
      <div style={{fontSize:"0.7rem",fontStyle:"italic",color:C.mauve}}>Choose your healthcare provider</div>
      {["Emory University","Grady Memorial","Piedmont Hospital","Northside Hospital","University Hospital Augusta","NE Georgia Medical Center"].map((p,i)=>(
        <div key={i} onClick={()=>go("appt")} style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:12,padding:"0.7rem 1rem",fontSize:"0.74rem",color:C.plum,fontWeight:500,cursor:"pointer"}}>🏥 &nbsp;{p}</div>
      ))}
    </Screen>
  );
}

function AppointmentScreen({go}) {
  const [selDate, setSelDate] = useState(1);
  const [selTime, setSelTime] = useState(0);
  return (
    <Screen bg={C.mist}>
      <Header>Book Appointment" sub="Let's connect with your doctor" />
      <Card style={{display:"flex",gap:"0.8rem",alignItems:"center"}}>
        <div style={{width:46,height:46,borderRadius:"50%",background:`linear-gradient(135deg,${C.blush},${C.mauve})`,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem"}}>👩‍⚕️</div>
        <div>
          <div style={{fontSize:"0.76rem",fontWeight:600,color:C.plum}}>Dr. Uroos Fatima</div>
          <div style={{fontSize:"0.63rem",color:C.mauve,marginTop:"0.1rem"}}>Psychiatrist (MBBS, MD) · Emory Hospital</div>
        </div>
      </Card>
      <div style={{fontSize:"0.7rem",fontWeight:600,color:C.plum}}>Select Date</div>
      <div style={{display:"flex",gap:"0.5rem"}}>
        {["Jun 3","Jun 5","Jun 7"].map((d,i)=>(
          <div key={i} onClick={()=>setSelDate(i)} style={{flex:1,background:selDate===i?"rgba(212,117,106,0.08)":C.white,border:`1.5px solid ${selDate===i?C.rose:C.border}`,borderRadius:10,padding:"0.5rem",textAlign:"center",fontSize:"0.7rem",color:C.plum,fontWeight:500,cursor:"pointer"}}>{d}</div>
        ))}
      </div>
      <div style={{fontSize:"0.7rem",fontWeight:600,color:C.plum}}>Select Time</div>
      <div style={{display:"flex",gap:"0.5rem"}}>
        {["10:00 AM","2:00 PM","4:30 PM"].map((t,i)=>(
          <div key={i} onClick={()=>setSelTime(i)} style={{flex:1,background:selTime===i?"rgba(212,117,106,0.08)":C.white,border:`1.5px solid ${selTime===i?C.rose:C.border}`,borderRadius:10,padding:"0.5rem",textAlign:"center",fontSize:"0.67rem",color:C.plum,fontWeight:500,cursor:"pointer"}}>{t}</div>
        ))}
      </div>
      <Btn onClick={()=>go("menu")}>✅ &nbsp;Confirm Booking</Btn>
      <OutlineBtn onClick={()=>go("menu")}>Back to Home</OutlineBtn>
    </Screen>
  );
}

function ResourcesScreen({go}) {
  return (
    <Screen bg={C.cream}>
      <Header>Resources</Header>
      {[
        {title:"🆘 Crisis Text Line",body:"Text HOME to 741741 · 24/7"},
        {title:"📞 Georgia Crisis & Access Line",body:"1-800-715-4225 · or MyGCAL App"},
        {title:"👩‍👧 Peer Support Groups (GA)",body:"picklesandicecreamga.org · hmhbga.org"},
        {title:"🌙 Late-Night Mommy Chat",body:"Every 3rd Thursday · 8:00 PM EST"},
        {title:"📬 Kim Roberts, MMH Coordinator",body:"kimberly.roberts@hmhbga.org · 678-302-4006"},
      ].map((r,i)=>(
        <Card key={i} style={{borderLeft:`3px solid ${C.sage}`}}>
          <div style={{fontSize:"0.74rem",fontWeight:600,color:C.plum}}>{r.title}</div>
          <div style={{fontSize:"0.65rem",color:"#5E4050",marginTop:"0.25rem",lineHeight:1.5}}>{r.body}</div>
        </Card>
      ))}
      <OutlineBtn onClick={()=>go("menu")}>← Back to Home</OutlineBtn>
    </Screen>
  );
}

function CrisisScreen({go}) {
  return (
    <div style={{background:"linear-gradient(160deg,#2A0A28,#6B2040)",height:"100%",overflowY:"auto",display:"flex",flexDirection:"column",padding:"3.8rem 1.5rem 1.5rem",gap:"0.8rem"}}>
      <div style={{fontFamily:"Georgia,serif",fontSize:"1.4rem",color:C.white,fontWeight:400}}>Crisis Help 🆘</div>
      {[
        {title:"🏛️ Georgia Crisis & Access Line",body:"Call 1-800-715-4225 or text via MyGCAL App"},
        {title:"🌿 National Suicide Prevention",body:"Call 988 or 1-800-273-8255"},
        {title:"📱 Crisis Text Line",body:"Text HOME to 741741 — free, confidential, 24/7"},
      ].map((c,i)=>(
        <div key={i} style={{background:"rgba(255,255,255,0.09)",border:"1px solid rgba(255,255,255,0.17)",borderRadius:12,padding:"0.85rem"}}>
          <div style={{fontSize:"0.74rem",fontWeight:600,color:C.white}}>{c.title}</div>
          <div style={{fontSize:"0.65rem",color:"rgba(255,255,255,0.57)",marginTop:"0.28rem",lineHeight:1.5}}>{c.body}</div>
        </div>
      ))}
      <div style={{background:C.rose,color:C.white,borderRadius:12,padding:"0.8rem",fontSize:"0.82rem",fontWeight:600,textAlign:"center",cursor:"pointer"}}>📞 &nbsp;Call Emergency Services</div>
      <div onClick={()=>go("menu")} style={{color:"rgba(255,255,255,0.45)",fontSize:"0.7rem",textAlign:"center",cursor:"pointer",marginTop:"0.3rem"}}>← Back to Home</div>
    </div>
  );
}

function VideosScreen({go}) {
  return (
    <Screen bg={C.mist}>
      <Header>Selfcare Resources</Header>
      {[
        {bg:`linear-gradient(135deg,${C.plum},${C.mauve})`,title:"Postpartum Exercises",desc:"Gentle recovery workouts for new mothers"},
        {bg:`linear-gradient(135deg,${C.sage},#3A7A5E)`,title:"Meditation & Mindfulness",desc:"Calming techniques for postpartum anxiety"},
      ].map((v,i)=>(
        <div key={i}>
          <div style={{background:v.bg,borderRadius:14,height:80,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
            <div style={{width:36,height:36,borderRadius:"50%",background:"rgba(255,255,255,0.22)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem",color:C.white}}>▶</div>
          </div>
          <div style={{fontSize:"0.74rem",fontWeight:600,color:C.plum,marginTop:"0.4rem"}}>{v.title}</div>
          <div style={{fontSize:"0.65rem",color:C.mauve}}>{v.desc}</div>
        </div>
      ))}
      <OutlineBtn onClick={()=>go("menu")}>← Back to Home</OutlineBtn>
    </Screen>
  );
}

function MomsScreen({go}) {
  return (
    <Screen bg={C.cream}>
      <Header>Mothers' Platform</Header>
      <div style={{fontSize:"0.66rem",fontWeight:600,color:C.mauve,letterSpacing:"0.08em",textTransform:"uppercase"}}>Friends</div>
      {[{name:"Daisy M.",status:"● Online"},{name:"Sarah K.",status:"● Online"}].map((m,i)=>(
        <div key={i} style={{display:"flex",alignItems:"center",gap:"0.7rem",padding:"0.6rem",background:C.white,borderRadius:12,border:`1px solid ${C.border}`}}>
          <div style={{width:38,height:38,borderRadius:"50%",background:`linear-gradient(135deg,${C.blush},${C.mauve})`,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",color:C.white,fontFamily:"Georgia,serif",fontSize:"0.9rem"}}>{m.name[0]}</div>
          <div style={{flex:1}}><div style={{fontSize:"0.73rem",fontWeight:600,color:C.plum}}>{m.name}</div><div style={{fontSize:"0.6rem",color:C.sage}}>{m.status}</div></div>
          <div style={{display:"flex",gap:"0.35rem"}}>
            <div onClick={()=>go("chat")} style={{fontSize:"0.6rem",padding:"0.25rem 0.55rem",borderRadius:"0.5rem",fontWeight:600,background:C.plum,color:C.white,cursor:"pointer"}}>Chat</div>
            <div style={{fontSize:"0.6rem",padding:"0.25rem 0.55rem",borderRadius:"0.5rem",fontWeight:500,background:C.mist,color:C.mauve,border:`1px solid ${C.border}`,cursor:"pointer"}}>Unfollow</div>
          </div>
        </div>
      ))}
      <div style={{fontSize:"0.66rem",fontWeight:600,color:C.mauve,letterSpacing:"0.08em",textTransform:"uppercase",marginTop:"0.2rem"}}>New Connections</div>
      {[{name:"Maria T.",status:"New mom · 6 wks postpartum"},{name:"Priya S.",status:"New mom · 3 wks postpartum"}].map((m,i)=>(
        <div key={i} style={{display:"flex",alignItems:"center",gap:"0.7rem",padding:"0.6rem",background:C.white,borderRadius:12,border:`1px solid ${C.border}`}}>
          <div style={{width:38,height:38,borderRadius:"50%",background:`linear-gradient(135deg,${C.sage},#3A7A5E)`,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",color:C.white,fontFamily:"Georgia,serif",fontSize:"0.9rem"}}>{m.name[0]}</div>
          <div style={{flex:1}}><div style={{fontSize:"0.73rem",fontWeight:600,color:C.plum}}>{m.name}</div><div style={{fontSize:"0.6rem",color:C.sage}}>{m.status}</div></div>
          <div onClick={()=>go("profile")} style={{fontSize:"0.6rem",padding:"0.25rem 0.6rem",borderRadius:"0.5rem",fontWeight:600,background:C.sage,color:C.white,cursor:"pointer"}}>Connect</div>
        </div>
      ))}
      <OutlineBtn onClick={()=>go("menu")}>← Back to Home</OutlineBtn>
    </Screen>
  );
}

function ChatScreen({go}) {
  const [msg, setMsg] = useState("");
  const [msgs, setMsgs] = useState([
    {left:true,text:"Hey! How are you feeling today? 💗"},
    {left:false,text:"A little better, thanks for asking!"},
    {left:true,text:"That's great progress! 🌸"},
    {left:false,text:"Did you try the meditation video?"},
    {left:true,text:"Yes! It really helped 😊"},
  ]);
  return (
    <div style={{background:C.mist,height:"100%",display:"flex",flexDirection:"column",paddingTop:"3.8rem"}}>
      <div style={{display:"flex",alignItems:"center",gap:"0.8rem",padding:"0 1.5rem 0.7rem",borderBottom:`1px solid ${C.border}`}}>
        <div style={{width:38,height:38,borderRadius:"50%",background:`linear-gradient(135deg,${C.rose},${C.mauve})`,display:"flex",alignItems:"center",justifyContent:"center",color:C.white,fontFamily:"Georgia,serif",fontSize:"0.9rem"}}>D</div>
        <div><div style={{fontSize:"0.76rem",fontWeight:600,color:C.plum}}>Daisy M.</div><div style={{fontSize:"0.6rem",color:C.sage}}>● Active now</div></div>
      </div>
      <div style={{flex:1,overflowY:"auto",padding:"0.8rem 1.2rem",display:"flex",flexDirection:"column",gap:"0.55rem"}}>
        {msgs.map((m,i)=>(
          <div key={i} style={{alignSelf:m.left?"flex-start":"flex-end",background:m.left?C.white:C.plum,borderRadius:m.left?"12px 12px 12px 3px":"12px 12px 3px 12px",padding:"0.5rem 0.8rem",fontSize:"0.7rem",color:m.left?C.dark:C.white,maxWidth:"75%",border:m.left?`1px solid ${C.border}`:"none"}}>{m.text}</div>
        ))}
      </div>
      <div style={{padding:"0.7rem 1.2rem",borderTop:`1px solid ${C.border}`,display:"flex",gap:"0.5rem",alignItems:"center",background:C.white}}>
        <input value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Type a message…" style={{flex:1,border:"none",outline:"none",fontSize:"0.72rem",color:C.dark,background:"transparent",fontFamily:"inherit"}} onKeyDown={e=>{if(e.key==="Enter"&&msg.trim()){setMsgs([...msgs,{left:false,text:msg}]);setMsg("");}}} />
        <div onClick={()=>{if(msg.trim()){setMsgs([...msgs,{left:false,text:msg}]);setMsg("");}}} style={{background:C.plum,color:C.white,borderRadius:8,padding:"0.3rem 0.75rem",fontSize:"0.68rem",fontWeight:600,cursor:"pointer"}}>Send</div>
      </div>
    </div>
  );
}

function ProfileScreen({go}) {
  return (
    <Screen bg={C.cream}>
      <div style={{textAlign:"center"}}>
        <div style={{width:68,height:68,borderRadius:"50%",background:`linear-gradient(135deg,${C.blush},${C.mauve})`,margin:"0 auto 0.6rem",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.6rem"}}>🌸</div>
        <div style={{fontFamily:"Georgia,serif",fontSize:"1.3rem",color:C.plum,fontWeight:600}}>Welcome, Daisy</div>
      </div>
      <Card>
        <div style={{fontSize:"0.73rem",color:"#5E4050",lineHeight:1.7}}>
          I am Daisy, a new mum. I love to dance, cook and watch movies. I am an extrovert and very lively person, ready to learn from new mums. 💗
        </div>
      </Card>
      <div style={{display:"flex",gap:"0.5rem",flexWrap:"wrap"}}>
        {[{l:"All Contacts",bg:"rgba(212,117,106,0.1)"},{l:"Requests",bg:"rgba(201,169,110,0.1)"},{l:"Following",bg:"rgba(122,158,138,0.1)"},{l:"Settings",bg:C.mist}].map((t,i)=>(
          <div key={i} style={{flex:"1 1 40%",background:t.bg,borderRadius:8,padding:"0.5rem",textAlign:"center",fontSize:"0.65rem",fontWeight:600,color:C.plum}}>{t.l}</div>
        ))}
      </div>
      <Btn onClick={()=>go("moms")}>← Back to Platform</Btn>
    </Screen>
  );
}

/* ── Screen map ── */
const SCREENS = {
  splash:SplashScreen, login:LoginScreen, register:RegisterScreen,
  signup:SignupScreen, settings:SettingsScreen, portal:PortalScreen,
  forgot:ForgotScreen, verify:VerifyScreen, newpass:NewPassScreen,
  intro:IntroScreen, menu:HomeScreen, epds:EPDSScreen,
  results:ResultsScreen, provider:ProviderScreen, appt:AppointmentScreen,
  resources:ResourcesScreen, crisis:CrisisScreen, videos:VideosScreen,
  moms:MomsScreen, chat:ChatScreen, profile:ProfileScreen,
  home:HomeScreen,
};

const SCREEN_NAMES = {
  splash:"Splash Screen", login:"Log In", register:"Patient Details",
  signup:"Sign Up", settings:"Account Settings", portal:"Healthcare Portal",
  forgot:"Forgot Password", verify:"Verify Code", newpass:"Reset Password",
  intro:"PEACE for Moms", menu:"Main Menu", home:"Main Menu",
  epds:"EPDS Assessment", results:"Assessment Results",
  provider:"Select Provider", appt:"Book Appointment",
  resources:"Resources", crisis:"Crisis Help",
  videos:"Selfcare Videos", moms:"Mothers' Platform",
  chat:"Moms Chat", profile:"Mother Profile",
};

/* ── Flow diagram nodes ── */
const FLOW_NODES = [
  {id:"auth",label:"🔐 Auth Flow",screens:"Splash → Login → Sign Up → Patient Details → Settings",color:"rgba(74,25,66,0.12)",border:C.plum},
  {id:"pass",label:"🔑 Password Flow",screens:"Forgot → Verify Code → Reset Password",color:"rgba(212,117,106,0.1)",border:C.rose},
  {id:"portal",label:"🏥 Healthcare Setup",screens:"Portal Selection → PEACE for Moms Intro",color:"rgba(122,158,138,0.12)",border:C.sage},
  {id:"assess",label:"📋 Assessment Flow",screens:"Main Menu → EPDS (10 Qs) → Results → Actions",color:"rgba(201,169,110,0.12)",border:C.gold},
  {id:"support",label:"💗 Support Flow",screens:"Resources · Crisis Help · Selfcare Videos",color:"rgba(140,92,126,0.1)",border:C.mauve},
  {id:"social",label:"👩‍👩‍👧 Social Flow",screens:"Mothers' Platform → Profile → Chat",color:"rgba(74,25,66,0.08)",border:C.plum},
  {id:"care",label:"📅 Care Flow",screens:"Provider Selection → Book Appointment",color:"rgba(212,117,106,0.08)",border:C.rose},
];

/* ══ MAIN EXPORT ══ */
export default function PostPalApp() {
  const [screen, setScreen] = useState("splash");
  const [history, setHistory] = useState([]);
  const [view, setView] = useState("prototype"); // prototype | flow

  const go = (s) => {
    setHistory(h=>[...h, screen]);
    setScreen(s);
  };
  const back = () => {
    if (history.length) { setScreen(history[history.length-1]); setHistory(h=>h.slice(0,-1)); }
  };

  const S = SCREENS[screen] || HomeScreen;

  return (
    <div style={{fontFamily:"'Outfit',sans-serif",background:C.cream,minHeight:"100vh",display:"flex",flexDirection:"column",maxWidth:480,margin:"0 auto",boxShadow:"0 0 60px rgba(74,25,66,0.12)"}}>

      {/* Top bar */}
      <div style={{background:"rgba(250,246,240,0.96)",backdropFilter:"blur(12px)",padding:"0.85rem 1.4rem",display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:`1px solid ${C.border}`,position:"sticky",top:0,zIndex:100,flexShrink:0}}>
        <div style={{fontFamily:"Georgia,serif",fontSize:"1.25rem",color:C.plum,fontWeight:600}}>Post<span style={{color:C.rose,fontStyle:"italic"}}>Pal</span></div>
        <div style={{display:"flex",gap:"0.5rem"}}>
          <div onClick={()=>setView("prototype")} style={{padding:"0.35rem 0.85rem",borderRadius:"2rem",fontSize:"0.7rem",fontWeight:600,cursor:"pointer",background:view==="prototype"?C.plum:"transparent",color:view==="prototype"?C.white:C.mauve,border:`1.5px solid ${view==="prototype"?C.plum:C.border}`}}>Prototype</div>
          <div onClick={()=>setView("flow")} style={{padding:"0.35rem 0.85rem",borderRadius:"2rem",fontSize:"0.7rem",fontWeight:600,cursor:"pointer",background:view==="flow"?C.plum:"transparent",color:view==="flow"?C.white:C.mauve,border:`1.5px solid ${view==="flow"?C.plum:C.border}`}}>App Flow</div>
        </div>
      </div>

      {view === "prototype" ? (
        <>
          {/* Screen name tag */}
          <div style={{background:C.plum,padding:"0.3rem 1.4rem",display:"flex",justifyContent:"space-between",alignItems:"center",flexShrink:0}}>
            <div style={{fontSize:"0.68rem",color:"rgba(255,255,255,0.7)",fontWeight:500}}>{SCREEN_NAMES[screen] || screen}</div>
            {history.length>0 && <div onClick={back} style={{fontSize:"0.68rem",color:C.blush,cursor:"pointer",fontWeight:600}}>‹ Back</div>}
          </div>

          {/* Phone frame */}
          <div style={{display:"flex",justifyContent:"center",padding:"1.5rem 1.5rem 1rem",flexShrink:0}}>
            <div style={{width:260,height:520,background:C.plum,borderRadius:40,boxShadow:`0 30px 80px rgba(74,25,66,0.38), 0 0 0 7px rgba(242,196,181,0.28)`,position:"relative",overflow:"hidden",flexShrink:0}}>
              <div style={{position:"absolute",top:10,left:"50%",transform:"translateX(-50%)",width:75,height:20,background:"rgba(0,0,0,0.65)",borderRadius:10,zIndex:20}}></div>
              <div style={{position:"absolute",inset:0,borderRadius:40,overflow:"hidden"}}>
                <S go={go} />
              </div>
            </div>
          </div>

          {/* Screen picker */}
          <div style={{padding:"0.5rem 1.2rem 1.5rem"}}>
            <div style={{fontSize:"0.67rem",fontWeight:600,color:C.mauve,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:"0.7rem"}}>Jump to any screen</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"0.5rem"}}>
              {Object.entries(SCREEN_NAMES).filter(([k])=>k!=="home").map(([k,v])=>(
                <div key={k} onClick={()=>go(k)} style={{background:screen===k?C.plum:C.white,border:`1.5px solid ${screen===k?C.plum:C.border}`,borderRadius:10,padding:"0.5rem 0.4rem",textAlign:"center",cursor:"pointer",transition:"all 0.2s"}}>
                  <div style={{fontSize:"0.6rem",fontWeight:600,color:screen===k?C.white:C.plum,lineHeight:1.3}}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Prototype links */}
          <div style={{padding:"0 1.2rem 1.5rem",display:"flex",gap:"0.6rem"}}>
            <a href="https://www.figma.com/proto/n5i2xSuQ39OiVyyElcPYNF/Untitled?node-id=1-2112&starting-point-node-id=1%3A2112&t=8n07hoEWp9pglbHX-1" target="_blank" rel="noreferrer" style={{flex:1,background:C.plum,color:C.white,borderRadius:10,padding:"0.65rem",fontSize:"0.74rem",fontWeight:600,textAlign:"center",textDecoration:"none",display:"block"}}>🎨 Figma Prototype ↗</a>
            <a href="https://ai2.appinventor.mit.edu/#5228152822300672" target="_blank" rel="noreferrer" style={{flex:1,background:C.mist,color:C.plum,border:`1.5px solid ${C.border}`,borderRadius:10,padding:"0.65rem",fontSize:"0.74rem",fontWeight:600,textAlign:"center",textDecoration:"none",display:"block"}}>📱 MIT App ↗</a>
          </div>
        </>
      ) : (
        /* ── APP FLOW VIEW ── */
        <div style={{padding:"1.5rem",overflowY:"auto"}}>
          <div style={{fontFamily:"Georgia,serif",fontSize:"1.5rem",color:C.plum,fontWeight:300,marginBottom:"0.4rem"}}>App Flow &amp; Architecture</div>
          <div style={{fontSize:"0.78rem",color:C.mauve,marginBottom:"1.5rem",lineHeight:1.6}}>24 screens across 7 user flows. Tap a flow to launch it in the prototype.</div>

          {FLOW_NODES.map((f,i)=>(
            <div key={i} style={{background:f.color,border:`1.5px solid ${f.border}`,borderRadius:16,padding:"1rem 1.1rem",marginBottom:"0.8rem"}}>
              <div style={{fontSize:"0.9rem",fontWeight:700,color:C.plum,marginBottom:"0.25rem"}}>{f.label}</div>
              <div style={{fontSize:"0.72rem",color:"#5E4050",lineHeight:1.55}}>{f.screens}</div>
              <div onClick={()=>{const dest={auth:"splash",pass:"forgot",portal:"portal",assess:"epds",support:"resources",social:"moms",care:"provider"}[f.id]||"splash";go(dest);setView("prototype");}} style={{marginTop:"0.7rem",display:"inline-block",background:f.border,color:C.white,padding:"0.3rem 0.9rem",borderRadius:"2rem",fontSize:"0.68rem",fontWeight:600,cursor:"pointer"}}>▶ Launch flow</div>
            </div>
          ))}

          {/* Full screen map */}
          <div style={{background:C.mist,border:`1px solid ${C.border}`,borderRadius:16,padding:"1rem",marginTop:"0.5rem"}}>
            <div style={{fontSize:"0.8rem",fontWeight:700,color:C.plum,marginBottom:"0.7rem"}}>Full Screen Map — 24 Screens</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.5rem"}}>
              {[
                "Screen 1 · Splash","Screen 2 · Login","Screen 3 · Patient Details",
                "Screen 4 · Sign Up","Screen 5 · Account Settings","Screen 6 · Healthcare Portal",
                "Screen 7 · Forgot Password","Screen 8 · PEACE for Moms",
                "Screen 9 · Home (Emory)","Screen 10 · Verify Code",
                "Screen 11 · Create Password","Screen 12 · Password Changed",
                "Screen 13 · Main Menu","Screen 14 · Resources",
                "Screen 15 · Book Appointment","Screen 16 · Mothers' Sign Up",
                "Screen 17 · EPDS Assessment","Screen 18 · Results",
                "Screen 19 · Selfcare Videos","Screen 20 · Crisis Help",
                "Screen 21 · Mother Profile","Screen 22 · Moms Home",
                "Screen 23 · Mother Registration","Screen 24 · Moms Chat",
              ].map((s,i)=>(
                <div key={i} style={{fontSize:"0.62rem",color:C.plum,background:C.white,borderRadius:8,padding:"0.4rem 0.6rem",border:`1px solid ${C.border}`}}>{s}</div>
              ))}
            </div>
          </div>

          {/* Team */}
          <div style={{background:C.plum,borderRadius:16,padding:"1.2rem",marginTop:"0.8rem"}}>
            <div style={{fontSize:"0.8rem",fontWeight:700,color:C.white,marginBottom:"0.8rem"}}>Project Team</div>
            {[
              {name:"Audrey Tetteh",role:"Lead Developer · M.S. Biomedical Engineering, Georgia Tech"},
              {name:"Dr. Rebecca Woo",role:"Clinical Collaborator"},
              {name:"Dr. Gary Clifford",role:"Professor at Emory University"},
              {name:"PEACE for Moms",role:"Community & Clinical Partner"},
            ].map((m,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:"0.7rem",marginBottom:i<3?"0.65rem":"0"}}>
                <div style={{width:34,height:34,borderRadius:"50%",background:"rgba(255,255,255,0.12)",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",color:C.blush,fontFamily:"Georgia,serif",fontSize:"0.85rem"}}>{m.name[0]}</div>
                <div><div style={{fontSize:"0.74rem",fontWeight:600,color:C.white}}>{m.name}</div><div style={{fontSize:"0.62rem",color:"rgba(255,255,255,0.5)",marginTop:"0.08rem"}}>{m.role}</div></div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{padding:"1rem 1.4rem",background:C.dark,display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:"auto",flexShrink:0}}>
        <div style={{fontFamily:"Georgia,serif",color:C.white,fontSize:"1rem"}}>Post<span style={{color:C.blush,fontStyle:"italic"}}>Pal</span></div>
        <div style={{fontSize:"0.65rem",color:"rgba(255,255,255,0.35)"}}>Audrey Tetteh · Georgia Tech BME</div>
      </div>
    </div>
  );
}
