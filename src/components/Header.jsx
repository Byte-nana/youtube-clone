import { BsYoutube } from 'react-icons/bs';
import avatar from '../assets/avatar.png';
import Searchbar from './Searchbar.jsx';
import { Link } from 'react-router';

export default function Header() {
  return (
    <header className='flex justify-between items-center p-4 gap-x-4'>
      <Link to='/'>
        <h1 className='flex items-center gap-2 text-2xl font-semibold  '>
          <BsYoutube className='text-4xl text-accent' />
          <span>YouTube</span>
        </h1>
      </Link>
      <Searchbar />
      <Link to='/'>
        <img src={avatar} alt='avatar' className='w-8 rounded-full' />
      </Link>
    </header>
  );
}
