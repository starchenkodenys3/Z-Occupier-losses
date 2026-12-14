import axios from 'axios';

export const apiClient = axios.create({
    baseURL: 'https://russianwarship.rip/api/v2',
    headers: {
        'Content-Type': 'application/json',
    },
})