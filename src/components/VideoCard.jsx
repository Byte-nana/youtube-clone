import { useNavigate } from 'react-router';

export default function VideoCard({ id, image, title, children }) {
  let navigate = useNavigate();

  const handleClick = () => {
    navigate(`/videos/detail/${id}`);
  };

  return (
    <section onClick={handleClick}>
      <img src={image} alt='thumbnails' />
      <h2>{title}</h2>
      {children}
    </section>
  );
}
