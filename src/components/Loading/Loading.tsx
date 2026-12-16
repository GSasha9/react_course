import './Loading.scss';

function Loading() {
  return (
    <div className="loading">
      <div className="loading__spinner"></div>
      <p>Loading weather...</p>
    </div>
  );
}

export default Loading;
