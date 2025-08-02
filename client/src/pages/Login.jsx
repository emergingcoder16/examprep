// Login.js
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Login = () => {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100" style={{ background: 'linear-gradient(to right, #21492cff, #18482eff)' }}>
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
            <i class="fa-solid fa-user"></i>
          </div>
        </div>
        <form>
          <div className="mb-3 input-group">
            <span className="input-group-text bg-dark text-light">
              <i class="fa-solid fa-envelope"></i>
            </span>
            <input type="email" className="form-control" placeholder="Email ID" />
          </div>
          <div className="mb-3 input-group">
            <span className="input-group-text bg-dark text-light">
            <i class="fa-solid fa-lock"></i>
            </span>
            <input type="password" className="form-control" placeholder="Password" />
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
  );
};

export default Login;
