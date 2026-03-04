import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Pages/Home/Home";
import Document from "./Pages/Document/Document";
import { store } from "./redux/store";
import { Provider } from "react-redux";

function App() {
  const router = createBrowserRouter([
    { path: "/", element: <Home /> },
    { path: "/Home", element: <Home /> },
    { path: "/Document/:id", element: <Document /> },
  ]);

  return (
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  );
}

export default App;
