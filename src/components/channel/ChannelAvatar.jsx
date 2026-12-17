export default function ChannelAvatar({ image }) {
  return (
    <img
      src={image}
      alt='avatar'
      style={{ width: '30px', height: '30px', borderRadius: '50%' }}
    ></img>
  );
}
