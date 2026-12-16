import './App.css';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import Home from '../page/Home.jsx';
import Videos from '../page/Videos.jsx';
import VideoDetail from '../page/VideoDetail.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    Component: Home,
    children: [
      { path: 'videos/:search', Component: Videos },
      {
        path: 'videos/detail/:videoId',
        Component: VideoDetail,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router}></RouterProvider>;
}

export default App;
