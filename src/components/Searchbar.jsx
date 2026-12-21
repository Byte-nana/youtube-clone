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
    <form
      onSubmit={handleSubmit}
      className='max-w-2/4 flex-auto flex items-center h-10 border-2 border-neutral-800 rounded-full text-xl overflow-hidden'
    >
      <input
        className='min-w-0 flex-1 h-full px-4 rounded-l-full'
        type='text'
        name='search'
        id='search'
        value={text}
        onChange={handleChange}
      />
      <button
        type='submit'
        className='h-full shrink-0 px-4 bg-bg-accent text-2xl'
      >
        <IoSearchOutline />
      </button>
    </form>
  );
}
