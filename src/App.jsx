import { BrowserRouter } from "react-router-dom";
import Router from "./routes/routes.jsx";
// import './App.css';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function App() {
  return (
    <>
      <BrowserRouter>
        <Router />
        <ToastContainer position="top-right" autoClose={5000} />
      </BrowserRouter>
    </>
  );
}

export default App;
