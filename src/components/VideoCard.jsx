export default function VideoCard({ image, title, children }) {
  return (
    <section>
      <img src={image} alt='thumbnails' />
      <h2>{title}</h2>
      {children}
    </section>
  );
}
