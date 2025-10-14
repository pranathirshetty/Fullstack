"use client";
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useRouter } from "next/navigation";


export default function Home() {
   const router = useRouter();
  const [i, setI] = useState(0);
  const images = [
    "https://plus.unsplash.com/premium_photo-1661284892176-fd7713b764a6?q=80&w=1170&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=1170&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1468234847176-28606331216a?q=80&w=1477&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1582711012124-a56cf82307a0?q=80&w=2140&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  ];

  useEffect(() => {
    const t = setTimeout(() => setI((i + 1) % images.length), 3000);
    return () => clearTimeout(t);
  }, [i, images.length]);

  useEffect(() => {
    AOS.init({ duration: 1000 });
    AOS.refresh();
  }, []);

  return (
    <div>
     
      <div
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1470229538611-16ba8c7ffbd7?q=80&w=1170&auto=format&fit=crop')",
          backgroundSize: "cover",
          padding: "50px 0",
        }}
      >
        <div
          style={{
            fontSize: "65px",
            fontFamily: "cursive",
            fontWeight: "600",
            textAlign: "center",
          }}
        >
          College Fest
        </div>
<div style={{marginLeft:"170vh",fontSize:"30px",cursor:"pointer"}}
   onClick={() => router.push("/Dashboard")}
>Dashboard</div>
        <div
          data-aos="fade-up"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "50px",
            marginTop: "100px",
            width: "90%",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          <div
            style={{
              flex: "1 1 400px",
              fontSize: "25px",
              fontWeight: "600",
              fontFamily: "cursive",
              backgroundColor: "#9418a4ff",
              borderRadius: "20px",
              padding: "10px 15px 15px 15px",
            }}
          >
            “Get ready for two days of pure chaos, creativity, and competition!
            From electrifying dance battles to brain-bending hackathons, our
            fest brings together the brightest minds and the wildest talents.
            Mark your calendars, bring your squad, and be part of the madness
            that only happens once a year!”
          </div>
          <div
            style={{
              flex: "1 1 400px",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <img
              src={images[i]}
              style={{
                width: "500px",
                height: "300px",
                objectFit: "cover",
                borderRadius: "10px",
                boxShadow: "5px 3px 3px white",
              }}
            />
          </div>
        </div>

        <div
          style={{
            borderRadius: "20px",
            borderWidth: "3px",
            width: "150px",
            textAlign: "center",
            margin: "100px auto 0",
            fontSize: "20px",
            fontWeight: "600",
            backgroundColor: "white",
            color: "black",
            cursor: "pointer",
            padding: "8px",
          }}
           onClick={() => router.push("Log_in")}
        >
          Get started
        </div>
      </div>

      <div
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1557682250-33bd709cbe85?q=80&w=1129&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
          backgroundSize: "cover",
          paddingBottom: "50px",
        }}
      >
        <div
          style={{
            fontSize: "65px",
            textAlign: "center",
            paddingTop: "50px",
            color: "white",
          }}
        >
          Events
        

        </div>
            <Color src="https://www.shutterstock.com/image-photo/young-high-school-student-presenting-260nw-2162625311.jpg"
            title="Debate & Presentation Competitions"
            desc="   Step into the arena of intellect and rhetoric! This is your chance
              to showcase your public speaking skills, critical thinking, and
              ability to persuade. Whether you are presenting a groundbreaking
              new idea or debating a controversial topic, come prepared to
              challenge norms and win the crowd." />
 
        <Color src="https://www.daysoftheyear.com/cdn-cgi/image/dpr=1%2Cf=auto%2Cfit=cover%2Ch=1463%2Cq=85%2Cw=2048/wp-content/uploads/holi-india-e1706805463210.jpg" 
        title="Holi -The Festival Of Colours"
          desc="Get ready to experience the most vibrant event of our college fest! Holi, famously known as the Festival of Colours is an ancient Indian celebration marking the arrival of spring and the triumph of good over evil it is a day when all differences are set aside and everyone students and faculty alike comes together to drench each other in brilliant coloured powders and water Expect music dancing festive treats and an atmosphere charged with pure, unadulterated joy. Join us to shed your inhibitions, make colourful memories, and celebrate the spirit of unity and new beginnings!"/>
    
        <Color src="https://media.istockphoto.com/id/1478375497/photo/friends-dancing-at-the-festival.jpg?s=612x612&w=0&k=20&c=rVwFBKe__UuQld6kJUWjV48kyw-40OHlnuyQZd4_lgQ="
        title="Music and Dance"
        desc="   Get ready to groove and move! Our Music and Dance event is a celebration of rhythm, creativity, and self-expression. Whether you are a seasoned performer or a passionate enthusiast, this is your stage to shine. Join us for electrifying dance battles, soulful music performances, and a vibrant atmosphere that will keep you on your feet. Don't miss the chance to be part of this unforgettable experience!" />
   
    <div className="ml-320 text-2xl font-bold"
    style={{cursor:"pointer"}}
     onClick={() => router.push("/Events")} > Know More </div>




      </div>
    </div>
  );
}



function Color({ src, title, desc }) {
     const router = useRouter();
  return (
    
    <div>
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "20px",
          width: "80%",
          margin: "50px auto",
          padding: "20px",
          display: "flex",
          gap: "30px",
          minHeight: "400px",
          alignItems: "center",
        }}
      >
    
        <div style={{ flex: "none" }}>
          <Image options={{ src }} />
        </div>

       
        <div style={{ flex: 1 }}>
          <h2
            style={{
              fontSize: "28px",
              fontWeight: "700",
              marginBottom: "10px",
              color: "#9418a4ff",
            }}
          >
            {title}
          </h2>
          <p
            style={{
              fontSize: "18px",
              color: "#333",
              lineHeight: "1.6",
            }}
          >
            {desc}
          </p>
          <div style={{fontSize:"25px", cursor:"pointer" ,color:"black",fontWeight:"800",display:"flex"}}
     onClick={() => router.push("/Register")} >
  Register
</div>

        </div>
        
      </div>
    </div>
  );
}

function Image({options}) {
  return (
    <div>
      <img
        src={options.src}
        style={{
          width: "400px",
          height: "350px",
          borderRadius: "10px",
        }}
      />
    </div>
  );
}

