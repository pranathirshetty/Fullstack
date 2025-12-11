"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useProfile } from "./context/ProfileContext";

export default function CreateProfile() {
  const router = useRouter();
  const { setProfile } = useProfile();

  const [form, setForm] = useState({ name: "", email: "", age: "" });

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const next = () => {
    setProfile(form);
    router.push("/review");
  };

  return (
    <div className="container">
      <h1>Create Profile</h1>

      <input name="name" value={form.name} onChange={change} />
      <input name="email" value={form.email} onChange={change} />
      <input name="age" value={form.age} onChange={change} />

      <button onClick={next}>Continue →</button>
    </div>
  );
}
