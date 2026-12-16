import { Outlet } from 'react-router';
import Header from '../components/Header.jsx';

export default function Home() {
  return (
    <div>
      <Header />
      <Outlet />
    </div>
  );
}
