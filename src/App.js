import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import LandingPage from './components/LandingPage';
import DoctorProfile from './components/DoctorProfile';
import BookAppointment from './components/BookAppointment';
import './App.css';

function App() {
  return (
    
    <Router>
       <nav class="navContainer">
          <img alt="hospital-icon" class = "navbarIconSize" src= "https://res.cloudinary.com/dhitdrvaj/image/upload/v1754221298/healthcare_opeq8h.jpg"/>
          <div class = "navbarItem">
          <ul class = "listStyle">
            <Link to = "/"><li class = "unOrderdItem"><a>Home</a></li></Link>
             <Link to = "/book"><li class = "unOrderdItem"><a>Booked Appointment</a></li></Link>
           </ul>
           <button class= "btnSignIn" id = "btnSignInId">Sign In</button>
           <button class= "btnSignOut" id = "btnSignOutId" >Sign Out</button>
           </div>
          </nav>
      <AppProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/doctor/:id" element={<DoctorProfile />} />
          <Route path="/book/:id" element={<BookAppointment />} />
        </Routes>
      </AppProvider>
    </Router>
  );
}

export default App;
