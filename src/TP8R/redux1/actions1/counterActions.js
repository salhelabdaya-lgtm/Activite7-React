import { INCREMENT, DECREMENT, RESET } from "../actionTypes";

export const increment = (step) => {
    return {
        type: INCREMENT,
        payload: step
    };
};

export const decrement = (step) => {
    return {
        type: DECREMENT,
        payload: step
    };
};

export const reset = () => {
    return {
        type: RESET
    };
};