import React from "react";
import UserList from "./components/UserList";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>👥 User Directory</h1>
      <hr />
      <UserList />
    </div>
  );
}

export default App;