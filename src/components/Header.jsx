import { BsYoutube } from 'react-icons/bs';
import Profile from './Profile';
import avatar from '../assets/avatar.png';
import Searchbar from './Searchbar';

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
