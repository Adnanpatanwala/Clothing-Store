import { createSlice } from "@reduxjs/toolkit";

const initialState = { 
    name:"",
    role : "",
    id : ""
}
export const UserSlice  = createSlice({
    name:"user",
    initialState,
    reducers : {
        addUsers: (state,action)=>{
            state.name = action.payload.name;
            state.id = action.payload.id;
            state.role = action.payload.role;
        },
    }

})

export const {addUsers} = UserSlice.actions; 
export default UserSlice.reducer;