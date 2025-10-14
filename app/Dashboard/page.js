"use client";
import React from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
export default function Dashboard() {
  const router = useRouter();
  const parameters = useSearchParams();
  const name = parameters.get("namekey");
 const usn = parameters.get("usnkey");
  const year = parameters.get("yearkey");
  const events = parameters.get("eventkey");
  const email = parameters.get("emailkey");
  const phoneno = parameters.get("phonenokey");
  return (
    <div>
        <div  style={{backgroundImage:"url:('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvTrKZ8eSgYIuiqkMasuaxe5e79_fDVe0HbA&s')",
        backgroundSize:"cover"
    }}>
      <div style={{fontSize:"20px",alignContent:"center",marginLeft:"700px"}}>
        NAME: {name} </div>
       <div style={{fontSize:"20px",alignContent:"center",marginLeft:"700px"}}> USN:{usn}</div>
      <div style={{fontSize:"20px",alignContent:"center",marginLeft:"700px"}}>  YEAR:{year}</div>
      <div style={{fontSize:"20px",alignContent:"center",marginLeft:"700px"}}>   EVENT:{events}</div>
      <div style={{fontSize:"20px",alignContent:"center",marginLeft:"700px"}}>   EMAIL:{email}</div>
        <div style={{fontSize:"20px",alignContent:"center",marginLeft:"700px"}}> PHONE NUMBER:{phoneno}</div>
        <div style={{cursor:"pointer",fontSize:"20px",alignContent:"center",marginLeft:"700px"}}
           onClick={() => router.push("/")}
        >okay</div>
     </div>
    </div>
  );
}
