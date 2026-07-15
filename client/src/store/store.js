import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import videoReducer from "./slices/videoSlice";
import commentReducer from "./slices/commentSlice";
import tweetReducer from "./slices/tweetSlice";
import playlistReducer from "./slices/playlistSlice";
import notificationReducer from "./slices/notificationSlice";
import watchLaterReducer from "./slices/watchLaterSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    video: videoReducer,
    comment: commentReducer,
    tweet: tweetReducer,
    playlist: playlistReducer,
    notification: notificationReducer,
    watchLater: watchLaterReducer,
  },
});

export default store;
