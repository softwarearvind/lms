import { useState } from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './components/pages/Home';
import Courses from './components/pages/Courses';
import Detail from './components/pages/Detail';
import Login  from  './components/pages/Login';
import Register  from  './components/pages/Register';
import Mycourses  from  './components/pages/Mycourses';
import CoursesEnrolled  from  './components/pages/CoursesEnrolled';
import WatchCourse  from  './components/pages/WatchCourse';
import ChangePasswird  from  './components/pages/ChangePasswird';
import Dasborad  from  './components/pages/Dasborad';


function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={< Courses />} />
        <Route path="/detail" element={< Detail />} />
        <Route path="/login" element={< Login />} />
        <Route path="/register" element={< Register />} />
        <Route path="/mycourses" element={< Mycourses />} />
        <Route path="/coursesenrolled" element={< CoursesEnrolled />} />
        <Route path="/watchCourse" element={< WatchCourse />} />
        <Route path="/changePasswird" element={< ChangePasswird />} />
        <Route path="/dasborad" element={< Dasborad />} />


      </Routes>
    </BrowserRouter>
  );
}

export default App;