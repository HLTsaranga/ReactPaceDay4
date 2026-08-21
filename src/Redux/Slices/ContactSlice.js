import {createSlice} from "@reduxjs/toolkit";

const initialState = {
  items:[],
  formData:{
    name:"",
    email:"",
    message:"",
  },

  editIndex: null,
  status: "idle", //'idel' / 'loading' / 'succeeded' / 'failed'
  error: null,
};

export const contactSlice = createSlice({
    name:"contact",
    initialState,
    reducers:{
        //updates individual form fields dynamically based on input 
        updateField:(state, action) => {
          const {name, value} = action.payload;
          state.formData[name] = value;      
        },
        //resets the form back to empty initial state
        resetForm: (state) => {
            state.formData = initialState.formData;
            state.status = "idle";
            state.error = null;
        },

        saveContact:(state) => {
            if(state.editIndex !== null){
                state.items[state.editIndex] = state.formData;
                state.editIndex = null; //Reset edit mode after saving
            } else {
                state.items.push({...state.formData});

            }
            //reset form data and status after sucessful save
            state.formData = initialState.formData;
            state.status = "Succeeded"
            },
        
        setEditIndex: (state, action) => {
            const index = action.payload;
            state.editIndex = index;
            state.formData = state.items[index]; // Load existing data
        },
        //Deletes a contact by index
        deleteContact: (state, action) => {
            const index = action.payload;
            state.items.splice(index, 1);

            //if the item being edited is deleted , reset the form
            if(state.editIndex === index){
               state.editIndex = null;
               state.formData = initialState.formData;     
            }
        },
        //Simulates form submission start
        submitFormStart: (state) =>{
            state.status = "loading";
            state.error = null;
        },

        //Simulates form submission sucess
        submitFormSuccess: (state) =>{
            state.status = "succeeded";
            state.formData = initialState.formData; //Clear form on suceessed
        },

        //simulates form submission failure
        submitFormFailure: (state, action) =>{
            state.status = "failed";
            state.error = action.payload;
        },
    },   
    });

    export const{
        updateField,
        resetForm,
        saveContact,
        setEditIndex,
        deleteContact,
        submitFormStart,
        submitFormSuccess,
        submitFormFailure,

    } = contactSlice.actions;

    export default contactSlice.reducer;