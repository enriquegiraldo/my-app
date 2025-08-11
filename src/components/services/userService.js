import axios from 'axios';

export const getUserProfile = async (userId) => {
  try {
    const response = await axios.get(`/api/users/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching user profile', error);
    return null;
  }
};

export const updateUserProfile = async (userId, userData) => {
  try {
    const response = await axios.put(`/api/users/${userId}`, userData);
    return response.data;
  } catch (error) {
    console.error('Error updating user profile', error);
    return null;
  }
};