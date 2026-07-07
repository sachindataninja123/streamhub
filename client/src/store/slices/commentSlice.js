import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  comments: [],
  page: 1,
  totalPages: 1,
  totalComments: 0,

  loading: false,
  adding: false,
  updating: false,
  deleting: false,

  error: null,
};

const commentSlice = createSlice({
  name: "comment",
  initialState,
  reducers: {
    // ================= Fetch =================

    fetchCommentsStart: (state) => {
      state.loading = true;
      state.error = null;
    },

    fetchCommentsSuccess: (state, action) => {
      state.loading = false;

      state.comments = action.payload.docs;
      state.page = action.payload.page;
      state.totalPages = action.payload.totalPages;
      state.totalComments = action.payload.totalDocs;
    },

    fetchCommentsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // ================= Add =================

    addCommentStart: (state) => {
      state.adding = true;
      state.error = null;
    },

    addCommentSuccess: (state, action) => {
      state.adding = false;
      state.comments.unshift(action.payload);
      state.totalComments += 1;
    },

    addCommentFailure: (state, action) => {
      state.adding = false;
      state.error = action.payload;
    },

    // ================= Update =================

    updateCommentStart: (state) => {
      state.updating = true;
      state.error = null;
    },

    updateCommentSuccess: (state, action) => {
      state.updating = false;

      const index = state.comments.findIndex(
        (comment) => comment._id === action.payload._id,
      );

      if (index !== -1) {
        state.comments[index] = action.payload;
      }
    },

    updateCommentFailure: (state, action) => {
      state.updating = false;
      state.error = action.payload;
    },

    // ================= Delete =================

    deleteCommentStart: (state) => {
      state.deleting = true;
      state.error = null;
    },

    deleteCommentSuccess: (state, action) => {
      state.deleting = false;

      state.comments = state.comments.filter(
        (comment) => comment._id !== action.payload,
      );

      state.totalComments -= 1;
    },

    deleteCommentFailure: (state, action) => {
      state.deleting = false;
      state.error = action.payload;
    },

    toggleCommentLikeSuccess: (state, action) => {
      const comment = state.comments.find((c) => c._id === action.payload);

      if (comment) {
        const currentLikes = Number(comment.likesCount || 0);

        if (comment.isLiked) {
          comment.likesCount = currentLikes - 1;
        } else {
          comment.likesCount = currentLikes + 1;
        }

        comment.isLiked = !comment.isLiked;
      }
    },

    // ================= Utility =================

    clearComments: (state) => {
      state.comments = [];
      state.page = 1;
      state.totalPages = 1;
      state.totalComments = 0;
      state.loading = false;
      state.error = null;
    },
  },
});

export const {
  fetchCommentsStart,
  fetchCommentsSuccess,
  fetchCommentsFailure,

  addCommentStart,
  addCommentSuccess,
  addCommentFailure,

  updateCommentStart,
  updateCommentSuccess,
  updateCommentFailure,

  deleteCommentStart,
  deleteCommentSuccess,
  deleteCommentFailure,

  clearComments,
  toggleCommentLikeSuccess,
} = commentSlice.actions;

export default commentSlice.reducer;
