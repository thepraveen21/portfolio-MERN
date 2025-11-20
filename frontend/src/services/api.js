import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Projects API
export const getProjects = async () => {
  try {
    const response = await axios.get(`${API_URL}/projects`);
    return response.data;
  } catch (error) {
    console.error('Error fetching projects:', error);
    throw error;
  }
};

export const getProject = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/projects/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching project:', error);
    throw error;
  }
};

export const createProject = async (projectData) => {
  try {
    const response = await axios.post(`${API_URL}/projects`, projectData);
    return response.data;
  } catch (error) {
    console.error('Error creating project:', error);
    throw error;
  }
};

// Skills API
export const getSkills = async () => {
  try {
    const response = await axios.get(`${API_URL}/skills`);
    return response.data;
  } catch (error) {
    console.error('Error fetching skills:', error);
    throw error;
  }
};

export const createSkill = async (skillData) => {
  try {
    const response = await axios.post(`${API_URL}/skills`, skillData);
    return response.data;
  } catch (error) {
    console.error('Error creating skill:', error);
    throw error;
  }
};

// Contact API
export const createContact = async (contactData) => {
  try {
    const response = await axios.post(`${API_URL}/contacts`, contactData);
    return response.data;
  } catch (error) {
    console.error('Error sending message:', error);
    throw error;
  }
};