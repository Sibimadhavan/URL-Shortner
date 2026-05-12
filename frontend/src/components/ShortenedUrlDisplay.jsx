import React, { useState } from 'react';

const ShortenedUrlDisplay = ({ shortUrl, shortCode, originalUrl, expirationTime, onCopy }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortUrl)
      .then(() => {
        setCopied(true);
        if (onCopy) onCopy(shortUrl, shortCode);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch((err) => {
        console.error('Failed to copy: ', err);
      });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  };

  return (
    <div className="result-container">
      <h3 className="result-header">Your Shortened URL</h3>
      <div className="result-content">
        <div className="short-url-display">{shortUrl}</div>
        <button className="copy-button" onClick={copyToClipboard}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      {originalUrl && (
        <div className="original-url-info">Original: {originalUrl}</div>
      )}
      {expirationTime && (
        <div className="expiration-info">
          Expires at: {formatDate(expirationTime)}
        </div>
      )}
    </div>
  );
};

export default ShortenedUrlDisplay;
