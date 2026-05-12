const API_BASE_URL = '';

export const shortenUrl = async (longUrl) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/urls/shorten`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ original_url: longUrl }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || 'Failed to shorten URL');
    }

    return await response.json();
  } catch (error) {
    console.error('Error shortening URL:', error);
    throw error;
  }
};

export const fetchAllUrls = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/urls/admin/all-urls`);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail?.message || 'Failed to fetch all URLs');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching all URLs:', error);
    throw error;
  }
};
