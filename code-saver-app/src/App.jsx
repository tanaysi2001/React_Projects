import { useState } from "react";
import "./App.css";
import { createBrowserRouter } from "react-router-dom";
import { RouterProvider } from "react-router-dom";
import ViewPaste from "./components/ViewPaste";
import Navbar from "./components/Navbar";
import Paste from "./components/Paste";
import Home from "./components/Home";


const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <div>
        <Navbar />
        <Home />
      </div>
    ),
  },
  {
    path: "/pastes",
    element: (
      <div>
        <Navbar />
        <Paste />
      </div>
    ),
  },
  {
    path: "/pastes/:id",
    element: (
      <div>
        <Navbar />
        <ViewPaste />
      </div>
    ),
  },
]);
function App() {
  const [count, setCount] = useState(0);

  return (
    <RouterProvider router={router}>

    </RouterProvider>
  )
}

export default App;
