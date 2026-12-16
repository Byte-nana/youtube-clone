import { useState } from 'react';
import { useNavigate } from 'react-router';
import { IoSearchOutline } from 'react-icons/io5';

export default function Searchbar() {
  let navigate = useNavigate();

  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (text.trim().length <= 0) return;
    navigate(`/videos/${text}`);
  };

  const handleChange = (e) => setText(e.target.value);

  return (
    <form onSubmit={handleSubmit}>
      <input
        type='text'
        name='search'
        id='search'
        value={text}
        onChange={handleChange}
      />
      <button type='submit'>
        <IoSearchOutline />
      </button>
    </form>
  );
}
