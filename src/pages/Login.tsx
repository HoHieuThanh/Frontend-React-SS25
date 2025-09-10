import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
export interface User {
  email: string;
  password: string;
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Không được để trống!");
      return;
    }

    const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) {
      setError("Email hoặc mật khẩu không đúng!");
      return;
    }
    localStorage.setItem("currentUser", JSON.stringify(user.email));
    alert("Đăng nhập thành công!");
    navigate("/");
  };

  return (
    <div style={{display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', height:'100vh'}}>
      <h2 style={{textAlign:'center'}}>Login account</h2>
      <form onSubmit={handleSubmit} style={{display:'flex', flexDirection:'column', gap:'10px', width:'300px'}}>
        {error && <p style={{color:"red"}}>{error}</p>}
        <label>Your email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{padding:'10px', borderRadius:'5px', border:'1px solid gray'}}
          type="email"
          placeholder="name@company.com"
        />
        <label>Password</label>
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{padding:'10px', borderRadius:'5px', border:'1px solid gray'}}
          type="password"
        />
        <button style={{padding:'10px', borderRadius:'5px', border:'none', backgroundColor:'blue', color:'white', fontWeight:'bold', marginTop:'10px'}}>
          Login an account
        </button>
        <p style={{textAlign:'center', fontSize:'12px'}}>
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
