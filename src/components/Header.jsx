import { BsYoutube } from 'react-icons/bs';
import avatar from '../assets/avatar.png';
import Profile from './Profile.jsx';
import Searchbar from './Searchbar.jsx';
import { Link } from 'react-router';

export default function Header() {
  return (
    <header>
      <Link to='/'>
        <h1>
          <BsYoutube />
          <span>youtube</span>
        </h1>
      </Link>
      <Searchbar />
      <Profile image={avatar} title='avatar' />
    </header>
  );
}
