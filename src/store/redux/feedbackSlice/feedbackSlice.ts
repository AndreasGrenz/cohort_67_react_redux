import { createAppSlice } from "store/createAppSlice"

const feedbackInitialState = {
  like: 0,
  dislike: 0,
}

export const feedbackSlice = createAppSlice({
  name: "FEEDBACK",
  initialState: feedbackInitialState,
  reducers: {
    like: state => {
      state.like = state.like + 1
    },
    dislike: state => {
      state.dislike = state.dislike + 1
    },
    resetResults: state => {
      state.like = 0
      state.dislike = 0
    },
  },
  selectors: {
    like: state => {
      return state.like
    },
    dislike: state => {
      return state.dislike
    },
  },
})

export const feedbackSliceActions = feedbackSlice.actions
export const feedbackSliceSelectors = feedbackSlice.selectors


