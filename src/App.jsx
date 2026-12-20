import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import CourseIndex from "./pages/courseIndex";
import CourseCreation from "./pages/courseCreation";
import CourseEdit from "./pages/courseEdit";
import CourseDeletion from "./pages/courseDeletion";
import Home from "./pages/home";
import Login from "./pages/login";
import Register from "./pages/register";
import StudentHome from "./pages/studentHome";
import StudentAddDrop from "./pages/studentAddDrop.jsx";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <BrowserRouter basename="/ITS450_Final_Flash_Project">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/" element={<Home />} />
        <Route path="/courseIndex" element={<CourseIndex />} />
        <Route path="/courseCreation" element={<CourseCreation />} />
        <Route path="/courseEdit/:id" element={<CourseEdit />} />
        <Route path="/courseDeletion" element={<CourseDeletion />} />

        <Route path="/studentHome" element={<StudentHome />} />
        <Route path="/studentAddDrop" element={<StudentAddDrop />} />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
