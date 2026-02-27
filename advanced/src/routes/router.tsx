import { createBrowserRouter } from "react-router-dom";
import { Layout } from "../layout/layout";

export const router=createBrowserRouter([
    {
        element:<Layout/>,
        children:[
            {path:"/",element:<h1>hi page</h1>}
        ]
    }
])