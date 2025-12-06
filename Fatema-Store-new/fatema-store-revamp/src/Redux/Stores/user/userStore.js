import { configureStore } from "@reduxjs/toolkit";
import UserSlice  from "../../Slices/user/userSlices";
import  productStore  from "../../Slices/products/Products";
import tokenMiddleWare from "../../../middleware/AuthToken/authMiddleware"
import  AuthStore  from "../../Slices/AuthSlice/Auth";

export const store =  configureStore({
    reducer : {
      user : UserSlice,
      products : productStore,
      Auth : AuthStore,
    },
    middleware : (getDefaultMiddleware) => getDefaultMiddleware().concat(tokenMiddleWare)

})