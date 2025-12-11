"use client";

import { useProfile } from "../context/ProfileContext";
import { useRouter } from "next/navigation";

export default function FinalPage() {
  const { profile } = useProfile();
  const router = useRouter();

  return (
    <div className="container">
      <h1>Final Profile</h1>

      <p><strong>Name:</strong> {profile.name}</p>
      <p><strong>Email:</strong> {profile.email}</p>
      <p><strong>Age:</strong> {profile.age}</p>

      <button onClick={() => router.push("/review")}>Edit Again</button>
    </div>
  );
}
