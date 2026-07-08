import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import videoReducer from "./slices/videoSlice";
import commentReducer from "./slices/commentSlice";
import tweetReducer from "./slices/tweetSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    video: videoReducer,
    comment: commentReducer,
    tweet: tweetReducer,
  },
});

export default store;
