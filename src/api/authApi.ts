import { apiClient } from "./axios"

export const registerUser = async (data: {
    name: string
    email: string
    password: string
}) => {
    const response = await apiClient.post("/users/register", data)
    return response.data
}

export const loginUser = async (data: {
    email: string
    password: string
}) => {
    const response = await apiClient.post("/users/login", data)
    return response.data
}
