"use client";
import { createSlice } from "@reduxjs/toolkit";

const loadState = () => {
  if (typeof window === "undefined") {
    return { expence: 0, income: 0, transection: [] };
  }
  try {
    const saved = localStorage.getItem("expense_tracker_data");
    if (saved) return JSON.parse(saved);
  } catch (err) {
    console.error("Failed to load state:", err);
  }
  return { expence: 0, income: 0, transection: [] };
};

const saveState = (state) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(
      "expense_tracker_data",
      JSON.stringify({
        expence: state.expence,
        income: state.income,
        transection: state.transection,
      })
    );
  }
};

const initialState = {
  expence: 0,
  income: 0,
  transection: [],
};

const ExpenseSlice = createSlice({
  name: "expence",
  initialState,
  reducers: {
    hydrateStore(state) {
      const saved = loadState();
      state.expence = saved.expence;
      state.income = saved.income;
      state.transection = saved.transection;
    },

    addtransection(state, action) {
      const { Name, amount, category = "General", note = "" } = action.payload;
      const numericAmount = Number(amount);

      const newTransaction = {
        id: Date.now(),
        Name,
        amount: numericAmount,
        category,
        note,
        date: new Date().toLocaleString("en-PK", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      state.transection.unshift(newTransaction); 

      if (numericAmount > 0) {
        state.income += numericAmount;
      } else {
        state.expence += Math.abs(numericAmount);
      }

      saveState(state);
    },

    removetrancestion(state, action) {
      const id = action.payload;
      const index = state.transection.findIndex((item) => item.id === id);

      if (index !== -1) {
        const item = state.transection[index];
        if (item.amount > 0) {
          state.income -= item.amount;
        } else {
          state.expence -= Math.abs(item.amount);
        }
        state.transection.splice(index, 1);
        saveState(state);
      }
    },
  },
});

export const { addtransection, removetrancestion, hydrateStore } =
  ExpenseSlice.actions;
export default ExpenseSlice.reducer;