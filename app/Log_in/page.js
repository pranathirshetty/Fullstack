"use client";
import { useRouter } from "next/navigation";
export default function Login() {
  const handleSubmit = () => {
    alert("Logged in Successfully");
  };

  const router = useRouter();
  return (
    <div>
      <div className=" text-blue-800  min-h-screen"
      style={{backgroundColor:"#f0f0f0"}}>
        <div className="text-5xl font-bold  font-stretch-90% p-10 text-center text-shadow-lg">
          
          Log In
        </div>
        <input
          type="text"
          placeholder="Name"
          style={{
            backgroundColor: "white",
            width: "30%",
            padding: "20px",
            boxShadow: "1px 2px 2px grey",
            borderRadius: "10px",
            marginTop: "55px",
            marginLeft: "520px",
          }}
        />
        <input
          type="email"
          placeholder="Email"
          style={{
            backgroundColor: "white",
            width: "30%",
            padding: "20px",
            boxShadow: "1px 2px 2px grey",
            borderRadius: "10px",
            marginTop: "22px",
            marginLeft: "520px",
          }}
        />
        <input
          type="password"
          placeholder="password"
          style={{
            backgroundColor: "white",
            width: "30%",
            padding: "20px",
            boxShadow: "1px 2px 2px grey",
            borderRadius: "10px",
            marginTop: "22px",
            marginLeft: "520px",
          }}
        />
        <input
          type="number"
          placeholder="Year"
          style={{
            backgroundColor: "white",
            width: "30%",
            padding: "20px",
            boxShadow: "1px 2px 2px grey",
            borderRadius: "10px",
            marginTop: "22px",
            marginLeft: "520px",
          }}
        />
        <button
          onClick={() => {
            handleSubmit();
            router.push("/");
          }}
          style={{
            backgroundColor: "white",
            width: "10%",
            padding: "10px",
            borderRadius: "15px",
            boxShadow: "3px 3px 3px grey",
            cursor: "pointer",
            marginTop: "22px",
            marginLeft: "660px",
          }}
        >
          Submit
        </button>
      </div>
    </div>
  );
}
