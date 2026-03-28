import { BrowserRouter, Route, Routes } from "react-router-dom";
import PropertyListing from "./pages/PropertyListing";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Navbar from "./components/ui/NavBar";
import Favourites from "./pages/Favourites";
const App = () => {
  return (
    <BrowserRouter>
      {/* Navigation */}
      <Navbar />

      {/* Routes */}
      <Routes>
        <Route path="/" element={<PropertyListing />} />
        <Route path="/favourites" element={<Favourites />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
