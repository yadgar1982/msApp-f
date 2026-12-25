
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { http } from "../../components/Modules/http.js";

// Fetch all branches from the API
export const fetchBranch = createAsyncThunk(
  "branches/fetchBranch",
  async (_, { rejectWithValue }) => {
    try {
      const res = await http().get("/api/branch/read");
      return res.data;
    } catch (error) {
      console.error(
        "FETCH BRANCH ERROR:",
        error.response?.status,
        error.response?.data || error.message
      );

      return rejectWithValue(
        error.response?.data?.msg || "Failed to fetch branches"
      );
    }
  }
);

const initialState = {
  branches: [],
  selectedBranch: null,
  loading: false,
  error: null,
};

const branchSlice = createSlice({
  name: "branches",
  initialState,

  reducers: {
    setBranches: (state, action) => {
      state.branches = action.payload;
    },

    // Set the branch selected in the Yadgar dashboard
    setSelectedBranch: (state, action) => {
      state.selectedBranch = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchBranch.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchBranch.fulfilled, (state, action) => {
        state.loading = false;

        state.branches = Array.isArray(action.payload)
          ? action.payload
          : action.payload?.data || [];
      })

      .addCase(fetchBranch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch branches";
      });
  },
});

export const { setBranches, setSelectedBranch } = branchSlice.actions;

export default branchSlice.reducer;
