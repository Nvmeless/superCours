import { configureStore, createSlice } from "@reduxjs/toolkit";


// SGBDR
// SGBD > No NoSQL // Key => valeur > Arbre / Hash

const potichiengSlice = createSlice({
    name:"potichien",
    initialState:[
        {
            id:"mieux",
            name:"boubou",
            src:"https://cdn.doyou.com/wp/2017/01/dog-meme-11.jpg"
        },
        {
            id:"idToofik",
            name: "Toufik",
            src:"https://i.pinimg.com/736x/a0/2c/a0/a02ca0e9ef56ef05a1098f7ff953a2f2.jpg"
        }
    ],
    reducers:{
        addPotidog:(state, action) => {
            const newDoggo = {
                id:Date.now(),
                name: action.payload.name ?? "Chienchien",
                src: action.payload.src
            }
            state.push(newDoggo);   
        },
        removePotidogPartiTroto:(state, action) => {
            return state.filter((x) => { return x.id !== action.payload.id})
        }
    }}
)



export const store = configureStore({
    reducer:{
        potidogSlice: potichiengSlice.reducer,
    }
})

export const {addPotidog, removePotidogPartiTroto} = potichiengSlice.actions;