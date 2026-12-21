import RelatedVideos from '../components/video/RelatedVideos.jsx';
import VideoContent from '../components/video/VideoContent.jsx';

export default function VideoDetail() {
  return (
    <div className='lg:grid lg:grid-cols-[2fr_1fr] gap-4'>
      <VideoContent />
      <RelatedVideos />
    </div>
  );
}
