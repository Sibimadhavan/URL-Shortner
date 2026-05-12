import React, { useState } from 'react';
import { shortenUrl } from '../services/api';

const UrlInput = ({ onUrlShortened }) => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!url.trim()) {
        throw new Error('Please enter a URL');
      }

      // Basic URL validation
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        throw new Error('URL must start with http:// or https://');
      }

      const result = await shortenUrl(url);
      onUrlShortened(result);
      setUrl(''); // Clear the input
    } catch (err) {
      setError(err.message || 'An error occurred while shortening the URL');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="url-input-container">
      <form onSubmit={handleSubmit}>
        <div className="url-input-group">
          <input
            type="text"
            className="url-input"
            placeholder="Enter a long URL to shorten..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button
            type="submit"
            className="shorten-button"
            disabled={loading}
          >
            {loading ? 'Shortening...' : 'Shorten URL'}
          </button>
        </div>
        {error && <div className="error-message">{error}</div>}
      </form>
    </div>
  );
};

export default UrlInput;