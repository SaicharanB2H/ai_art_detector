import axios from 'axios';

export const API_BASE_URL = 'http://172.20.192.170:8000';

export const analyzeImage = async (file) => {
  const formData = new FormData();
  formData.append('image', file);

  try {
    const response = await axios.post(`${API_BASE_URL}/predict`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      
      throw new Error(error.response.data.detail || 'Failed to analyze image. Please try again.');
    } else if (error.request) {
     
      throw new Error('Backend unavailable. Make sure the server is running on localhost:8000.');
    } else {
     
      throw new Error('An error occurred. Please try again.');
    }
  }
};
