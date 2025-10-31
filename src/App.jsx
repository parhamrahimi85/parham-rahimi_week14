import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/header";
import Content from "./components/Content";
import Alert from "./components/Alert";

function App() {
  const [alert, setAlert] = useState(null);
  const [page, setPage] = useState("add");

  const showAlert = (message, type = "success") => {
    setAlert({ message, type });
    setTimeout(() => setAlert(null), 3000);
  };

  return (
    <>
      <div className="app-frame">
        <Sidebar page={page} setPage={setPage} />

        <div className="app-main">
          <Header />
          <Alert type={alert?.type} message={alert?.message} />
          <Content page={page} setPage={setPage} showAlert={showAlert} />
        </div>
      </div>
    </>
  );
}

export default App;
