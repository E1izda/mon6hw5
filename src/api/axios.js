import axios from 'axios'

const createApi = () => axios.create({
    baseURL: 'https://shop-geeks.up.railway.app/api/v1/',
})

const $mainApi = createApi()

export { $mainApi }