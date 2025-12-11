"use client";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase"; 
import { useRouter } from "next/navigation";


export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const router=useRouter();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsub();
  }, []);

  if (!user) return (
    <div className="min-h-screen flex justify-center items-center">
      <p>Logged out</p>
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f3f3f3]">
      <div className="bg-white rounded-2xl shadow-xl p-10 text-center w-[400px]">
        <h1 className="text-3xl font-bold mb-4">User details</h1>

        <p className="text-gray-600 mb-2">
          <strong>Email:</strong> {user.email}
        </p>
   
        <button
          onClick={() => router.push("/landing_page")}
          className="bg-black text-white p-3 rounded-xl w-full hover:opacity-80"
        >
          Next
        </button>
      </div>
    </div>
  );
}
