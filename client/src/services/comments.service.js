import api from "./api";

export const addComment = async (videoId, content) => {
  try {
    const res = await api.post(`/comments/add/${videoId}`, {
      content,
    });

    return res.data;
  } catch (error) {
    console.log("Add comment error:", error);
  }
};

export const updateComment = async (commentId, content) => {
  try {
    const res = await api.patch(`/comments/update/${commentId}`, {
      content,
    });

    return res.data;
  } catch (error) {
    console.log("Update comment error:", error);
  }
};

export const deleteComment = async (commentId) => {
  try {
    const res = await api.delete(`/comments/delete/${commentId}`);

    return res.data;
  } catch (error) {
    console.log("delete comment error:", error);
  }
};

export const getVideoComments = async (videoId) => {
  try {
    const res = await api.get(`/comments/${videoId}`);

    return res.data;
  } catch (error) {
    console.log("get Video comments error: ", error);
  }
};
