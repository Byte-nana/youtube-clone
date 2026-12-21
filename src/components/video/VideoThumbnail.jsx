export default function VideoThumbnail({ image }) {
  return (
    <div className='block aspect-video rounded-xl overflow-hidden'>
      <img
        src={image}
        alt='video thumbnail'
        className='w-full h-full object-cover'
      />
    </div>
  );
}
