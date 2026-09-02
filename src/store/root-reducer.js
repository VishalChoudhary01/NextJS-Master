import { combineReducers } from "@reduxjs/toolkit";
import uiReducer from "@/features/ui/ui.slice";

const rootReducer = combineReducers({
    ui: uiReducer,
});

export default rootReducer;
