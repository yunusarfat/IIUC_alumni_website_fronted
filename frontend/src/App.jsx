import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import "./index.css";
import Home from "./pages/Home";
import Layout from "./Layout/Layout";
import Testing from "./pages/testing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Event from "./pages/Event";
import UserDash from "./pages/UserDash";
import CreatePost from "./pages/CreatePost";
import ProtectedRoute from "./ProtectRoute";
import AdminProtectedRoute from "./AdminProtectedRoute";
import VerifyOtp from "./pages/VerifyOtp";
import AdminLogin from "./pages/AdminLogin";
import AdminRegister from "./pages/AdminRegister";
import AdminVerifyOtp from "./pages/AdminVerifyOtp";
import AdminDash from "./pages/AdminDash";
import UserEdit from "./pages/UserEdit";
import ActivateUser from "./pages/ActivateUser";
import CreateEvent from "./pages/CreateEvent";
import CheckEvent from "./pages/CheckEvent";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/testing" element={<Testing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/useredit" element={<UserEdit/>}/>
            <Route path="/adminlogin" element={<AdminLogin />} />
            <Route path="/admindash" element={<AdminDash/>}/>
            <Route path="/adminregister" element={<AdminRegister />} />
            <Route path="/verifyotp" element={<VerifyOtp />} />
            <Route path="adminverifyotp" element={<AdminVerifyOtp />} />
            <Route path="/event" element={<Event />} />
            <Route path="/activateuser" element={<ActivateUser/>}/>
   
          
            <Route
              path="/userdash/:studentId"
              element={
                <ProtectedRoute>
                  <UserDash />
                </ProtectedRoute>
              }
            />
             {/* <Route
              path="/userdash/:studentId"
              element={
                <ProtectedRoute>
                  <UserDash />
                </ProtectedRoute>
              }
            /> */}
            <Route
              path="/useredit/:studentId"
              element={
                <ProtectedRoute>
                  <UserEdit />
                </ProtectedRoute>
              }
            />

            {/* <Route
              path="/admindash"
              element={
                <AdminProtectedRoute>
                  <AdminDash />
                </AdminProtectedRoute>
              }
            /> */}
            <Route path="/admindash" element={<AdminDash/>}/>
             
             
             <Route
              path="/activateuser"
              element={
                <AdminProtectedRoute>
                  <ActivateUser />
                </AdminProtectedRoute>
              }
            />
            <Route
              path="/activateevent"
              element={
                <AdminProtectedRoute>
                  <CreateEvent />
                </AdminProtectedRoute>
              }
            />
             <Route
              path="/checkevent"
              element={
                <AdminProtectedRoute>
                  <CheckEvent />
                </AdminProtectedRoute>
              }
            />
             <Route
              path="/createevent"
              element={
                <AdminProtectedRoute>
                  <CreateEvent />
                </AdminProtectedRoute>
              }
            />
           

           

            <Route path="/createpost" element={<CreatePost />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}
export default App;
