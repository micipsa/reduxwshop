import { INCREMENT, DECREMENT } from "../ActionType/counterActionType";

// Action creator pour incrémenter le counter
// Accepte un paramètre optionnel 'pas' (step), 1 par défaut
export const increment =(pas) =>{
    return {type:INCREMENT, payload: pas}
}

// Action creator pour décrémenter le counter
// Accepte un paramètre optionnel 'pas' (step), 1 par défaut
export const decrement =(pas) =>{
    return {type:DECREMENT, payload: pas}
}
