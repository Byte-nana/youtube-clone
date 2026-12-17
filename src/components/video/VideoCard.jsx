import { useNavigate } from 'react-router';

export default function VideoCard({ id, children }) {
  let navigate = useNavigate();

  const handleClick = () => {
    navigate(`/videos/detail/${id}`);
  };

  return <section onClick={handleClick}>{children}</section>;
}
