
import axios from 'axios'
import { useState } from 'react'

const AdminLogin = () => {
const [form,setForm]=useState({
    email:'',
    password:''
})
    const handleChange=(e)=>{
       // console.log(e.target.value)
       const{name,value}=e.target;
setForm((prev)=>
    ({...prev,[name]:value}));
    console.log(form);
    
}
const handleSubmit=async(e)=>{
e.preventDefault();
console.log(form);
const res= await axios.post('http://localhost:5000/api/admin/login',form);

//console.log(res.data);
if(res.data.message=='login succesfully'){
 
  localStorage.setItem("role",res.data.admin.role)
  localStorage.setItem("email",res.data.admin.email)
  window.location.href='/admin'
}
else{
  window.alert('your email or password are incorrect');
}

}

  return (
    <div className="d-flex justify-content-center align-items-center vh-100" style={{ background: 'linear-gradient(to right, #df7ed8ff, #da6ddeff)' }}>
      <div className="card p-4" style={{ width: '350px', borderRadius: '20px', background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255, 255, 255, 0.2)', color: '#fff' }}>
        <div className="text-center mb-4">
          <div style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            background: '#233e1fff',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            margin: '0 auto'
          }}>
            <i className="fa-solid fa-user"></i>
          </div>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-3 input-group">
            <span className="input-group-text bg-dark text-light">
              <i className="fa-solid fa-envelope"></i>
            </span>
            <input type="email" className="form-control" name="email" placeholder="Email ID" onChange={handleChange}/>
          </div>
          <div className="mb-3 input-group">
            <span className="input-group-text bg-dark text-light">
            <i className="fa-solid fa-lock"></i>
            </span>
            <input type="password" className="form-control"  name="password" placeholder="Password" onChange={handleChange}/>
          </div>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="form-check">
              <input type="checkbox" className="form-check-input" id="rememberMe" />
              <label className="form-check-label" htmlFor="rememberMe">Remember me</label>
            </div>
            <a href="#" className="text-light" style={{ fontSize: '0.9em' }}>Forgot Password?</a>
          </div>
          <button type="submit" className="btn btn-dark w-100">LOGIN</button>
          <p className='text-center py-1'>Don't have an account <a href='/register'>Register</a> </p>
        </form>
      </div>
    </div>
  )
}

export default AdminLogin
