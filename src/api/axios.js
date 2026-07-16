import axios from 'axios'

const createApi = () => axios.create({
    baseURL: 'https://shop-geeks.up.railway.app/api/v1/',
})

const $mainApi = createApi()

const $authApi = createApi()

$authApi.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')

    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
})

export { $mainApi, $authApi }