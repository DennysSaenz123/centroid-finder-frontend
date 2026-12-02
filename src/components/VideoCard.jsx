import { Link } from 'react-router-dom';
import { thumbnailUrl } from '../api';

export default function VideoCard({ filename, onDelete, deleting }) {
  return (
    <div className="video-card">
      <Link to={`/preview/${encodeURIComponent(filename)}`}>
        <img
          src={thumbnailUrl(filename)}
          alt={`Thumbnail for ${filename}`}
          loading="lazy"
          width="240"
        />
        <p>{filename}</p>
      </Link>
      <button
        type="button"
        className="delete-btn"
        onClick={() => onDelete(filename)}
        disabled={deleting}
        aria-label={`Delete ${filename}`}
      >
        {deleting ? '…' : '🗑'}
      </button>
    </div>
  );
}