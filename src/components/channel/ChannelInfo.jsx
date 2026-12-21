import ChannelAvatar from './ChannelAvatar.jsx';

export default function ChannelInfo({ image, title, subscriberCount }) {
  return (
    <article className='flex items-center gap-2'>
      <ChannelAvatar image={image} />
      <p className='text-sm'>{title}</p>
      {subscriberCount && <p>subscriber: {subscriberCount}</p>}
    </article>
  );
}
