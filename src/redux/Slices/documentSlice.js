import { createSlice } from "@reduxjs/toolkit";

// Load documents from localStorage
const loadFromLocalStorage = () => {
  try {
    const savedDocs = localStorage.getItem("word_documents");
    return savedDocs ? JSON.parse(savedDocs) : [];
  } catch (error) {
    console.error("Error loading documents from localStorage:", error);
    return [];
  }
};

// Save documents to localStorage
const saveToLocalStorage = (documents) => {
  try {
    localStorage.setItem("word_documents", JSON.stringify(documents));
  } catch (error) {
    console.error("Error saving documents to localStorage:", error);
  }
};

const documentSlice = createSlice({
  name: "documents",
  initialState: loadFromLocalStorage(),
  reducers: {
    addDocument: (state, action) => {
      state.push(action.payload);
      saveToLocalStorage(state);
    },
    deleteDocument: (state, action) => {
      const newState = state.filter((doc) => doc.id !== action.payload);
      saveToLocalStorage(newState);
      return newState;
    },
    updateDocument: (state, action) => {
      const index = state.findIndex((doc) => doc.id == action.payload.id);
      if (index !== -1) {
        state[index] = action.payload;
      }
      saveToLocalStorage(state);
    },
    updateDocumentTitle: (state, action) => {
      const { id, title } = action.payload;
      const index = state.findIndex((doc) => doc.id == id);
      if (index !== -1) {
        state[index].title = title;
      }
      saveToLocalStorage(state);
    },
  },
});

export const {
  addDocument,
  deleteDocument,
  updateDocument,
  updateDocumentTitle,
} = documentSlice.actions;

export default documentSlice.reducer;
