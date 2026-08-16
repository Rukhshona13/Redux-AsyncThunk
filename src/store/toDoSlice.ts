import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const api="https://to-dos-api.softclub.tj/api/to-dos"

const initialState={
    value:[],
    isLoading:false
}


export const getUsers=createAsyncThunk("toDoSlice/getUsers", async (name="")=>{
    try {
        let {data}=await axios.get(`${api}?query=${name}`)
        return data.data
    } catch (error) {
        console.log(error)
    }
})



export const deleteUser=createAsyncThunk("toDoSlice/deleteUser", async (id,{dispatch})=>{
    try {
        await axios.delete(`${api}?id=${id}`)
dispatch(getUsers())
    } catch (error) {
        console.log(error)
    }
})




export const addUser=createAsyncThunk("toDoSlice/addUser", async (obj,{dispatch})=>{
    try {
        await axios.post(api,obj)
dispatch(getUsers())
    } catch (error) {
        console.log(error)
    }
})

export const editUser=createAsyncThunk("toDoSlice/editUser", async (obj,{dispatch})=>{
    try {
        await axios.put(`${api}?id=${obj.id}`,obj)
dispatch(getUsers())
    } catch (error) {
        console.log(error)
    }
})



export const tstatus=createAsyncThunk("toDoSlice/tstatus", async (id,{dispatch})=>{
    try {
        await axios.put(`https://to-dos-api.softclub.tj/completed?id=${id}`)
dispatch(getUsers())
    } catch (error) {
        console.log(error)
    }
})


export const toDoSlice=createSlice({
    name:"redux",
    initialState,
    reducers:{

    },
extraReducers:(builder)=>{
builder.addCase(getUsers.pending,(state,action)=>{
    state.isLoading=true
})
.addCase(getUsers.fulfilled,(state,action)=>{
    state.isLoading=false
state.value=action.payload
})
.addCase(getUsers.rejected,(state,action)=>{
    state.isLoading=false
})
}

})


export const todoSlice=toDoSlice.reducer

