import ChannelAvatar from './ChannelAvatar.jsx';

const variants = {
  search: 'text-xs',
};

export default function ChannelInfo({
  image,
  size,
  title,
  subscriberCount,
  variant,
}) {
  return (
    <article className='flex items-center gap-2'>
      <ChannelAvatar image={image} size={size} />
      <div>
        <p className={`${variants[variant]}`}>{title}</p>
        {subscriberCount && (
          <p className='text-sm text-text-accent'>
            subscriber: {subscriberCount}
          </p>
        )}
      </div>
    </article>
  );
}
