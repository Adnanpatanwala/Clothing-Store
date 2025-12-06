import axiosInstance from "../Config/axiosConfig"

export const verifyEmail = async(name,email,verificationToken,setLoading,setData) =>{

    try {
        setLoading(true);
        const response = await axiosInstance.post("/api/v1/validate-email",{name:name,email:email,verificationToken:verificationToken});
        setLoading(false);
        setData({msg:response.data});
        console.log(response);
        
        
    } catch (error) {
        setLoading(false); 
        setData(error.response?.data?.error);
        
    }
}