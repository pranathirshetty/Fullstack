export default function HomePage() {
  return (
    <div className="h-screen flex flex-col justify-center items-center ">
      <div className="text-center p-10 rounded-3xl shadow-2xl ">
        <h1 className="text-4xl font-bold text-black mb-4">Welcome </h1>
        <p className="text-gray-700 text-lg mb-6">
          
         Sign up or log in to continue.
        </p>
        <div className="flex justify-center gap-6">
          <a
            href="/signup"
            className="bg-black text-white px-6 py-2 rounded-lg  "
          >
            Sign Up
          </a>
          <a
            href="/login"
            className="border-2   px-6 py-2 rounded-lg  shadow-md"
          >
            Login
          </a>
        </div>
      </div>
  
    </div>
  );
}
