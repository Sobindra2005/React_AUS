import axios from "axios";

export const VougeAPI = axios.create({
    baseURL: 'http://localhost:5000',
    timeout: 20000,
    timeoutErrorMessage: 'Timeout Exceed'
})

export const fetchHomePage = async () => {
    const response = await VougeAPI.get('api/v1/content/home');
    return response.data.data
}

export const searchProducts = async (params) => {
    const response = await VougeAPI.get('api/v1/products',{
        params:params
    });
    return response.data.data;
}

export const getProductDetails = async (slug)=>{
    const response = await VougeAPI.get(`api/v1/products/${slug}`);

    return response.data.data;
}