import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tweets: [],
  isCreateModalOpen: false,
};

const tweetSlice = createSlice({
  name: "tweet",
  initialState,
  reducers: {
    setTweets: (state, action) => {
      state.tweets = action.payload;
    },

    addTweet: (state, action) => {
      state.tweets.unshift(action.payload);
    },

    removeTweet: (state, action) => {
      state.tweets = state.tweets.filter(
        (tweet) => tweet._id !== action.payload,
      );
    },

    updateTweet: (state, action) => {
      const index = state.tweets.findIndex((t) => t._id === action.payload._id);

      if (index !== -1) {
        state.tweets[index] = action.payload;
      }
    },

    openCreateModal: (state) => {
      state.isCreateModalOpen = true;
    },

    closeCreateModal: (state) => {
      state.isCreateModalOpen = false;
    },
  },
});

export const {
  setTweets,
  addTweet,
  removeTweet,
  updateTweet,
  openCreateModal,
  closeCreateModal,
} = tweetSlice.actions;

export default tweetSlice.reducer;
