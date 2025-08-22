
import './index.css';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './componets/Header.jsx';
import Footer from './componets/Footer.jsx'; // Assuming you have a Footer component
import Home from './Pages/Home.jsx';
import About from './Pages/About.jsx';
import ExploreCareers from './Pages/ExploreCareers.jsx';  
import CareerTest from './Pages/CareerTest.jsx'; // Assuming you have a CareerTest component
import Login from './Pages/Login.jsx'; // Assuming you have a Login component
import Signup from './Pages/Signup.jsx';
import AddCareer from './Pages/AddCareer.jsx';
import AdminLogin from './Pages/AdminLogin.jsx';
import ManageCareers from './Pages/ManageCareers.jsx';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/explore-careers" element={<ExploreCareers />} />
            <Route path="/career-test" element={<CareerTest />} />
            <Route path="/login" element={<Login />} />
            <Route path='/signup' element={<Signup/>}/>
            <Route path="/AddCareer" element={<AddCareer />} />
            <Route path ="/AdminLogin" element={<AdminLogin/>}/>
            <Route path="/ManageCareers" element={<ManageCareers/>} />
            {/* <Route path="/career-test" element={<CareerTestPage />} />
            <Route path="/explore-careers" element={<ExploreCareersPage />} />
            <Route path="/about" element={<AbutPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/career-test" elemen={<CareerTestPage />} />
             <Route path="/career-test" element={<CareerTest />} />
            <Route path="/explore-careers" element={<ExploreCareers />} /> */}
            
          </Routes>
        </main>
         <Footer />
      </div>
    </Router>
  );
}

// Placeholder components - you'll replace these with your actual pages
// function HomePage() {
//   return <div className="container mx-auto p-6">Home Page Content</div>;
// }

// function CareerTestPage() {
//   return <div className="container mx-auto p-6">Career Test Page Content</div>;
// }

// function ExploreCareersPage() {
//   return <div className="container mx-auto p-6">Explore Careers Page Content</div>;
// }

// function AboutPage() {
//   return <div className="container mx-auto p-6">About Page Content</div>;
// }

// function LoginPage() {
//   return <div className="container mx-auto p-6">Login Page Content</div>;
// }

export default App;