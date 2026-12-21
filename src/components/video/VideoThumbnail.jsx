export default function VideoThumbnail({ image }) {
  return (
    <img
      src={image}
      alt='video thumbnail'
      className='block w-full aspect-video rounded-xl '
    />
  );
}
