import React, { useState, useEffect } from "react";

function Login({ setIsLoggedIn, setCurrentUser }) {
  const [mode, setMode] = useState("login"); // login | register
  const [step, setStep] = useState(1); // register step 1 or 2
  const [animIn, setAnimIn] = useState(true);

  // Login fields
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [showLoginPass, setShowLoginPass] = useState(false);

  // Register fields
  const [regEmail, setRegEmail] = useState("");
  const [regFullName, setRegFullName] = useState("");
  const [regUsername, setRegUsername] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regDOB, setRegDOB] = useState({ month: "", day: "", year: "" });
  const [regGender, setRegGender] = useState("");
  const [regError, setRegError] = useState("");
  const [showRegPass, setShowRegPass] = useState(false);
  const [pwStrength, setPwStrength] = useState(0);

  // Stored accounts
  const [accounts, setAccounts] = useState(() => {
    try { return JSON.parse(localStorage.getItem("ig_accounts") || "[]"); } catch { return []; }
  });

  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const days = Array.from({length:31},(_,i)=>i+1);
  const years = Array.from({length:100},(_,i)=>new Date().getFullYear()-i);

  const switchMode = (m) => {
    setAnimIn(false);
    setTimeout(() => { setMode(m); setStep(1); setLoginError(""); setRegError(""); setAnimIn(true); }, 250);
  };

  const calcStrength = (pw) => {
    let s = 0;
    if (pw.length >= 8) s++;
    if (/[A-Z]/.test(pw)) s++;
    if (/[0-9]/.test(pw)) s++;
    if (/[^A-Za-z0-9]/.test(pw)) s++;
    return s;
  };

  const handleLogin = () => {
    setLoginError("");
    if (!loginEmail || !loginPassword) return setLoginError("Please fill in all fields.");
    const found = accounts.find(a => (a.email === loginEmail || a.username === loginEmail) && a.password === loginPassword);
    if (!found) return setLoginError("Incorrect username or password.");
    setCurrentUser(found);
    setIsLoggedIn(true);
  };

  const handleRegNext = () => {
    setRegError("");
    if (!regEmail) return setRegError("Enter your email address.");
    if (!/\S+@\S+\.\S+/.test(regEmail)) return setRegError("Enter a valid email address.");
    if (!regFullName) return setRegError("Enter your full name.");
    if (!regUsername) return setRegError("Enter a username.");
    if (regUsername.length < 3) return setRegError("Username must be at least 3 characters.");
    if (accounts.find(a => a.username === regUsername)) return setRegError("Username already taken.");
    if (!regPassword || regPassword.length < 6) return setRegError("Password must be at least 6 characters.");
    setStep(2);
  };

  const handleRegister = () => {
    setRegError("");
    if (!regDOB.month || !regDOB.day || !regDOB.year) return setRegError("Enter your date of birth.");
    if (!regGender) return setRegError("Select your gender.");
    const newUser = {
      email: regEmail, fullName: regFullName,
      username: regUsername, password: regPassword,
      dob: regDOB, gender: regGender,
      avatar: `https://i.pravatar.cc/150?u=${regUsername}`,
    };
    const updated = [...accounts, newUser];
    setAccounts(updated);
    localStorage.setItem("ig_accounts", JSON.stringify(updated));
    switchMode("login");
    setLoginEmail(regEmail);
    setTimeout(() => alert("Account created! Please log in."), 300);
  };

  const strengthColors = ["#ff4444","#ff8800","#ffcc00","#44cc44"];
  const strengthLabels = ["Weak","Fair","Good","Strong"];

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "linear-gradient(135deg, #833ab4 0%, #fd1d1d 40%, #fcb045 100%)",
      fontFamily: "'Segoe UI', sans-serif", position: "relative", overflow: "hidden",
    }}>
      {/* Background blobs */}
      <div style={{position:"absolute",width:"400px",height:"400px",borderRadius:"50%",background:"rgba(255,255,255,0.08)",top:"-100px",left:"-100px",filter:"blur(40px)"}}/>
      <div style={{position:"absolute",width:"300px",height:"300px",borderRadius:"50%",background:"rgba(255,255,255,0.06)",bottom:"-80px",right:"-80px",filter:"blur(30px)"}}/>

      <div style={{
        display:"flex", flexDirection:"column", alignItems:"center", gap:"12px",
        width:"100%", maxWidth:"400px", padding:"0 20px",
      }}>
        {/* Card */}
        <div style={{
          background:"white", borderRadius:"4px", padding:"40px 40px 28px",
          width:"100%", boxSizing:"border-box", border:"1px solid #dbdbdb",
          opacity: animIn ? 1 : 0, transform: animIn ? "translateY(0)" : "translateY(16px)",
          transition:"opacity 0.25s, transform 0.25s",
        }}>
          {/* Logo */}
          <div style={{textAlign:"center", marginBottom:"24px"}}>
            <h1 style={{
              fontFamily:"'Dancing Script', 'Brush Script MT', cursive",
              fontSize:"42px", margin:0, letterSpacing:"-1px",
              background:"linear-gradient(135deg,#833ab4,#fd1d1d,#fcb045)",
              WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
              backgroundClip:"text",
            }}>Instagram</h1>
            {mode === "register" && (
              <p style={{color:"#555", fontSize:"17px", fontWeight:600, marginTop:"8px", lineHeight:1.3}}>
                {step === 1 ? "Sign up to see photos and videos from your friends." : "Birthday & Gender"}
              </p>
            )}
          </div>

          {mode === "login" ? (
            <>
              <Input placeholder="Phone number, username, or email" value={loginEmail} onChange={setLoginEmail} />
              <PasswordInput placeholder="Password" value={loginPassword} onChange={setLoginPassword} show={showLoginPass} toggle={()=>setShowLoginPass(!showLoginPass)} />
              {loginError && <p style={{color:"#ed4956",fontSize:"13px",textAlign:"center",margin:"-4px 0 8px"}}>{loginError}</p>}
              <button onClick={handleLogin} style={btnStyle("#0095f6")}>Log In</button>
              <Divider />
              <div style={{textAlign:"center",marginTop:"12px"}}>
                <a href="#" style={{fontSize:"14px",color:"#385185",textDecoration:"none",fontWeight:600}}>Forgot password?</a>
              </div>
            </>
          ) : step === 1 ? (
            <>
              <Input placeholder="Mobile number or email" value={regEmail} onChange={setRegEmail} type="email" />
              <Input placeholder="Full Name" value={regFullName} onChange={setRegFullName} />
              <Input placeholder="Username" value={regUsername} onChange={(v)=>setRegUsername(v.toLowerCase().replace(/\s/g,""))} />
              <PasswordInput placeholder="Password" value={regPassword} onChange={(v)=>{setRegPassword(v);setPwStrength(calcStrength(v));}} show={showRegPass} toggle={()=>setShowRegPass(!showRegPass)} />
              {regPassword && (
                <div style={{marginBottom:"12px"}}>
                  <div style={{display:"flex",gap:"4px",marginBottom:"4px"}}>
                    {[0,1,2,3].map(i=>(
                      <div key={i} style={{flex:1,height:"3px",borderRadius:"2px",background:i<pwStrength?strengthColors[pwStrength-1]:"#dbdbdb",transition:"background 0.3s"}}/>
                    ))}
                  </div>
                  {pwStrength>0 && <p style={{fontSize:"12px",color:strengthColors[pwStrength-1],margin:0,textAlign:"right"}}>{strengthLabels[pwStrength-1]}</p>}
                </div>
              )}
              {regError && <p style={{color:"#ed4956",fontSize:"13px",textAlign:"center",margin:"-4px 0 8px"}}>{regError}</p>}
              <p style={{fontSize:"12px",color:"#8e8e8e",textAlign:"center",lineHeight:1.5,marginBottom:"16px"}}>
                People who use our service may have uploaded your contact information to Instagram.
                <a href="#" style={{color:"#385185",textDecoration:"none"}}> Learn More</a>
              </p>
              <p style={{fontSize:"12px",color:"#8e8e8e",textAlign:"center",lineHeight:1.5,marginBottom:"16px"}}>
                By signing up, you agree to our <a href="#" style={{color:"#385185",textDecoration:"none"}}>Terms</a>, <a href="#" style={{color:"#385185",textDecoration:"none"}}>Privacy Policy</a> and <a href="#" style={{color:"#385185",textDecoration:"none"}}>Cookies Policy</a>.
              </p>
              <button onClick={handleRegNext} style={btnStyle("#0095f6")}>Next</button>
            </>
          ) : (
            <>
              <p style={{fontSize:"13px",color:"#8e8e8e",textAlign:"center",marginBottom:"16px",lineHeight:1.5}}>
                Use your own birthday, even if this account is for a business, pet, or something else. No one will see this unless you choose to share it.
              </p>
              {/* DOB */}
              <div style={{display:"flex",gap:"8px",marginBottom:"12px"}}>
                <select value={regDOB.month} onChange={e=>setRegDOB({...regDOB,month:e.target.value})} style={selectStyle}>
                  <option value="">Month</option>
                  {months.map((m,i)=><option key={m} value={i+1}>{m}</option>)}
                </select>
                <select value={regDOB.day} onChange={e=>setRegDOB({...regDOB,day:e.target.value})} style={{...selectStyle,width:"80px"}}>
                  <option value="">Day</option>
                  {days.map(d=><option key={d} value={d}>{d}</option>)}
                </select>
                <select value={regDOB.year} onChange={e=>setRegDOB({...regDOB,year:e.target.value})} style={{...selectStyle,width:"90px"}}>
                  <option value="">Year</option>
                  {years.map(y=><option key={y} value={y}>{y}</option>)}
                </select>
              </div>
              {/* Gender */}
              <p style={{fontWeight:600,fontSize:"14px",marginBottom:"10px",color:"#333"}}>Gender</p>
              <div style={{display:"flex",gap:"8px",marginBottom:"16px",flexWrap:"wrap"}}>
                {["Female","Male","Custom","Prefer not to say"].map(g=>(
                  <label key={g} style={{
                    display:"flex",alignItems:"center",gap:"8px",padding:"10px 14px",
                    border:`2px solid ${regGender===g?"#0095f6":"#dbdbdb"}`,
                    borderRadius:"8px",cursor:"pointer",flex:"1",minWidth:"120px",
                    background:regGender===g?"#e8f4fd":"white",transition:"all 0.2s",
                  }}>
                    <input type="radio" name="gender" value={g} checked={regGender===g} onChange={()=>setRegGender(g)} style={{accentColor:"#0095f6"}}/>
                    <span style={{fontSize:"14px",fontWeight:regGender===g?600:400}}>{g}</span>
                  </label>
                ))}
              </div>
              {regError && <p style={{color:"#ed4956",fontSize:"13px",textAlign:"center",margin:"-4px 0 8px"}}>{regError}</p>}
              <button onClick={handleRegister} style={btnStyle("#0095f6")}>Sign Up</button>
              <button onClick={()=>setStep(1)} style={{...btnStyle("transparent"),color:"#0095f6",marginTop:"8px",border:"1px solid #dbdbdb"}}>Back</button>
            </>
          )}
        </div>

        {/* Switch card */}
        <div style={{
          background:"white",borderRadius:"4px",padding:"20px",width:"100%",
          boxSizing:"border-box",border:"1px solid #dbdbdb",textAlign:"center",fontSize:"14px",
        }}>
          {mode === "login" ? (
            <>Don't have an account? <span onClick={()=>switchMode("register")} style={{color:"#0095f6",fontWeight:600,cursor:"pointer"}}>Sign up</span></>
          ) : (
            <>Have an account? <span onClick={()=>switchMode("login")} style={{color:"#0095f6",fontWeight:600,cursor:"pointer"}}>Log in</span></>
          )}
        </div>

        {/* App store badges */}
        <div style={{textAlign:"center",marginTop:"8px"}}>
          <p style={{color:"white",fontSize:"14px",marginBottom:"12px",opacity:0.9}}>Get the app.</p>
          <div style={{display:"flex",gap:"8px",justifyContent:"center"}}>
            {["App Store","Google Play"].map(s=>(
              <div key={s} style={{
                background:"rgba(0,0,0,0.7)",color:"white",padding:"8px 16px",borderRadius:"8px",
                fontSize:"13px",fontWeight:600,border:"1px solid rgba(255,255,255,0.3)",cursor:"pointer",
              }}>📱 {s}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const Input = ({placeholder,value,onChange,type="text"}) => (
  <input
    type={type} placeholder={placeholder} value={value}
    onChange={e=>onChange(e.target.value)}
    style={{
      width:"100%",padding:"10px 12px",marginBottom:"8px",border:"1px solid #dbdbdb",
      borderRadius:"4px",fontSize:"14px",background:"#fafafa",outline:"none",
      boxSizing:"border-box",transition:"border 0.2s",
    }}
    onFocus={e=>e.target.style.borderColor="#a8a8a8"}
    onBlur={e=>e.target.style.borderColor="#dbdbdb"}
  />
);

const PasswordInput = ({placeholder,value,onChange,show,toggle}) => (
  <div style={{position:"relative",marginBottom:"8px"}}>
    <input
      type={show?"text":"password"} placeholder={placeholder} value={value}
      onChange={e=>onChange(e.target.value)}
      style={{
        width:"100%",padding:"10px 44px 10px 12px",border:"1px solid #dbdbdb",
        borderRadius:"4px",fontSize:"14px",background:"#fafafa",outline:"none",
        boxSizing:"border-box",
      }}
      onFocus={e=>e.target.style.borderColor="#a8a8a8"}
      onBlur={e=>e.target.style.borderColor="#dbdbdb"}
    />
    {value && <button onClick={toggle} style={{position:"absolute",right:"10px",top:"50%",transform:"translateY(-50%)",border:"none",background:"none",fontWeight:600,fontSize:"14px",cursor:"pointer",color:"#333",padding:0}}>
      {show?"Hide":"Show"}
    </button>}
  </div>
);

const Divider = () => (
  <div style={{display:"flex",alignItems:"center",gap:"16px",margin:"16px 0"}}>
    <div style={{flex:1,height:"1px",background:"#dbdbdb"}}/>
    <span style={{color:"#8e8e8e",fontSize:"13px",fontWeight:600}}>OR</span>
    <div style={{flex:1,height:"1px",background:"#dbdbdb"}}/>
  </div>
);

const btnStyle = (bg) => ({
  width:"100%",padding:"10px",borderRadius:"8px",border:"none",
  background:bg,color:bg==="transparent"?"#0095f6":"white",
  fontWeight:600,fontSize:"15px",cursor:"pointer",marginBottom:"4px",
  opacity: bg==="transparent"?1:1,
});

const selectStyle = {
  flex:1,padding:"10px 8px",border:"1px solid #dbdbdb",borderRadius:"4px",
  fontSize:"14px",background:"#fafafa",outline:"none",cursor:"pointer",
};

export default Login;