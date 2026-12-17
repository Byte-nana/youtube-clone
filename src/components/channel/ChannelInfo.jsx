import ChannelAvatar from './ChannelAvatar.jsx';

export default function ChannelInfo({ image, title, subscriberCount }) {
  return (
    <div>
      <ChannelAvatar image={image} />
      <p>{title}</p>
      {subscriberCount && <p>subscriber: {subscriberCount}</p>}
    </div>
  );
}
