import { createBrowserRouter } from 'react-router-dom'
import App from "../App"
import DragonBall from "../pages/home/home"
import Naruto from "../pages/about/about"
import Cowboy from "../pages/contact/contact"

const router = createBrowserRouter( [
    {
        path: '/',
        element: <App/>,
        children: [
            { index: true, element: <DragonBall/> },
            { path: 'about', element: <Naruto/> },
            { path: 'contact', element: <Cowboy/> }
        ]
    }
] )


export default router
