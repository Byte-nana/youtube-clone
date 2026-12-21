export default function ChannelAvatar({ image, size }) {
  return (
    <img
      src={image}
      alt='avatar'
      style={{ width: `${size}px`, height: `${size}px`, borderRadius: '50%' }}
    ></img>
  );
}
