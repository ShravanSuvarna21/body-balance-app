<<<<<<< HEAD
import { Route, Routes ,Link} from "react-router-dom";
export default function Home() {
  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100"
      style={{
        backgroundImage: "url('https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay */}
      <div className="position-absolute top-0 start-0 w-100 h-100 " style={{ opacity: 0.6 }}></div>

      {/* Content */}
      <div className="position-relative d-flex flex-column justify-content-center align-items-center text-center text-white h-100 px-4">
        <h1 className="display-4 fw-bold gradient-text mb-3">Welcome to Body Balance</h1>
        <h3 className="h4 mb-2 text-white p-2 rounded bg-black-40"   style={{ backgroundColor: 'rgba(0, 0, 0, 0.4)' }}>Track workouts, set goals, and achieve your fitness potential.
</h3>
        <p className="lead text-white p-3 rounded" style={{ maxWidth: '720px', backgroundColor: 'rgba(0, 0, 0, 0.4)' }}>
          Whether you're a dedicated athlete, casual gym-goer, or a personal coach, Body Balance helps you manage fitness, nutrition, and client progress—all in one simple app.
        </p>
  <div className="max-w-md mx-auto p-4 bg-blue text-white rounded shadow">
        <Link to="/register"><button className= "btn fw-bold px-4 gradient-btn">
    Get Started
  </button></Link>
 </div>
      </div>
    </div>
    
  );
}
=======
export default function Home(){
    return(
        <div className="w-screen h-screen overflow-hidden">
      {/* Background Image */}
      <img
        src="https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg"
        alt="workkout"
        className="absolute inset-0 w-full h-full object-cover"
      />

      
      <div className="absolute inset-0 bg-opacity-60 flex flex-col items-center justify-center text-white z-10 text-center px-4">
        <h1 className="text-5xl font-bold text-blue-400 mb-4">Welcome to Body Balance</h1>
        <h3 className="text-2xl mb-2">Track your workouts, set goals, and achieve your fitness dreams</h3>
        <p className="max-w-2xl text-lg">
          Whether you're a dedicated athlete, casual gym-goer, or a personal coach, Body Balance helps you manage fitness, nutrition, and client progress—all in one simple app.
        </p>
      </div>
    </div>
    )
}
>>>>>>> ae0cd92ccb0b6db174ec67e887a7a9f0d4f6c69c
