import './App.css';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import Home from '../page/Home';
import Video from '../page/Video';
import VideoDetail from '../page/VideoDetail';

const router = createBrowserRouter([
  {
    path: '/',
    Component: Home,
    children: [
      { path: 'video', Component: Video },
      {
        path: 'video/:videoId',
        Component: VideoDetail,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router}></RouterProvider>;
}

export default App;
