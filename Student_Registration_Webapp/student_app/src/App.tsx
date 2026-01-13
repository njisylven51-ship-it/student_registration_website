import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Home from "./Components/home";
import Registar from "./Components/register";
import Student_list from "./Components/student_list";

interface Student {
  id: number;
  name: string;
  email: string;
  gender: string;
  dob: string;
  phone: string;
  department: string;
  level: string;
  photo: string;
}

function App() {
  const [students, setStudents] = useState<Student[]>([]);

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
        {/* Navigation Bar */}
        <nav className="flex items-center justify-center md:justify-center gap-6 md:gap-20 px-6 md:px-20 py-4 bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg transition"
                : "text-white font-semibold px-4 py-2 rounded-lg transition hover:bg-white hover:text-blue-600"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/register"
            className={({ isActive }) =>
              isActive
                ? "bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg transition"
                : "text-white font-semibold px-4 py-2 rounded-lg transition hover:bg-white hover:text-blue-600"
            }
          >
            Register
          </NavLink>

          <NavLink
            to="/students"
            className={({ isActive }) =>
              isActive
                ? "bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg transition"
                : "text-white font-semibold px-4 py-2 rounded-lg transition hover:bg-white hover:text-blue-600"
            }
          >
            Student List
          </NavLink>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/register"
            element={<Registar students={students} setStudents={setStudents} />}
          />
          <Route path="/students" element={<Student_list students={students} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
