// Register.jsx
import React from "react";
import AuthForm from "./authForm";
import { signupUser } from "../api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const handleRegister = async ({ name, email, password }) => {
    try {
      await signupUser({ name, email, password });
      alert("Registration successful!");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.error || "Registration failed");
    }
  };

  return <AuthForm mode="register" submitHandler={handleRegister} />;
}
