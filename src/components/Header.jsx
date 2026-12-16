import { BsYoutube } from 'react-icons/bs';
import avatar from '../assets/avatar.png';
import Profile from './Profile.jsx';
import Searchbar from './Searchbar.jsx';

export default function Header() {
  return (
    <header>
      <h1>
        <BsYoutube />
        <span>youtube</span>
      </h1>
      <Searchbar />
      <Profile image={avatar} title='avatar' />
    </header>
  );
}
