import { configureStore } from "@reduxjs/toolkit";
import documentReducer from "./Slices/documentSlice";

export const store = configureStore({
  reducer: {
    document: documentReducer,
  },
});
