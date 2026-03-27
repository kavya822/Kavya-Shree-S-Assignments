import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import TodoApp from "./TodoApp";
import MoodTracker from "./MoodTracker";
import WeatherDashboard from "./WeatherDashboard";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import SmartSignupForm from "./SmartSignupForm";
import FolderArchitect from "./FolderArchitect";
import ProductListingUI from "./ProductListingUI";

function App() {
  // const [count, setCount] = useState(0);

  // //  return <TodoApp />;
  // // return <MoodTracker />;
  // // return <WeatherDashboard />;
  // return (
  //   <div>
  //     <h1>My Multi-page App</h1>
  //     {/*Navigation*/}
  //     <nav>
  //       <Link to="/home">Home</Link> |<Link to="/about">About</Link> |{" "}
  //       <Link to="/contact">Contact</Link>
  //     </nav>

  //     <hr />

  //     {/* Routes */}
  //     <Routes>
  //       <Route path="/home" element={<Home />} />
  //       <Route path="/about" element={<About />} />
  //       <Route path="/contact" element={<Contact />} />
  //     </Routes>
  //   </div>
  // );
  //   return <SmartSignupForm />;
  // return <FolderArchitect />;
  return <ProductListingUI />;
}
export default App;
