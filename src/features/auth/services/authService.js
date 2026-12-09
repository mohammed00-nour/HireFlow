
import api from "../../../api/axios";
import { API_ENDPOINTS } from "../../../api/endpoints";

// Login
export const login = async (email, password) => {
    try {
        const response = await api.post(
            API_ENDPOINTS.AUTH.LOGIN,
            {
                email,
                password,
            }
        );

        return response.data;
    } catch (error) {
        console.error("Login error:", error);
        throw error;
    }
};

// Register
export const register = async (userData) => {
    try {
        const response = await api.post(
            API_ENDPOINTS.AUTH.REGISTER,
            userData
        );

        return response.data;
    } catch (error) {
        console.error("Register error:", error);
        throw error;
    }
};

// Refresh Token
export const refreshToken = async (token) => {
    try {
        const response = await api.post(
            API_ENDPOINTS.AUTH.REFRESH,
            {
                refreshToken: token,
            }
        );

        return response.data;
    } catch (error) {
        console.error("Refresh token error:", error);
        throw error;
    }
};
