import { configureStore } from "@reduxjs/toolkit";
import treatmentSlice from "./treatmentSlice";

export const store = configureStore({
  reducer: {
    treatment: treatmentSlice,
  },
});
