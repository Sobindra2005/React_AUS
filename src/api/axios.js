import axios from "axios";

export const VougeAPI = axios.create({
    baseURL: 'https://ecommerce-backend-pgic.onrender.com',
    timeout: 20000,
    timeoutErrorMessage: 'Timeout Exceed'
})

export const fetchHomePage = async () => {
    const response = await VougeAPI.get('api/v1/content/home');
    return response.data.data
}

