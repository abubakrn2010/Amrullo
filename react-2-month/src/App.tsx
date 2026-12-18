import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Pages/Layout'
import Home from './Pages/Home'
import About from './Pages/About'
import Login from './Pages/Login'
import Authflow from './Pages/Authflow'
import Register from './Pages/Register'
import Contacts from './Pages/Contacts'
import Folders from './Pages/Folders'

const App = () => {
  const routes=createBrowserRouter([{path:"/",
    element:<Layout/>,
    children:[
      {
        index:true,
        element:
        <Authflow>
          <Home/>
        </Authflow>

      },{
        path:"/about",
        element:
        <Authflow>
          <About/>

        </Authflow>
      },
      {
        path:"/contacts",
        element:
        <Authflow>
          <Contacts/>

        </Authflow>
      },
      {
        path:"/folders",
        element:
        <Authflow>
          <Folders/>

        </Authflow>
      }
    ]
  },{
        path:"/login",
        element:
        
        <Login/>
      },{
        path:"/register",
        element:<Register/>
      }])
  return (
    <div>
      <RouterProvider router={routes}/>
    </div>
  )
}

export default App