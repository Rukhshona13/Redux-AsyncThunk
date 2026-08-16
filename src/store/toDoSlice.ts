import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

const api="https://to-dos-api.softclub.tj/api/to-dos"




const initialState = {
  value: [],
  isLoading:false
}



export const getData=createAsyncThunk("toDoSlice/getData",async ()=>{
    try {
       const {data}=await axios.get(api)
       return data.data 
    } catch (error) {
        console.log(error)
    }
})


export const deleteUser=createAsyncThunk("toDoSlice/deleteUser",async (id,{dispatch})=>{
    try {
        await axios.delete(`${api}?id=${id}`)
        dispatch(getData())
    } catch (error) {
        console.log(error)
    }
})




export const addUser=createAsyncThunk("toDoSlice/addUser",async (obj,{dispatch})=>{
    try {
        await axios.post(api,obj)
        dispatch(getData())
    } catch (error) {
        console.log(error)
    }
})


export const editUser=createAsyncThunk("toDoSlice/editUser",async (obj,{dispatch})=>{
    try {
        await axios.put(`${api}?id=${obj.id}`,obj)
        dispatch(getData())
    } catch (error) {
        console.log(error)
    }
})



export const completed=createAsyncThunk("toDoSlice/completed",async (id,{dispatch})=>{
    try {
        await axios.put(`${api}?id=${id}`)
        dispatch(getData())
    } catch (error) {
        console.log(error)
    }
})



export const toDoSlice = createSlice({
  name: 'redux',
  initialState,
  reducers: {
    
  },
  extraReducers:(builder)=>{
    builder.addCase(getData.pending,(state,action)=>{
        state.isLoading=true
    })
    .addCase(getData.fulfilled,(state,action)=>{
        state.isLoading=false
state.value=action.payload
    })
    .addCase(getData.rejected,(state,action)=>{
        state.isLoading=false
    })
  },
  
})



export const todoSlice= toDoSlice.reducer