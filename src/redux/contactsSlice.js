import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    addContact: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare({ name, number }) {
        return { payload: { id: nanoid(), name, number } };
      },
    },
    deleteContact(state, action) {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    addMany(state, action) {
      const incoming = action.payload || [];
      for (const c of incoming) {
        state.items.push({ id: nanoid(), name: c.name, number: c.number });
      }
    },
  },
});

export const { addContact, deleteContact, addMany } = contactsSlice.actions;
export default contactsSlice.reducer;
