import { apiClient } from "./axios"

export interface User {
  id: string
  first_name: string
  last_name: string
  email: string
}

export interface UserCreate {
  first_name: string
  last_name: string
  email: string
  password: string
}

export interface UserLogin {
  email: string
  password: string
}

export interface LoginResponse {
  access_token: string
  token_type: string
}

export const registerUserApi = async (userData: UserCreate): Promise<User> => {
  const response = await apiClient.post("/api/users/register", userData)
  return response.data
}

export const loginUserApi = async (userData: UserLogin): Promise<LoginResponse> => {
  const response = await apiClient.post("/api/users/login", userData)
  return response.data
}
