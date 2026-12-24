import { createSlice } from "@reduxjs/toolkit";
import { addPost, removePost } from "../model.js";

const postsSlice = createSlice({
  name: "posts",
  initialState: { items: [] },
  reducers: {
    postPublished(state, action) {
      const { id, fields, date } = action.payload;
      const result = addPost(state.items, id, fields, date);
      if (Object.keys(result.errors).length === 0) {
        state.items = result.posts;
      }
    },
    postRemoved(state, action) {
      state.items = removePost(state.items, action.payload);
    }
  }
});

export const { postPublished, postRemoved } = postsSlice.actions;
export const selectPosts = state => state.posts.items;
export const selectPostById = (state, id) => state.posts.items.find(post => post.id === id);
export default postsSlice.reducer;
