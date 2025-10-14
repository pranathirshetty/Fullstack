"use client";
import { useRouter } from "next/navigation";


export default function EventsPage() {
  return (
    <div style={{ backgroundColor: "#f0f0f0", padding: "20px 0" }}>
        <div style={{color:"black",fontSize:"40px",fontWeight:"700",textAlign:"center"}}>
            Events
        </div>
     <Color src="https://www.shutterstock.com/image-photo/young-high-school-student-presenting-260nw-2162625311.jpg"
            title="Debate & Presentation Competitions"
            desc="   Step into the arena of intellect and rhetoric! This is your chance
              to showcase your public speaking skills, critical thinking, and
              ability to persuade. Whether you are presenting a groundbreaking
              new idea or debating a controversial topic, come prepared to
            challenge norms and win the crowd."
           />
              <Color src="https://www.daysoftheyear.com/cdn-cgi/image/dpr=1%2Cf=auto%2Cfit=cover%2Ch=1463%2Cq=85%2Cw=2048/wp-content/uploads/holi-india-e1706805463210.jpg" 
        title="Holi -The Festival Of Colours"
          desc="Get ready to experience the most vibrant event of our college fest! Holi, famously known as the Festival of Colours is an ancient Indian celebration marking the arrival of spring and the triumph of good over evil it is a day when all differences are set aside and everyone students and faculty alike comes together to drench each other in brilliant coloured powders and water Expect music dancing festive treats and an atmosphere charged with pure, unadulterated joy. Join us to shed your inhibitions, make colourful memories, and celebrate the spirit of unity and new beginnings!"/>
    
    
        <Color src="https://media.istockphoto.com/id/1478375497/photo/friends-dancing-at-the-festival.jpg?s=612x612&w=0&k=20&c=rVwFBKe__UuQld6kJUWjV48kyw-40OHlnuyQZd4_lgQ="
        title="Music and Dance"
        desc="   Get ready to groove and move! Our Music and Dance event is a celebration of rhythm, creativity, and self-expression. Whether you are a seasoned performer or a passionate enthusiast, this is your stage to shine. Join us for electrifying dance battles, soulful music performances, and a vibrant atmosphere that will keep you on your feet. Don't miss the chance to be part of this unforgettable experience!" />
   

   <Color src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqaYvyrz3uGOvYMrbX5wVUZ-_umsIXNdqJ8w&s"
   title="Synergia"
   desc="Refers to several different college festivals across India, including a major tech and innovation event at Sahyadri College of Engineering & Management"/>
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
          width:"80%",
          margin:"50px auto",
          padding: "20px",
          display: "flex",
          gap: "30px",
          minHeight: "400px",
          alignItems: "center",
        }}
      >
    
        <div style={{flex: "none" }}>
          <Image options={{ src }}/>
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

function Image({ options }) {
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


