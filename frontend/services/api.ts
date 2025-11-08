import axios, { AxiosInstance } from 'axios';
import Constants from 'expo-constants';
import { Pin, CreatePinRequest, NearbyPinsRequest, User, APIResponse } from '@/types';

/**
 * API Service for BottlesYo backend communication
 * Handles all HTTP requests to AWS Lambda functions via API Gateway
 */
class APIService {
  private client: AxiosInstance;

  constructor() {
    // Get API URL from environment or use placeholder
    const apiUrl = Constants.expoConfig?.extra?.apiUrl ||
                   process.env.API_BASE_URL ||
                   'http://localhost:3000';

    this.client = axios.create({
      baseURL: apiUrl,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor for auth token (TODO: implement after Cognito setup)
    this.client.interceptors.request.use(
      async (config) => {
        // const token = await getAuthToken(); // TODO: Implement
        // if (token) {
        //   config.headers.Authorization = `Bearer ${token}`;
        // }
        return config;
      },
      (error) => Promise.reject(error)
    );
  }

  /**
   * Health check endpoint
   */
  async healthCheck(): Promise<APIResponse<{ status: string }>> {
    const response = await this.client.get('/health');
    return response.data;
  }

  /**
   * Create a new bottle pin
   */
  async createPin(data: CreatePinRequest): Promise<APIResponse<Pin>> {
    const response = await this.client.post('/pins', data);
    return response.data;
  }

  /**
   * Get nearby pins based on location
   */
  async getNearbyPins(params: NearbyPinsRequest): Promise<APIResponse<Pin[]>> {
    const response = await this.client.get('/pins/nearby', { params });
    return response.data;
  }

  /**
   * Claim a pin (reserves it for 30 minutes)
   */
  async claimPin(pinId: string): Promise<APIResponse<Pin>> {
    const response = await this.client.post(`/pins/${pinId}/claim`);
    return response.data;
  }

  /**
   * Confirm pickup at location
   */
  async confirmPickup(pinId: string): Promise<APIResponse<Pin>> {
    const response = await this.client.post(`/pins/${pinId}/confirm-pickup`);
    return response.data;
  }

  /**
   * Mark pin as completed
   */
  async completePin(pinId: string): Promise<APIResponse<Pin>> {
    const response = await this.client.post(`/pins/${pinId}/complete`);
    return response.data;
  }

  /**
   * Get user profile
   */
  async getUser(userId: string): Promise<APIResponse<User>> {
    const response = await this.client.get(`/users/${userId}`);
    return response.data;
  }
}

export const apiService = new APIService();
