"use client";

import { useProfile } from "../context/ProfileContext";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ReviewPage() {
  const { profile, setProfile } = useProfile();
  const router = useRouter();
  const [form, setForm] = useState(profile);

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const next = () => {
    setProfile(form);
    router.push("/final");
  };

  return (
    <div className="container">
      <h1>Review / Edit</h1>

      <input name="name" value={form.name} onChange={change} />
      <input name="email" value={form.email} onChange={change} />
      <input name="age" value={form.age} onChange={change} />

      <button onClick={next}>Save & Continue →</button>
    </div>
  );
}
