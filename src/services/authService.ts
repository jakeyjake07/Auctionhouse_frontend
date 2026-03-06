
import apiCall from './api';
import type { LoginDto, RegisterDto } from '../types/Types';

const authService = {
    login: (data: LoginDto) => apiCall('/User/login', 'POST', data),
    register: (data: RegisterDto) => apiCall('/User/register', 'POST', data)
};

export default authService;