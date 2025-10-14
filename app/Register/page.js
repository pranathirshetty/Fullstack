"use client";
import { useRouter } from "next/navigation";
export default function Page() {
  const Submit = () => {
    alert("Registered Successfully");
  };
  const router = useRouter();
  let name = "";
  let usn = "";
  let year = "";
  let events = "";
  let email = "";
  let phoneno = "";

  return (
    <div
      className="min-h-screen  "
      style={{ backgroundColor: "#f0f0f0", padding: "20px 0" }}
    >
      <div
        style={{
          color: "black",
          fontSize: "40px",
          fontWeight: "700",
          textAlign: "center",
        }}
      >
        Register
      </div>
      <input
        type="text"
        placeholder="Name"
        style={{
          color: "black",
          backgroundColor: "white",
          width: "30%",
          padding: "20px",
          boxShadow: "1px 2px 2px grey",
          borderRadius: "10px",
          marginTop: "55px",
          marginLeft: "520px",
        }}
        onChange={(e) => {
          name = e.target.value;
        }}
      />
      <input
        type="number"
        placeholder="USN"
        style={{
          color: "black",
          backgroundColor: "white",
          width: "30%",
          padding: "20px",
          boxShadow: "1px 2px 2px grey",
          borderRadius: "10px",
          marginTop: "22px",
          marginLeft: "520px",
        }}
        onChange={(e) => {
          usn = e.target.value;
        }}
      />
      <input
        type="number"
        placeholder="Year"
        style={{
          color: "black",
          backgroundColor: "white",
          width: "30%",
          padding: "20px",
          boxShadow: "1px 2px 2px grey",
          borderRadius: "10px",
          marginTop: "22px",
          marginLeft: "520px",
        }}
        onChange={(e) => {
          year = e.target.value;
        }}
      />
      <input
        type="email"
        placeholder="Email"
        style={{
          color: "black",
          backgroundColor: "white",
          width: "30%",
          padding: "20px",
          boxShadow: "1px 2px 2px grey",
          borderRadius: "10px",
          marginTop: "22px",
          marginLeft: "520px",
        }}
        onChange={(e) => {
          email = e.target.value;
        }}
      />

      <input
        type="text"
        placeholder="Event"
        style={{
          color: "black",
          backgroundColor: "white",
          width: "30%",
          padding: "20px",
          boxShadow: "1px 2px 2px grey",
          borderRadius: "10px",
          marginTop: "22px",
          marginLeft: "520px",
        }}
        onChange={(e) => {
          events = e.target.value;
        }}
      />

      <input
        type="number"
        placeholder="Phone number"
        style={{
          color: "black",
          backgroundColor: "white",
          width: "30%",
          padding: "20px",
          boxShadow: "1px 2px 2px grey",
          borderRadius: "10px",
          marginTop: "22px",
          marginLeft: "520px",
        }}
        onChange={(e) => {
          phoneno = e.target.value;
        }}
      />
      <button
        onClick={() => {
          Submit();

          router.push(`/Dashboard?namekey=${name}&usnkey=${usn}&yearkey=${year}&eventkey=${events}&emailkey=${email}&phonenokey=${phoneno}`);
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
          color: "black",
        }}
      >
        Submit
      </button>
    </div>
  );
}
