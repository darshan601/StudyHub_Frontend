import {http} from './http';
import type { AuthResponse, LoginRequest, RegisterRequest } from '../types/api';

export const AuthApi= {
    login: (data: LoginRequest) => http<AuthResponse>("api/auth/login", {
        method: "POST",
        body: JSON.stringify(data)
    }),

    register: (data: RegisterRequest) => http<AuthResponse>("api/auth/register", {
        method: "POST",
        body: JSON.stringify(data)
    }),
};