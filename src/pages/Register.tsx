import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
interface User {
  email: string;
  password: string;
}
function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password || !confirmPassword) {
      setError("Không được để trống!");
      return;
    }
    if (password !== confirmPassword) {
      setError("Mật khẩu nhập lại không khớp!");
      return;
    }

    const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");
    const exists = users.find((u) => u.email === email);
    if (exists) {
      setError("Email đã tồn tại!");
      return;
    }

    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Đăng ký thành công!");
    navigate("/login");
  };

  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh'}}>
      <h2 style={{textAlign: 'center'}}>Create account</h2>
      <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '10px', width: '300px'}}>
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
        <label>Confirm password</label>
        <input
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          style={{padding:'10px', borderRadius:'5px', border:'1px solid gray'}}
          type="password"
        />
        <button style={{padding:'10px', borderRadius:'5px', border:'none', backgroundColor:'blue', color:'white', fontWeight:'bold', marginTop:'10px'}}>
          Create an account
        </button>
        <p style={{textAlign:'center', fontSize:'12px'}}>
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </form>
    </div>
  );
}

export default Register;
