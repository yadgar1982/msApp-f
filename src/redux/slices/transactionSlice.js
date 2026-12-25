
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { http } from "../../components/Modules/http.js";

export const fetchTransaction = createAsyncThunk(
  "transactions/fetchTransaction",
  async (_, { rejectWithValue }) => {
    try {
      const httpReq = http();
      const res = await httpReq.get("/api/transaction/read");

      return res.data;
    } catch (error) {
      console.error(
        "FETCH TRANSACTION ERROR:",
        error.response?.status,
        error.response?.data || error.message
      );

      return rejectWithValue(
        error.response?.data?.msg || "Failed to fetch transactions"
      );
    }
  }
);

const initialState = {
  transactions: [],
  loading: false,
  error: null,
};

const transactionSlice = createSlice({
  name: "transactions",
  initialState,

  reducers: {
    setTransactions: (state, action) => {
      state.transactions = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchTransaction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchTransaction.fulfilled, (state, action) => {
        state.loading = false;

        state.transactions = Array.isArray(action.payload)
          ? action.payload
          : action.payload?.data || [];
      })

      .addCase(fetchTransaction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch transactions";
      });
  },
});

export const { setTransactions } = transactionSlice.actions;

export default transactionSlice.reducer;
