import { useNavigate } from 'react-router';

const variants = {
  home: 'flex flex-col',
};

export default function VideoCard({ id, variant = 'home', children }) {
  let navigate = useNavigate();

  const handleClick = () => {
    navigate(`/videos/detail/${id}`);
  };

  return (
    <section
      onClick={handleClick}
      className={`${variants[variant]} p-4 gap-2 rounded-xl overflow-hidden duration-300 ease-in hover:bg-bg-accent`}
    >
      {children}
    </section>
  );
}
