import { createBrowserRouter } from 'react-router-dom';
import { RouterProvider } from 'react-router-dom';
import { Route } from 'react-router-dom';
import { Link } from 'react-router-dom';
import LoginPage from './Pages/Login';
import RegistrationPage from './Pages/RegistrationPage';
import Test from './Pages/Test';
import ErrorPage from './Pages/ErrorPage';
import ExamplePage from './Pages/ExamplePage';
import NewListing from './Pages/NewListing';
import HomePage from './Pages/HomePage';
import PlaceBid from './Pages/placeBid';
import { NavbarCompoent } from './compoents/NavBar';
import ImageCarouselPreview from './compoents/ImageCarouselPreview';
import ImageCarousel from './compoents/ImageCarousel';
import ListingTimerCompoent from './compoents/ListingTimerCompoent';

//this router directs us to the react compoents that we create, 
//acting as our page travesal tree in our website. All react pages get loaded on entry,making swapping to new pages much faster
const router = createBrowserRouter([ //the create BrowserRouter needs to be defined else it won't redirect.
  {
    path: "/", //root path is `/LoginPage` and will search through that folder
    element:<LoginPage/>, //specifying the react compoent that I want to return to the app.jsx
  },
  {
    path:"/Test",
    element:<Test/>,
  },
  {
    path:"/examplePage",
    element:<ExamplePage/>
  },
  {
    path: "/registerUser",
    element:<RegistrationPage/>
  }
  ,
  {
    path: "/newListing",
    element:<NewListing/>
  }
  ,
  {
    path:"/home",
    element:<HomePage/>
  },
  {
    path:"/placeBid",
    element:<PlaceBid/>,
  },
  {
    path: "*",
    element:  <ErrorPage/>,
  },
]); 

function App() {
  console.log("in app.jsx");
  return (
    <>
      <div>
        <RouterProvider router={router}/>        
      </div>
    </>
  )
}

export default App
