export default function Profile({ image, title }) {
  return (
    <img src={image} alt={title} style={{ width: '30px', height: '30px' }} />
  );
}
