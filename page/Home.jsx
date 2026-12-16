import { Outlet } from 'react-router';
import Header from '../src/components/Header';

export default function Home() {
  return (
    <div>
      <Header />
      <Outlet />
    </div>
  );
}
