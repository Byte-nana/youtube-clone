import { IoSearchOutline } from 'react-icons/io5';

export default function Searchbar() {
  return (
    <form>
      <input type='text' name='search' id='search' />
      <button type='submit'>
        <IoSearchOutline />
      </button>
    </form>
  );
}
