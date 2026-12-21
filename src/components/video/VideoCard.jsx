import { useNavigate } from 'react-router';

const variants = {
  home: 'flex flex-col gap-2',
  search: 'grid grid-cols-2 mx-auto gap-4 lg:max-w-4/5 ',
};

export default function VideoCard({ id, variant = 'home', children }) {
  let navigate = useNavigate();

  const handleClick = () => {
    navigate(`/videos/detail/${id}`);
  };

  return (
    <section
      onClick={handleClick}
      className={`p-4  rounded-xl overflow-hidden duration-300 ease-in hover:bg-bg-accent ${variants[variant]} `}
    >
      {children}
    </section>
  );
}
