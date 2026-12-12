import { createStore } from "react";

//Initial state
const initialState = {
    user: {
        username: "Manimk",
        balance: 25000,
    },
};

// Action
const addMoney = (amt) => ({
    type : "addMoney",
    payload : amt,
});

const removeMoney = (amt) => ({
    type: "removeMoney",
    payload: amt,
})

// Reducer

function reducer(state=initialState, action) {
    switch (action.type) {
        case "addMoney":
            return {
                user : {
                    username : state.user.username,
                    balance : state.user.balance + state.payload,
                },
            };
            break;
        
        case "removeMoney":
            return {
                user : {
                    username : state.user.username,
                    balance : state.user.balance - state.payload,
                },
            };
            break;

        default:
            return state;
    }
}


const store = createStore(reducer);
export default store;

