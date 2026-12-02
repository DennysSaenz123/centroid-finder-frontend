import { useCallback, useEffect, useState } from 'react';
import { getVideos, deleteVideo } from '../api';
import VideoCard from '../components/VideoCard';
import UploadButton from '../components/UploadButton';

export default function VideoList() {
  const [videos, setVideos] = useState([]);
  const [deletingName, setDeletingName] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function handleDelete(filename) {
    if (!window.confirm(`Delete "${filename}" and its results? This can't be undone.`)) return;
    setDeletingName(filename);
    try {
      await deleteVideo(filename);
      setVideos(prev => prev.filter(v => v !== filename));
      setError(null);
    } catch (e) {
      setError(e.message);
    } finally {
      setDeletingName(null);
    }
  }
  
  const loadVideos = useCallback(() => {
  return getVideos()
    .then(data => {
      if (!Array.isArray(data)) throw new Error('Unexpected response from server');
      setVideos(data);
      setError(null); // clear any old error once a load succeeds
    })
    .catch(e => setError(e.message))
    .finally(() => setLoading(false));
  }, []);

  useEffect(() => { loadVideos(); }, [loadVideos]);

  return (
    <main>
      <h1 className="page-title">Video Chooser</h1>
      <p className="subtitle">Pick a video to preview and process.</p>

      <UploadButton onUploaded={loadVideos} />

      {loading && <p className="notice">Loading videos...</p>}
      {error && <p className="status error">Error: {error}</p>}
      {!loading && !error && videos.length === 0 && <p className="notice">No videos found.</p>}

      <ul className="video-grid">
        {videos.map(v => (
          <li key={v}>
            <VideoCard filename={v} onDelete={handleDelete} deleting={deletingName === v} />
          </li>
        ))}
      </ul>
    </main>
  );
}