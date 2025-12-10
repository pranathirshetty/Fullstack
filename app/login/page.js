"use client";
import { useState } from "react";
import { login } from "../auth";
import { useRouter } from "next/navigation";


export default function LoginPage() {
  const router = useRouter();
 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    try {
      const user = await login(email, password);
      if (user) {
        alert(`Logged in!\nWelcome ${user.email}`);
         router.push("/dashboard"); 
      } else {
        alert("Wrong credentials ");
      }
    } catch (error) {
      alert(" Try again!");
      console.error(error);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f3f3f3]">
      <div className="bg-white rounded-2xl shadow-xl p-10 text-center w-[350px]">
        <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
        <p className="text-gray-500 mb-8">Login to continue </p>

        <input
          type="email"
          placeholder="Email"
          className="border w-full mb-4 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border w-full mb-6 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-black text-white p-3 rounded-xl hover:opacity-80 transition"
        >
          Login
        </button>

        <button
        onClick={()=>router.push("/signup")}
        className="w-full mt-3 border border-black p-3 rounded-xl hover:bg-black hover:text-white transition">
          Sign Up instead
        </button>
      </div>
    </div>
  );
}
