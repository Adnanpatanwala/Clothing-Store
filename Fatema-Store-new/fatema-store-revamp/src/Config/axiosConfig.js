import axios from "axios";


const  axiosInstance = axios.create({
    baseURL:"http://localhost:6000",
    headers:{
        'Content-Type' : 'application/json',
    },
    withCredentials : true,
    timeout:5000
    
})

export default axiosInstance;