import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter,RouterProvider,} from "react-router";
import Root from './Layouts/Root.jsx';
import Login from './Components/Login/Login.jsx';
import Register from './Components/Register/Register.jsx';
import Home from './Components/Home/Home.jsx';
import MyGroup from './Components/My Group/MyGroup.jsx';
import AllGroup from './Components/All Group/AllGroup.jsx';
import CreateGroup from './Components/Create Group/CreateGroup.jsx';
import AuthProvider from './context/AuthProvider.jsx';
import Users from './Components/Users/users.jsx';
import PrivateRoute from './Routes/PrivateRoute.jsx';
import GroupDetails from './Components/GroupDetails/GroupDetails.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        loader: ()=> fetch('http://localhost:3000/groups'),
        // Component: Home
        element:<Home></Home>
      },
      {
        path: 'login',
        Component: Login
      },
      {
        path: 'register',
        Component: Register
      },
      {
        path: 'my-groups',
        // Component: MyGroup
        element: <PrivateRoute> <MyGroup></MyGroup></PrivateRoute>
      },
      {
        path: 'all-groups',
        // Component: AllGroup
         loader: ()=> fetch('http://localhost:3000/groups'),
        element: <PrivateRoute><AllGroup></AllGroup></PrivateRoute>
      },
      {
        path: 'groups/:id',
        loader: ({ params }) =>
          fetch(`http://localhost:3000/groups/${params.id}`),
         element: <GroupDetails />,
     },
      {
        path: 'create-groups',
        element: <PrivateRoute> <CreateGroup></CreateGroup></PrivateRoute>
        // CreateGroup
      },
      {
        path: 'users',
        loader: () => fetch('http://localhost:3000/users'),
        element: <PrivateRoute> <Users></Users> </PrivateRoute>
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)



