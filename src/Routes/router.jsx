import { createBrowserRouter } from 'react-router-dom'
import App from "../App"
import Home from "../pages/home/home"
import DragonBall from "../pages/home/home"
import Naruto from "../pages/about/about"
import Contact from "../pages/contact/contact"

const router = createBrowserRouter( [
    {
        path: '/',
        element: <App/>,
        children: [
            { index: true, element: <DragonBall/> },
            { path: 'about', element: <Naruto/> },
            { path: 'contact', element: <Contact/> }
        ]
    }
] )


export default router
