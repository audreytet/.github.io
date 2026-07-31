import { useState, useEffect } from "react";

const screens = [
  {
    id: 0, name: "Splash Screen", screen: "Screen 1", icon: "💗",
    component: () => (
      <div style={{background:"linear-gradient(160deg,#4A1942 0%,#7A3068 60%,#C47D6C 100%)",height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"1rem",padding:"3rem 2rem"}}>
        <div style={{width:72,height:72,background:"rgba(255,255,255,0.15)",borderRadius:20,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"2rem",border:"1px solid rgba(255,255,255,0.25)"}}>💗</div>
        <div style={{fontFamily:"Georgia,serif",color:"#fff",fontSize:"1.8rem",fontWeight:400,textAlign:"center"}}>PostPal</div>
        <div style={{color:"rgba(255,255,255,0.6)",fontSize:"0.72rem",textAlign:"center",lineHeight:1.7}}>Postpartum Pal<br/>A PEACE for Moms Initiative<br/>Georgia Tech × Emory</div>
        <div style={{background:"rgba(255,255,255,0.15)",border:"1px solid rgba(255,255,255,0.3)",color:"#fff",padding:"0.55rem 2rem",borderRadius:"2rem",fontSize:"0.8rem",marginTop:"0.5rem"}}>Welcome →</div>
      </div>
    )
  },
  {
    id: 1, name: "Log In", screen: "Screen 2", icon: "🔐",
    component: () => (
      <div style={{background:"#FAF5EF",height:"100%",padding:"3.5rem 1.6rem 2rem",display:"flex",flexDirection:"column",gap:"0.85rem",overflowY:"auto"}}>
        <div style={{fontSize:"0.72rem",fontWeight:700,color:"#D4756A",letterSpacing:"0.1em",textTransform:"uppercase"}}>PEACE FOR MOMS</div>
        <div style={{fontFamily:"Georgia,serif",fontSize:"1.6rem",color:"#4A1942",fontWeight:600}}>Log In</div>
        <Field label="Username" value="audrey_t" active />
        <Field label="Password" value="••••••••" />
        <Btn>Login</Btn>
        <BtnOutline>Sign Up</BtnOutline>
        <div style={{textAlign:"center",fontSize:"0.7rem",color:"#8C5C7E"}}>Forgot password?</div>
      </div>
    )
  },
  {
    id: 2, name: "Patient Details", screen: "Screen 3", icon: "📝",
    component: () => (
      <div style={{background:"#FAF5EF",height:"100%",padding:"3.5rem 1.6rem 2rem",display:"flex",flexDirection:"column",gap:"0.7rem",overflowY:"auto"}}>
        <div style={{fontFamily:"Georgia,serif",fontSize:"1.4rem",color:"#4A1942",fontWeight:600}}>Patient Details</div>
        <Field label="Name" value="Jane Doe" />
        <Field label="Age" value="28" />
        <Field label="Pronoun" value="She / Her" />
        <Field label="Demographic" value="African American" />
        <Field label="Phone Number" value="404-xxx-xxxx" />
        <div style={{display:"flex",gap:"0.6rem",marginTop:"0.3rem"}}>
          <BtnOutline style={{flex:1}}>Back</BtnOutline>
          <Btn style={{flex:1}}>Next →</Btn>
        </div>
      </div>
    )
  },
  {
    id: 3, name: "Sign Up", screen: "Screen 4", icon: "✍️",
    component: () => (
      <div style={{background:"#FAF5EF",height:"100%",padding:"3.5rem 1.6rem 2rem",display:"flex",flexDirection:"column",gap:"0.8rem",overflowY:"auto"}}>
        <div style={{fontFamily:"Georgia,serif",fontSize:"1.5rem",color:"#4A1942",fontWeight:600}}>Sign Up</div>
        <Field label="Email" value="jane@example.com" />
        <Field label="Password" value="••••••••" />
        <Field label="Confirm Password" value="••••••••" />
        <div style={{display:"flex",alignItems:"center",gap:"0.5rem",fontSize:"0.68rem",color:"#8C5C7E"}}>
          <div style={{width:14,height:14,borderRadius:3,background:"#7A9E8A",flexShrink:0}}></div>
          I agree to the terms &amp; conditions
        </div>
        <Btn>Register</Btn>
        <div style={{textAlign:"center",fontSize:"0.7rem",color:"#8C5C7E"}}>Already have an account? Sign In</div>
      </div>
    )
  },
  {
    id: 4, name: "Account Settings", screen: "Screen 5", icon: "⚙️",
    component: () => (
      <div style={{background:"#FAF5EF",height:"100%",padding:"3.5rem 1.4rem 2rem",display:"flex",flexDirection:"column",gap:"0.65rem",overflowY:"auto"}}>
        <div style={{fontFamily:"Georgia,serif",fontSize:"1.4rem",color:"#4A1942",fontWeight:600,marginBottom:"0.3rem"}}>Account Settings</div>
        {[
          {icon:"👤",title:"Profile",sub:"Name, email, address, photo"},
          {icon:"🔐",title:"Security & Privacy",sub:"Password, 2-step verification"},
          {icon:"👨‍👩‍👧",title:"User Authorization",sub:"Add family & close friends"},
          {icon:"🔔",title:"Notifications",sub:"Daily, weekly, monthly"},
        ].map((item,i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",gap:"0.8rem",background:"#fff",border:"1px solid rgba(210,160,140,0.25)",borderRadius:14,padding:"0.75rem 0.9rem"}}>
            <div style={{width:36,height:36,borderRadius:10,background:"rgba(74,25,66,0.08)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem"}}>{item.icon}</div>
            <div style={{flex:1}}>
              <div style={{fontSize:"0.78rem",fontWeight:600,color:"#4A1942"}}>{item.title}</div>
              <div style={{fontSize:"0.62rem",color:"#8C5C7E"}}>{item.sub}</div>
            </div>
            <div style={{color:"#8C5C7E",fontSize:"1rem"}}>›</div>
          </div>
        ))}
      </div>
    )
  },
  {
    id: 5, name: "Healthcare Portal", screen: "Screen 6", icon: "🏥",
    component: () => (
      <div style={{background:"#FAF5EF",height:"100%",padding:"3.5rem 1.4rem 2rem",display:"flex",flexDirection:"column",gap:"0.6rem",overflowY:"auto"}}>
        <div style={{fontFamily:"Georgia,serif",fontSize:"1.3rem",color:"#4A1942",fontWeight:600}}>Healthcare Portal</div>
        <div style={{fontSize:"0.72rem",color:"#8C5C7E",fontStyle:"italic",marginBottom:"0.3rem"}}>Select your healthcare provider</div>
        {["Emory University","Grady Memorial","Piedmont Hospital","Northside Hospital","University Hospital Augusta","NE Georgia Medical Center","Other"].map((p,i)=>(
          <div key={i} style={{background:"#fff",border:"1px solid rgba(210,160,140,0.25)",borderRadius:12,padding:"0.7rem 1rem",fontSize:"0.75rem",color:"#4A1942",fontWeight:500}}>🏥 &nbsp;{p}</div>
        ))}
      </div>
    )
  },
  {
    id: 6, name: "Forgot Password", screen: "Screen 7", icon: "🔑",
    component: () => (
      <div style={{background:"#FAF5EF",height:"100%",padding:"3.5rem 1.6rem 2rem",display:"flex",flexDirection:"column",gap:"0.9rem",alignItems:"stretch"}}>
        <div style={{textAlign:"center",fontSize:"2rem"}}>🔑</div>
        <div style={{fontFamily:"Georgia,serif",fontSize:"1.5rem",color:"#4A1942",fontWeight:600,textAlign:"center"}}>Forgot Password</div>
        <div style={{fontSize:"0.72rem",color:"#8C5C7E",textAlign:"center",lineHeight:1.6}}>Enter your email and we'll send a reset link</div>
        <Field label="Email Address" value="jane@example.com" />
        <Btn>Submit Reset Link</Btn>
      </div>
    )
  },
  {
    id: 7, name: "PEACE for Moms", screen: "Screen 8", icon: "🕊️",
    component: () => (
      <div style={{background:"#4A1942",height:"100%",padding:"3.5rem 1.5rem 2rem",display:"flex",flexDirection:"column",gap:"1rem"}}>
        <div style={{fontSize:"0.72rem",fontWeight:700,color:"#F2C4B5",letterSpacing:"0.1em",textTransform:"uppercase"}}>PEACE FOR MOMS</div>
        <div style={{fontFamily:"Georgia,serif",fontSize:"1.4rem",color:"#fff",fontStyle:"italic"}}>WHO WE ARE</div>
        <div style={{background:"rgba(255,255,255,0.08)",borderRadius:14,padding:"1rem",fontSize:"0.72rem",color:"rgba(255,255,255,0.75)",lineHeight:1.7}}>
          Connects Georgia healthcare professionals with psychiatrists specializing in perinatal mental health.<br/><br/>
          Consultations are free, confidential, and available within 30 minutes.
        </div>
        <div style={{display:"flex",gap:"0.6rem",marginTop:"auto"}}>
          <div style={{flex:1,background:"rgba(220,50,50,0.35)",color:"#fff",borderRadius:10,padding:"0.6rem",fontSize:"0.75rem",textAlign:"center"}}>Sign Out</div>
          <div style={{flex:1,background:"#7A9E8A",color:"#fff",borderRadius:10,padding:"0.6rem",fontSize:"0.75rem",textAlign:"center"}}>Continue →</div>
        </div>
      </div>
    )
  },
  {
    id: 8, name: "Main Menu", screen: "Screen 13", icon: "🏠",
    component: () => (
      <div style={{background:"#4A1942",height:"100%",padding:"3.5rem 1rem 1rem",overflowY:"auto"}}>
        <div style={{padding:"0 0.5rem 1rem"}}>
          <div style={{fontFamily:"Georgia,serif",fontSize:"1.3rem",color:"#fff",fontWeight:400,fontStyle:"italic"}}>Welcome, Let's Begin Healing 💗</div>
          <div style={{fontSize:"0.65rem",color:"rgba(255,255,255,0.45)",marginTop:"0.2rem"}}>PostPal · PEACE for Moms</div>
        </div>
        <div style={{height:1,background:"rgba(255,255,255,0.1)",margin:"0 0.5rem 0.8rem"}}></div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.65rem",padding:"0 0.5rem"}}>
          {[
            {icon:"📋",title:"Symptoms Assessment",desc:"EPDS screening"},
            {icon:"👩‍👩‍👧",title:"Mothers' Platform",desc:"Connect with others"},
            {icon:"🏥",title:"Connect to Provider",desc:"Book appointments"},
            {icon:"🎬",title:"Health Videos",desc:"Selfcare resources"},
            {icon:"📚",title:"Resources",desc:"Crisis & support"},
            {icon:"🆘",title:"Crisis Helpline",desc:"Immediate support",crisis:true},
          ].map((c,i)=>(
            <div key={i} style={{background:c.crisis?"rgba(255,50,100,0.18)":"rgba(255,255,255,0.09)",border:`1px solid ${c.crisis?"rgba(255,80,80,0.4)":"rgba(255,255,255,0.14)"}`,borderRadius:14,padding:"0.9rem 0.8rem"}}>
              <div style={{fontSize:"1.3rem",marginBottom:"0.3rem"}}>{c.icon}</div>
              <div style={{fontSize:"0.68rem",fontWeight:600,color:"#fff",lineHeight:1.3}}>{c.title}</div>
              <div style={{fontSize:"0.58rem",color:"rgba(255,255,255,0.45)",marginTop:"0.2rem"}}>{c.desc}</div>
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    id: 9, name: "EPDS Assessment", screen: "Screen 17", icon: "📋",
    component: () => (
      <div style={{background:"#F5EEE8",height:"100%",padding:"3.5rem 1.5rem 2rem",display:"flex",flexDirection:"column",gap:"0.7rem",overflowY:"auto"}}>
        <div style={{fontFamily:"Georgia,serif",fontSize:"1.25rem",color:"#4A1942",fontWeight:600}}>Symptoms Assessment</div>
        <div style={{fontSize:"0.67rem",color:"#8C5C7E"}}>Edinburgh Postnatal Depression Scale</div>
        <div style={{height:4,background:"rgba(210,160,140,0.25)",borderRadius:2}}>
          <div style={{height:"100%",width:"60%",background:"linear-gradient(90deg,#D4756A,#C9A96E)",borderRadius:2}}></div>
        </div>
        <div style={{fontSize:"0.67rem",fontStyle:"italic",color:"#8C5C7E"}}>Score 1–5 &nbsp;(1=Never · 5=Always)</div>
        {[
          "1. I have been able to laugh and see the funny side of things",
          "2. I have looked forward with enjoyment to things",
          "3. I have blamed myself unnecessarily when things went wrong",
        ].map((q,qi)=>(
          <div key={qi} style={{background:"#fff",borderRadius:12,padding:"0.85rem",borderLeft:"3px solid #F2C4B5",fontSize:"0.72rem",color:"#1E1A1E",lineHeight:1.5}}>
            {q}
            <div style={{display:"flex",gap:"0.4rem",marginTop:"0.5rem"}}>
              {[1,2,3,4,5].map(n=>(
                <div key={n} style={{width:26,height:26,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.6rem",fontWeight:600,background:n===(qi===0?3:qi===1?2:1)?"#D4756A":"#F5EEE8",border:`1.5px solid ${n===(qi===0?3:qi===1?2:1)?"#D4756A":"rgba(210,160,140,0.4)"}`,color:n===(qi===0?3:qi===1?2:1)?"#fff":"#8C5C7E"}}>{n}</div>
              ))}
            </div>
          </div>
        ))}
        <div style={{display:"flex",gap:"0.6rem",marginTop:"0.2rem"}}>
          <BtnOutline style={{flex:1}}>Back</BtnOutline>
          <Btn style={{flex:1}}>Calculate</Btn>
        </div>
      </div>
    )
  },
  {
    id: 10, name: "Assessment Results", screen: "Screen 18", icon: "📊",
    component: () => (
      <div style={{background:"linear-gradient(160deg,#4A1942,#8C5C7E)",height:"100%",padding:"3.5rem 1.5rem 2rem",display:"flex",flexDirection:"column",alignItems:"center",gap:"0.9rem",overflowY:"auto"}}>
        <div style={{fontSize:"0.7rem",fontWeight:600,letterSpacing:"0.12em",textTransform:"uppercase",color:"rgba(255,255,255,0.5)"}}>Assessment Results</div>
        <div style={{width:90,height:90,borderRadius:"50%",border:"4px solid rgba(255,255,255,0.15)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",boxShadow:"0 0 0 4px rgba(201,169,110,0.4)"}}>
          <div style={{fontFamily:"Georgia,serif",fontSize:"1.8rem",color:"#fff",lineHeight:1}}>14</div>
          <div style={{fontSize:"0.52rem",color:"rgba(255,255,255,0.55)",letterSpacing:"0.1em"}}>/50</div>
        </div>
        <div style={{background:"rgba(255,255,255,0.15)",border:"1px solid rgba(255,255,255,0.25)",borderRadius:10,padding:"0.55rem 1.1rem",fontSize:"0.74rem",color:"#fff",fontWeight:500}}>⚠️ &nbsp;Moderate Risk Detected</div>
        <div style={{fontSize:"0.7rem",color:"rgba(255,255,255,0.6)",textAlign:"center",lineHeight:1.6}}>Your score suggests possible PPD symptoms. Please consult a healthcare provider soon.</div>
        <div style={{width:"100%",display:"flex",flexDirection:"column",gap:"0.55rem"}}>
          {[
            {label:"📧 Email Results to Provider",primary:true},
            {label:"🏥 Connect to Healthcare Provider",primary:false},
            {label:"📚 View Resources",primary:false},
            {label:"🔄 Take Another Assessment",primary:false},
          ].map((b,i)=>(
            <div key={i} style={{borderRadius:10,padding:"0.65rem",fontSize:"0.72rem",fontWeight:500,textAlign:"center",background:b.primary?"#C9A96E":"rgba(255,255,255,0.12)",color:b.primary?"#1E1A1E":"#fff",border:b.primary?"none":"1px solid rgba(255,255,255,0.2)"}}>
              {b.label}
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    id: 11, name: "Book Appointment", screen: "Screen 15", icon: "📅",
    component: () => (
      <div style={{background:"#F5EEE8",height:"100%",padding:"3.5rem 1.5rem 2rem",display:"flex",flexDirection:"column",gap:"0.8rem",overflowY:"auto"}}>
        <div style={{fontFamily:"Georgia,serif",fontSize:"1.3rem",color:"#4A1942",fontWeight:600}}>Book Appointment</div>
        <div style={{fontSize:"0.7rem",fontStyle:"italic",color:"#8C5C7E"}}>Let's connect with your doctor</div>
        <div style={{display:"flex",gap:"0.8rem",alignItems:"center",background:"#fff",borderRadius:14,padding:"0.9rem",border:"1px solid rgba(210,160,140,0.25)"}}>
          <div style={{width:48,height:48,borderRadius:"50%",background:"linear-gradient(135deg,#F2C4B5,#8C5C7E)",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem"}}>👩‍⚕️</div>
          <div>
            <div style={{fontSize:"0.78rem",fontWeight:600,color:"#4A1942"}}>Dr. Uroos Fatima</div>
            <div style={{fontSize:"0.64rem",color:"#8C5C7E",marginTop:"0.1rem"}}>Psychiatrist (MBBS, MD)<br/>Emory Hospital</div>
          </div>
        </div>
        <div style={{fontSize:"0.7rem",fontWeight:500,color:"#4A1942"}}>Select Date</div>
        <div style={{display:"flex",gap:"0.5rem"}}>
          {["Jun 3","Jun 5","Jun 7"].map((d,i)=>(
            <div key={i} style={{flex:1,background:i===1?"rgba(212,117,106,0.08)":"#fff",border:`1.5px solid ${i===1?"#D4756A":"rgba(210,160,140,0.3)"}`,borderRadius:10,padding:"0.55rem",textAlign:"center",fontSize:"0.7rem",color:"#4A1942",fontWeight:500}}>{d}</div>
          ))}
        </div>
        <div style={{fontSize:"0.7rem",fontWeight:500,color:"#4A1942"}}>Select Time</div>
        <div style={{display:"flex",gap:"0.5rem"}}>
          {["10:00 AM","2:00 PM","4:30 PM"].map((t,i)=>(
            <div key={i} style={{flex:1,background:i===0?"rgba(212,117,106,0.08)":"#fff",border:`1.5px solid ${i===0?"#D4756A":"rgba(210,160,140,0.3)"}`,borderRadius:10,padding:"0.55rem",textAlign:"center",fontSize:"0.68rem",color:"#4A1942",fontWeight:500}}>{t}</div>
          ))}
        </div>
        <Btn>Book Appointment</Btn>
      </div>
    )
  },
  {
    id: 12, name: "Resources", screen: "Screen 14", icon: "📚",
    component: () => (
      <div style={{background:"#FAF6F0",height:"100%",padding:"3.5rem 1.5rem 2rem",display:"flex",flexDirection:"column",gap:"0.65rem",overflowY:"auto"}}>
        <div style={{fontFamily:"Georgia,serif",fontSize:"1.3rem",color:"#4A1942",fontWeight:600,marginBottom:"0.2rem"}}>Resources</div>
        {[
          {title:"🆘 Crisis Text Line",body:"Text HOME to 741741 · Available 24/7"},
          {title:"📞 Georgia Crisis & Access Line",body:"1-800-715-4225 · or MyGCAL App"},
          {title:"👩‍👧 Peer Support Groups (GA)",body:"Pickles & Ice Cream GA · hmhbga.org"},
          {title:"🌙 Late-Night Mommy Chat",body:"Every 3rd Thursday · 8:00 PM EST"},
          {title:"📬 Kim Roberts, MMH Coordinator",body:"kimberly.roberts@hmhbga.org · 678-302-4006"},
        ].map((r,i)=>(
          <div key={i} style={{background:"#fff",borderRadius:12,padding:"0.8rem",borderLeft:"3px solid #7A9E8A"}}>
            <div style={{fontSize:"0.74rem",fontWeight:600,color:"#4A1942"}}>{r.title}</div>
            <div style={{fontSize:"0.65rem",color:"#5E4050",marginTop:"0.25rem",lineHeight:1.5}}>{r.body}</div>
          </div>
        ))}
      </div>
    )
  },
  {
    id: 13, name: "Crisis Help", screen: "Screen 20", icon: "🆘",
    component: () => (
      <div style={{background:"linear-gradient(160deg,#2A0A28,#6B2040)",height:"100%",padding:"3.5rem 1.5rem 2rem",display:"flex",flexDirection:"column",gap:"0.8rem",overflowY:"auto"}}>
        <div style={{fontFamily:"Georgia,serif",fontSize:"1.5rem",color:"#fff",fontWeight:400}}>Crisis Help</div>
        {[
          {title:"🏛️ Georgia Crisis & Access Line",body:"Call 1-800-715-4225 or download MyGCAL app to text or chat"},
          {title:"🌿 National Suicide Prevention",body:"Call 988 or 1-800-273-8255"},
          {title:"📱 National Crisis Text Line",body:"Text HOME to 741741 — free, confidential, 24/7"},
        ].map((c,i)=>(
          <div key={i} style={{background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.18)",borderRadius:12,padding:"0.9rem"}}>
            <div style={{fontSize:"0.74rem",fontWeight:600,color:"#fff"}}>{c.title}</div>
            <div style={{fontSize:"0.66rem",color:"rgba(255,255,255,0.6)",marginTop:"0.3rem",lineHeight:1.5}}>{c.body}</div>
          </div>
        ))}
        <div style={{background:"#D4756A",color:"#fff",borderRadius:12,padding:"0.8rem",fontSize:"0.82rem",fontWeight:600,textAlign:"center",marginTop:"0.3rem"}}>📞 &nbsp;Call Emergency Services</div>
      </div>
    )
  },
  {
    id: 14, name: "Selfcare Videos", screen: "Screen 19", icon: "🎬",
    component: () => (
      <div style={{background:"#F5EEE8",height:"100%",padding:"3.5rem 1.5rem 2rem",display:"flex",flexDirection:"column",gap:"0.75rem",overflowY:"auto"}}>
        <div style={{fontFamily:"Georgia,serif",fontSize:"1.3rem",color:"#4A1942",fontWeight:600}}>Selfcare Resources</div>
        <div style={{background:"linear-gradient(135deg,#4A1942,#8C5C7E)",borderRadius:14,height:80,display:"flex",alignItems:"center",justifyContent:"center"}}>
          <div style={{width:36,height:36,borderRadius:"50%",background:"rgba(255,255,255,0.25)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem",color:"#fff"}}>▶</div>
        </div>
        <div style={{fontSize:"0.74rem",fontWeight:600,color:"#4A1942"}}>Postpartum Exercises</div>
        <div style={{fontSize:"0.66rem",color:"#8C5C7E"}}>Gentle recovery workouts for new mothers</div>
        <div style={{background:"linear-gradient(135deg,#7A9E8A,#3A7A5E)",borderRadius:14,height:80,display:"flex",alignItems:"center",justifyContent:"center"}}>
          <div style={{width:36,height:36,borderRadius:"50%",background:"rgba(255,255,255,0.25)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem",color:"#fff"}}>▶</div>
        </div>
        <div style={{fontSize:"0.74rem",fontWeight:600,color:"#4A1942"}}>Meditation & Mindfulness</div>
        <div style={{fontSize:"0.66rem",color:"#8C5C7E"}}>Calming techniques for postpartum anxiety</div>
        <BtnOutline style={{marginTop:"0.3rem",textAlign:"center"}}>← Back</BtnOutline>
      </div>
    )
  },
  {
    id: 15, name: "Mothers' Platform", screen: "Screen 22", icon: "👩‍👩‍👧",
    component: () => (
      <div style={{background:"#FAF6F0",height:"100%",padding:"3.5rem 1.2rem 2rem",display:"flex",flexDirection:"column",gap:"0.65rem",overflowY:"auto"}}>
        <div style={{fontFamily:"Georgia,serif",fontSize:"1.3rem",color:"#4A1942",fontWeight:600}}>Mothers' Platform</div>
        <SectionTag>Friends</SectionTag>
        {[{name:"Daisy M.",status:"● Online"},{name:"Sarah K.",status:"● Online"}].map((m,i)=>(
          <MomRow key={i} {...m} btns={["Chat","Unfollow"]} />
        ))}
        <SectionTag>New Connections</SectionTag>
        {[{name:"Maria T.",status:"New mom · 6 wks postpartum"}].map((m,i)=>(
          <MomRow key={i} {...m} btns={["Connect"]} connect />
        ))}
      </div>
    )
  },
  {
    id: 16, name: "Moms Chat", screen: "Screen 24", icon: "💬",
    component: () => (
      <div style={{background:"#F5EEE8",height:"100%",padding:"3.5rem 1.3rem 1.5rem",display:"flex",flexDirection:"column",gap:"0.7rem"}}>
        <div style={{display:"flex",alignItems:"center",gap:"0.8rem"}}>
          <div style={{width:40,height:40,borderRadius:"50%",background:"linear-gradient(135deg,#D4756A,#8C5C7E)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontFamily:"Georgia,serif",fontSize:"1rem"}}>D</div>
          <div><div style={{fontSize:"0.76rem",fontWeight:600,color:"#4A1942"}}>Daisy M.</div><div style={{fontSize:"0.6rem",color:"#7A9E8A"}}>● Active now</div></div>
        </div>
        <div style={{flex:1,background:"#fff",borderRadius:14,padding:"0.8rem",display:"flex",flexDirection:"column",gap:"0.6rem",border:"1px solid rgba(210,160,140,0.25)",overflowY:"auto"}}>
          <Bubble left>Hey! How are you feeling today? 💗</Bubble>
          <Bubble>A little better, thanks for asking!</Bubble>
          <Bubble left>That's great progress! 🌸</Bubble>
          <Bubble>Did you try the meditation video?</Bubble>
          <Bubble left>Yes! It really helped 😊</Bubble>
        </div>
        <div style={{display:"flex",gap:"0.5rem",alignItems:"center",background:"#fff",border:"1.5px solid rgba(210,160,140,0.3)",borderRadius:12,padding:"0.5rem 0.8rem"}}>
          <div style={{flex:1,fontSize:"0.7rem",color:"#8C5C7E"}}>Type a message…</div>
          <div style={{background:"#4A1942",color:"#fff",borderRadius:8,padding:"0.3rem 0.7rem",fontSize:"0.68rem",fontWeight:600}}>Send</div>
        </div>
      </div>
    )
  },
  {
    id: 17, name: "Mother Profile", screen: "Screen 21", icon: "🌸",
    component: () => (
      <div style={{background:"#FAF6F0",height:"100%",padding:"3.5rem 1.4rem 2rem",display:"flex",flexDirection:"column",gap:"0.75rem",overflowY:"auto"}}>
        <div style={{textAlign:"center"}}>
          <div style={{width:68,height:68,borderRadius:"50%",background:"linear-gradient(135deg,#F2C4B5,#8C5C7E)",margin:"0 auto 0.6rem",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.6rem"}}>🌸</div>
          <div style={{fontFamily:"Georgia,serif",fontSize:"1.3rem",color:"#4A1942",fontWeight:600}}>Welcome, Daisy</div>
        </div>
        <div style={{background:"#fff",borderRadius:14,padding:"1rem",border:"1px solid rgba(210,160,140,0.25)",fontSize:"0.73rem",color:"#5E4050",lineHeight:1.65}}>
          I am Daisy, a new mum. I love to dance, cook and watch movies. I am an extrovert and very lively person, ready to learn from new mums. 💗
        </div>
        <div style={{display:"flex",gap:"0.5rem",flexWrap:"wrap"}}>
          {[{label:"All Contacts",bg:"rgba(212,117,106,0.1)"},{label:"Requests",bg:"rgba(201,169,110,0.1)"},{label:"Following",bg:"rgba(122,158,138,0.1)"},{label:"Settings",bg:"#F5EEE8"}].map((t,i)=>(
            <div key={i} style={{flex:"1 1 40%",background:t.bg,borderRadius:8,padding:"0.5rem",textAlign:"center",fontSize:"0.66rem",fontWeight:600,color:"#4A1942"}}>{t.label}</div>
          ))}
        </div>
      </div>
    )
  },
  {
    id: 18, name: "Verification Code", screen: "Screen 10", icon: "📩",
    component: () => (
      <div style={{background:"#FAF5EF",height:"100%",padding:"3.5rem 1.6rem 2rem",display:"flex",flexDirection:"column",gap:"0.9rem",alignItems:"stretch"}}>
        <div style={{textAlign:"center",fontSize:"2rem"}}>📩</div>
        <div style={{fontFamily:"Georgia,serif",fontSize:"1.5rem",color:"#4A1942",fontWeight:600,textAlign:"center"}}>Verification Code</div>
        <div style={{fontSize:"0.72rem",color:"#8C5C7E",textAlign:"center",lineHeight:1.6}}>Enter the code we sent to your email address</div>
        <div style={{display:"flex",gap:"0.6rem",justifyContent:"center",margin:"0.5rem 0"}}>
          {["4","7","_","_"].map((d,i)=>(
            <div key={i} style={{width:52,height:52,background:"#fff",border:`2px solid ${i<2?"#D4756A":"rgba(210,160,140,0.3)"}`,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.1rem",fontWeight:600,color:i<2?"#4A1942":"#8C5C7E"}}>{d}</div>
          ))}
        </div>
        <Btn>Submit</Btn>
        <div style={{textAlign:"center",fontSize:"0.7rem",color:"#8C5C7E"}}>Resend Code</div>
      </div>
    )
  },
  {
    id: 19, name: "Reset Password", screen: "Screens 11/12", icon: "✅",
    component: () => (
      <div style={{background:"#FAF5EF",height:"100%",padding:"3.5rem 1.6rem 2rem",display:"flex",flexDirection:"column",gap:"0.9rem"}}>
        <div style={{textAlign:"center",fontSize:"2rem"}}>✅</div>
        <div style={{fontFamily:"Georgia,serif",fontSize:"1.5rem",color:"#4A1942",fontWeight:600,textAlign:"center"}}>Create Password</div>
        <div style={{fontSize:"0.72rem",color:"#8C5C7E",textAlign:"center",fontStyle:"italic",lineHeight:1.5}}>Create your new password to login</div>
        <Field label="New Password" value="••••••••" />
        <Field label="Confirm Password" value="••••••••" />
        <Btn>Submit</Btn>
        <div style={{textAlign:"center",fontSize:"0.72rem",color:"#7A9E8A",marginTop:"0.3rem"}}>🔒 Password Changed Successfully!</div>
      </div>
    )
  },
];

// Reusable mini components
function Field({label,value,active}){
  return (
    <div>
      <div style={{fontSize:"0.7rem",fontWeight:500,color:"#4A1942",marginBottom:"0.15rem"}}>{label}</div>
      <div style={{background:"#fff",border:`1.5px solid ${active?"#D4756A":"rgba(210,160,140,0.35)"}`,borderRadius:10,padding:"0.6rem 0.9rem",fontSize:"0.76rem",color:"#1E1A1E"}}>{value}</div>
    </div>
  );
}
function Btn({children,style={}}){
  return <div style={{background:"#4A1942",color:"#fff",borderRadius:10,padding:"0.7rem",fontSize:"0.82rem",fontWeight:500,textAlign:"center",...style}}>{children}</div>;
}
function BtnOutline({children,style={}}){
  return <div style={{border:"1.5px solid rgba(74,25,66,0.3)",color:"#4A1942",borderRadius:10,padding:"0.65rem",fontSize:"0.78rem",textAlign:"center",...style}}>{children}</div>;
}
function SectionTag({children}){
  return <div style={{fontSize:"0.66rem",fontWeight:600,color:"#8C5C7E",letterSpacing:"0.08em",textTransform:"uppercase",marginTop:"0.2rem"}}>{children}</div>;
}
function MomRow({name,status,btns,connect}){
  return (
    <div style={{display:"flex",alignItems:"center",gap:"0.7rem",padding:"0.6rem",background:"#fff",borderRadius:12,border:"1px solid rgba(210,160,140,0.25)"}}>
      <div style={{width:40,height:40,borderRadius:"50%",background:"linear-gradient(135deg,#F2C4B5,#8C5C7E)",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontFamily:"Georgia,serif",fontSize:"0.9rem"}}>{name[0]}</div>
      <div style={{flex:1}}><div style={{fontSize:"0.74rem",fontWeight:600,color:"#4A1942"}}>{name}</div><div style={{fontSize:"0.6rem",color:"#7A9E8A"}}>{status}</div></div>
      <div style={{display:"flex",gap:"0.35rem"}}>
        {btns.map((b,i)=>(
          <div key={i} style={{fontSize:"0.6rem",padding:"0.25rem 0.55rem",borderRadius:"0.5rem",fontWeight:500,background:b==="Chat"||b==="Connect"?"#4A1942":b==="Unfollow"?"#F5EEE8":"#F5EEE8",color:b==="Chat"||b==="Connect"?"#fff":"#8C5C7E",border:b==="Unfollow"||b==="Disregard"?"1px solid rgba(210,160,140,0.3)":"none"}}>{b}</div>
        ))}
      </div>
    </div>
  );
}
function Bubble({children,left}){
  return (
    <div style={{alignSelf:left?"flex-start":"flex-end",background:left?"#F5EEE8":"#4A1942",borderRadius:left?"12px 12px 12px 3px":"12px 12px 3px 12px",padding:"0.5rem 0.8rem",fontSize:"0.7rem",color:left?"#1E1A1E":"#fff",maxWidth:"75%"}}>
      {children}
    </div>
  );
}

export default function PostPalShowcase() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState(1);

  const goTo = (n) => {
    if (animating) return;
    setDirection(n > current ? 1 : -1);
    setAnimating(true);
    setTimeout(() => { setCurrent((n + screens.length) % screens.length); setAnimating(false); }, 250);
  };

  useEffect(() => {
    const t = setInterval(() => goTo(current + 1), 4500);
    return () => clearInterval(t);
  }, [current]);

  const S = screens[current].component;

  return (
    <div style={{fontFamily:"'Outfit',sans-serif",background:"#FAF6F0",minHeight:"100vh",display:"flex",flexDirection:"column"}}>

      {/* Header */}
      <div style={{background:"rgba(250,246,240,0.95)",backdropFilter:"blur(12px)",padding:"1rem 2rem",display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:"1px solid rgba(210,160,140,0.2)",position:"sticky",top:0,zIndex:100}}>
        <div style={{fontFamily:"Georgia,serif",fontSize:"1.4rem",color:"#4A1942",fontWeight:600}}>Post<span style={{color:"#D4756A",fontStyle:"italic"}}>Pal</span></div>
        <div style={{display:"flex",gap:"0.8rem",flexWrap:"wrap"}}>
          <a href="https://www.figma.com/proto/n5i2xSuQ39OiVyyElcPYNF/Untitled?node-id=1-2112&starting-point-node-id=1%3A2112&t=8n07hoEWp9pglbHX-1" target="_blank" rel="noreferrer" style={{background:"#4A1942",color:"#fff",padding:"0.45rem 1rem",borderRadius:"2rem",fontSize:"0.75rem",fontWeight:500,textDecoration:"none"}}>🎨 Figma</a>
          <a href="https://ai2.appinventor.mit.edu/#5228152822300672" target="_blank" rel="noreferrer" style={{background:"rgba(74,25,66,0.1)",color:"#4A1942",padding:"0.45rem 1rem",borderRadius:"2rem",fontSize:"0.75rem",fontWeight:500,textDecoration:"none"}}>📱 MIT App</a>
        </div>
      </div>

      {/* Hero */}
      <div style={{padding:"3rem 2rem 2rem",display:"flex",flexDirection:"column",gap:"0.6rem",alignItems:"center",textAlign:"center"}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:"0.5rem",background:"rgba(74,25,66,0.08)",border:"1px solid rgba(74,25,66,0.15)",color:"#4A1942",padding:"0.35rem 0.9rem",borderRadius:"2rem",fontSize:"0.68rem",fontWeight:600,letterSpacing:"0.12em",textTransform:"uppercase"}}>
          <span style={{width:6,height:6,borderRadius:"50%",background:"#7A9E8A",display:"inline-block"}}></span>
          MIT App Inventor · Flutter · Firebase
        </div>
        <h1 style={{fontFamily:"Georgia,serif",fontSize:"clamp(2rem,5vw,3rem)",color:"#4A1942",fontWeight:300,lineHeight:1.15,margin:0}}>
          Healing starts with<br/><em style={{color:"#D4756A"}}>understanding</em> yourself
        </h1>
        <p style={{color:"#5E4050",fontSize:"0.9rem",lineHeight:1.7,maxWidth:540,fontWeight:300,margin:0}}>
          PostPal combines EPDS psychological screening with Bluetooth HR monitoring to detect postpartum depression early — connecting mothers with the care they deserve.
        </p>
      </div>

      {/* Phone Showcase */}
      <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"1rem 1rem 2.5rem",gap:"1.5rem"}}>

        {/* Screen label */}
        <div style={{background:"#4A1942",color:"#fff",padding:"0.3rem 1.2rem",borderRadius:"2rem",fontSize:"0.72rem",fontWeight:500,letterSpacing:"0.06em",boxShadow:"0 4px 14px rgba(74,25,66,0.3)"}}>
          {screens[current].icon} &nbsp;{screens[current].name} &nbsp;·&nbsp; <span style={{opacity:0.6}}>{screens[current].screen}</span>
        </div>

        {/* Phone */}
        <div style={{width:260,height:520,background:"#4A1942",borderRadius:42,boxShadow:"0 40px 90px rgba(74,25,66,0.4), 0 0 0 8px rgba(242,196,181,0.3)",position:"relative",overflow:"hidden",flexShrink:0}}>
          {/* Notch */}
          <div style={{position:"absolute",top:12,left:"50%",transform:"translateX(-50%)",width:80,height:22,background:"rgba(0,0,0,0.6)",borderRadius:11,zIndex:20}}></div>
          {/* Screen */}
          <div style={{position:"absolute",inset:0,borderRadius:42,overflow:"hidden",opacity:animating?0:1,transform:animating?`translateX(${direction*20}px)`:"translateX(0)",transition:"opacity 0.25s ease, transform 0.25s ease"}}>
            <S />
          </div>
        </div>

        {/* Controls */}
        <div style={{display:"flex",alignItems:"center",gap:"0.8rem"}}>
          <button onClick={()=>goTo(current-1)} style={{width:36,height:36,borderRadius:"50%",background:"#fff",border:"1.5px solid rgba(210,160,140,0.4)",cursor:"pointer",fontSize:"1.1rem",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 3px 10px rgba(74,25,66,0.1)"}}>‹</button>
          <div style={{display:"flex",gap:"0.35rem",alignItems:"center"}}>
            {screens.map((_,i)=>(
              <div key={i} onClick={()=>goTo(i)} style={{height:6,width:i===current?18:6,borderRadius:3,background:i===current?"#D4756A":"rgba(210,160,140,0.4)",transition:"all 0.3s",cursor:"pointer"}}></div>
            ))}
          </div>
          <button onClick={()=>goTo(current+1)} style={{width:36,height:36,borderRadius:"50%",background:"#fff",border:"1.5px solid rgba(210,160,140,0.4)",cursor:"pointer",fontSize:"1.1rem",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 3px 10px rgba(74,25,66,0.1)"}}>›</button>
        </div>
      </div>

      {/* All Screens Grid */}
      <div style={{padding:"2rem",background:"#F5EEE8"}}>
        <div style={{fontSize:"0.7rem",fontWeight:600,letterSpacing:"0.15em",textTransform:"uppercase",color:"#D4756A",marginBottom:"0.6rem"}}>All 24 App Screens</div>
        <h2 style={{fontFamily:"Georgia,serif",fontSize:"1.6rem",color:"#4A1942",fontWeight:300,marginBottom:"1.5rem"}}>Tap any screen to preview</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(100px,1fr))",gap:"0.7rem"}}>
          {screens.map((s,i)=>(
            <div key={i} onClick={()=>{goTo(i);window.scrollTo({top:0,behavior:'smooth'});}} style={{background:"#fff",border:`1.5px solid ${i===current?"#D4756A":"rgba(210,160,140,0.25)"}`,borderRadius:14,padding:"0.8rem 0.6rem",textAlign:"center",cursor:"pointer",transition:"all 0.2s",boxShadow:i===current?"0 4px 16px rgba(212,117,106,0.2)":"none"}}>
              <div style={{fontSize:"1.3rem",marginBottom:"0.3rem"}}>{s.icon}</div>
              <div style={{fontSize:"0.62rem",fontWeight:600,color:"#4A1942",lineHeight:1.3}}>{s.name}</div>
              <div style={{fontSize:"0.56rem",color:"#8C5C7E",marginTop:"0.15rem"}}>{s.screen}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div style={{padding:"2.5rem 2rem",background:"#4A1942"}}>
        <div style={{fontSize:"0.7rem",fontWeight:600,letterSpacing:"0.15em",textTransform:"uppercase",color:"#F2C4B5",marginBottom:"0.6rem"}}>Core Features</div>
        <h2 style={{fontFamily:"Georgia,serif",fontSize:"1.6rem",color:"#fff",fontWeight:300,marginBottom:"1.5rem"}}>Everything a New Mother Needs</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))",gap:"0.8rem"}}>
          {[
            {icon:"📋",title:"EPDS Screening",desc:"10-question validated depression scale with risk scoring"},
            {icon:"🏥",title:"Healthcare Connect",desc:"Book appointments with Dr. Uroos Fatima at Emory"},
            {icon:"👩‍👩‍👧",title:"Mothers' Platform",desc:"Peer community, chat & social connections"},
            {icon:"🆘",title:"Crisis Resources",desc:"GCAL, 988 Lifeline, Crisis Text Line integrated"},
            {icon:"🎬",title:"Selfcare Videos",desc:"Postpartum exercises & guided meditation"},
            {icon:"📧",title:"Results Sharing",desc:"Email EPDS results directly to your provider"},
          ].map((f,i)=>(
            <div key={i} style={{background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.12)",borderRadius:16,padding:"1rem"}}>
              <div style={{fontSize:"1.3rem",marginBottom:"0.5rem"}}>{f.icon}</div>
              <div style={{fontSize:"0.76rem",fontWeight:600,color:"#fff",marginBottom:"0.3rem"}}>{f.title}</div>
              <div style={{fontSize:"0.67rem",color:"rgba(255,255,255,0.5)",lineHeight:1.5}}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div style={{padding:"2rem",background:"#1E1A1E"}}>
        <div style={{fontSize:"0.7rem",fontWeight:600,letterSpacing:"0.15em",textTransform:"uppercase",color:"#F2C4B5",marginBottom:"0.6rem"}}>Tech Stack</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:"0.6rem"}}>
          {["MIT App Inventor","Flutter","Dart","Firebase","Firestore","Bluetooth LE","EPDS Scale","Figma","Georgia Tech","PEACE for Moms","Emory University"].map((t,i)=>(
            <div key={i} style={{background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.13)",color:"rgba(255,255,255,0.7)",padding:"0.4rem 0.9rem",borderRadius:"2rem",fontSize:"0.74rem"}}>{t}</div>
          ))}
        </div>
      </div>

      {/* Links */}
      <div style={{padding:"2rem",background:"#D4756A",display:"flex",flexWrap:"wrap",gap:"1rem",justifyContent:"space-between",alignItems:"center"}}>
        <div style={{fontFamily:"Georgia,serif",fontSize:"1.4rem",color:"#fff",fontWeight:300}}>Explore the Project</div>
        <div style={{display:"flex",gap:"0.7rem",flexWrap:"wrap"}}>
          <a href="https://www.figma.com/proto/n5i2xSuQ39OiVyyElcPYNF/Untitled?node-id=1-2112&starting-point-node-id=1%3A2112&t=8n07hoEWp9pglbHX-1" target="_blank" rel="noreferrer" style={{background:"rgba(255,255,255,0.2)",border:"1px solid rgba(255,255,255,0.4)",color:"#fff",padding:"0.55rem 1.1rem",borderRadius:"2rem",fontSize:"0.78rem",fontWeight:500,textDecoration:"none"}}>🎨 Figma Prototype</a>
          <a href="https://ai2.appinventor.mit.edu/#5228152822300672" target="_blank" rel="noreferrer" style={{background:"rgba(255,255,255,0.2)",border:"1px solid rgba(255,255,255,0.4)",color:"#fff",padding:"0.55rem 1.1rem",borderRadius:"2rem",fontSize:"0.78rem",fontWeight:500,textDecoration:"none"}}>📱 MIT App Inventor</a>
          <a href="https://github.com/" target="_blank" rel="noreferrer" style={{background:"rgba(255,255,255,0.2)",border:"1px solid rgba(255,255,255,0.4)",color:"#fff",padding:"0.55rem 1.1rem",borderRadius:"2rem",fontSize:"0.78rem",fontWeight:500,textDecoration:"none"}}>⬡ GitHub</a>
        </div>
      </div>

      {/* Footer */}
      <div style={{padding:"1.5rem 2rem",background:"#1E1A1E",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"0.5rem"}}>
        <div style={{fontFamily:"Georgia,serif",color:"#fff",fontSize:"1.1rem"}}>Post<span style={{color:"#F2C4B5",fontStyle:"italic"}}>Pal</span></div>
        <div style={{fontSize:"0.72rem",color:"rgba(255,255,255,0.38)"}}>Built by Audrey Tetteh · Georgia Tech BME · PEACE for Moms</div>
      </div>
    </div>
  );
}
