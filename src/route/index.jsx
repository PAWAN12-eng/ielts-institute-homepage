import { createBrowserRouter } from "react-router-dom";
import App from "../App";

const routepage = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
]);

export default routepage;
