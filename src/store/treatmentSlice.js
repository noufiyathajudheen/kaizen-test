import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { deleteTreatment, getTreatments, addTreatment } from "../api/treatment";

const initialState = {
  status: "idle",
  treatments: [],
  error: null,
};

export const fetchTreatments = createAsyncThunk(
  "treatment/fetchTreatments",
  async () => {
    const response = await getTreatments();
    return response;
  }
);

export const removeTreatment = createAsyncThunk(
  "treatment/removeTreatment",
  async (id) => {
    await deleteTreatment(id);
    return id;
  }
);

export const createTreatment = createAsyncThunk(
  "treatment/createTreatment",
  async (treatment, { getState, rejectWithValue }) => {
    const state = getState().treatment;
    const exists = state.treatments.some(
      (t) => t.name.toLowerCase() === treatment.name.toLowerCase()
    );
    if (exists) {
      return rejectWithValue(`Treatment "${treatment.name}" already exists!`);
    }
    const response = await addTreatment(treatment);
    return response;
  }
);

const treatmentSlice = createSlice({
  name: "treatment",
  initialState,
  reducers: {
    updateStatus: (state) => {
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchTreatments.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchTreatments.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.treatments = action.payload;
      })
      .addCase(fetchTreatments.rejected, (state) => {
        state.status = "failed";
      })
      .addCase(createTreatment.pending, (state) => {
        state.status = "loading";
      })
      .addCase(createTreatment.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.treatments.push(action.payload);
        state.error = null;
      })
      .addCase(createTreatment.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to add treatment";
      })
      .addCase(removeTreatment.pending, (state) => {
        state.status = "loading";
      })
      .addCase(removeTreatment.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.treatments = state.treatments.filter(
          (t) => t.id !== action.payload
        );
      })
      .addCase(removeTreatment.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export const { updateStatus } = treatmentSlice.actions;
export default treatmentSlice.reducer;
export const selectTreatments = (state) => state.treatment.treatments;
export const selectTreatmentError = (state) => state.treatment.error;
