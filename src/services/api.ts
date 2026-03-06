

const API_URL = "http://localhost:5021/api";

async function apiCall(endpoint: string, method = 'GET', data?: any) {
    const token = localStorage.getItem('token');

    const options: any = {
        method,
        headers: {
            'Content-Type': 'application/json',
        }
    };

    if (token) {
        options.headers['Authorization'] = `Bearer ${token}`;
    }

    if (data !== undefined) {
        options.body = JSON.stringify(data);
    }

    const response = await fetch(`${API_URL}${endpoint}`, options);

    if (!response.ok) {
        throw new Error('Something went wrong');
    }


    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
        return response.json();
    }

    return null;
}

export default apiCall;