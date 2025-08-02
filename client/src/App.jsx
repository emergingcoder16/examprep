

import React from 'react';
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Registration from './pages/Registration'
import Dashboard from './pages/admin/Dashboard'
import Session from './pages/admin/Session';
import Subject from './pages/admin/Subject';
import Examinee from './pages/admin/Examinee';
import AdminLogin from './pages/admin/AdminLogin';

function App() {


  return (
    <>
    <Router>
      <Routes>
        {/*registration route*/ }
        <Route path='/home' element={<Home/>}></Route>
        <Route path='/' element={<Login/>}></Route>
        <Route path='register' element={<Registration/>}></Route>
        {/*admin route */}
        <Route path='/adlogin' element={<AdminLogin/>}></Route>
       <Route path='/admin/' element={<Dashboard/>}>
       <Route path='session' element={<Session/>}></Route>
       <Route path='subject' element={<Subject/>}></Route>
       <Route path='examinee' element={<Examinee/>}></Route>
       </Route>
      </Routes>
    </Router>
    </>
  )
}

export default App
