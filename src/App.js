import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import FuneralList from "./components/FuneralList";
import FuneralDetail from "./components/FuneralDetail";
import FuneralForm from "./components/FuneralForm";

function App() {
  return (
    <Router>
      <div style={{ padding: 10 }}>
        <h1 style={{ textAlign: "center" }}>ຮ້ານຈອງໂລງສົບ</h1>
        {/* <nav>
          <Link to="/">Home</Link> | <Link to="/add">Add New Funeral</Link>
        </nav> */}
        <hr />
        <Routes>
          <Route path="/" element={<FuneralList />} />
          <Route path="/funeral/:id" element={<FuneralDetail />} />
          <Route path="/add" element={<FuneralForm />} />
          <Route path="/edit/:id" element={<FuneralForm editMode={true} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
