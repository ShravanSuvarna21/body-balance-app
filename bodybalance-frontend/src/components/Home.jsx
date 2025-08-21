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
      <div className="position-absolute top-0 start-0 w-100 h-100 " style={{ opacity: 0.6 }}></div>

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
