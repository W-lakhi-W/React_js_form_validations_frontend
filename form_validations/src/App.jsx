import React from "react";
import StudentForm from "./components/StudentForm";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  return (
    <div>
      <ToastContainer position="top-right" autoClose={3000} />
      <StudentForm />
    </div>
  );
};

export default App;
