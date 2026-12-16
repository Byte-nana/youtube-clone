import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import Home from './pages/Home.jsx';
import Videos from './pages/Videos.jsx';
import VideoDetail from './pages/VideoDetail.jsx';
import './App.css';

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
