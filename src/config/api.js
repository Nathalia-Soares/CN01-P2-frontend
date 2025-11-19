// Configuração da API
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

export const API_ENDPOINTS = {
  ALUNOS: `${API_BASE_URL}/api/alunos`,
  HEALTH: `${API_BASE_URL}/health`
};

export default API_BASE_URL;
