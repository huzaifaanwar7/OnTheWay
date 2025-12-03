import "./App.css";
import Login from "./components/Login.js";
import Register from "./components/Register.js";
import Home from "./components/Home.js";
import Favorite from "./components/Favorite.js";
import Profile from "./components/Profile.js";
import PlaceDetails from "./components/PlaceDetails.js";
import Order from "./components/Order.js";
import Admin from "./components/Admin.js";
import ForgotPassword from "./components/forgot-password";
import OnTheWay from "./components/OnTheWay.js";
import AreaDetails from "./components/AreaDetails.js"; 
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Container, Row } from "reactstrap";
import Header from "./components/Header.js";
import { useSelector } from "react-redux";
import Footer from "./components/Footer.js";

function App() {
  const email = useSelector((state) => state.users?.user?.email);

  return (
    <Container fluid>
      <Router>
        <Row>
          {<Header />}
        </Row>

        <Row>
          <Routes>
            {/* Auth pages */}
            <Route path="/" element={<Login />} /> 
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            {/* Main pages */}
            <Route path="/home" element={<Home />} /> 
            <Route path="/ontheway" element={<OnTheWay />} /> 
            <Route path="/favorite" element={<Favorite />} />
            <Route path="/profile" element={<Profile />} />

            {/* Area details - Show delivery persons */}
            <Route path="/area/:id" element={<AreaDetails />} /> 

            {/* Place details */}
            <Route path="/place/:id" element={<PlaceDetails />} />

            {/* Order page */}
            <Route path="/order" element={<Order />} />

            {/* Admin */}
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </Row>

        <Row>
          <Footer />
        </Row>
      </Router>
    </Container>
  );
}

export default App;