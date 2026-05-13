// reducer.js

export const initialState = {
  files: [],
};

export function reducer(state, action) {
  switch (action.type) {
    case "ADD_FILES":
      return {
        ...state,
        files: [...state.files, ...action.payload],
      };

    case "START_UPLOAD":
      return {
        ...state,
        files: state.files.map((file) =>
          file.id === action.payload
            ? {
                ...file,
                status: "uploading",
                progress: 0,
                error: null,
              }
            : file
        ),
      };

    case "UPDATE_PROGRESS":
      return {
        ...state,
        files: state.files.map((file) =>
          file.id === action.payload.id
            ? {
                ...file,
                progress: action.payload.progress,
              }
            : file
        ),
      };

    case "UPLOAD_SUCCESS":
      return {
        ...state,
        files: state.files.map((file) =>
          file.id === action.payload
            ? {
                ...file,
                progress: 100,
                status: "success",
              }
            : file
        ),
      };

    case "UPLOAD_FAILED":
      return {
        ...state,
        files: state.files.map((file) =>
          file.id === action.payload.id
            ? {
                ...file,
                status: "failed",
                error: action.payload.error,
              }
            : file
        ),
      };

    case "CANCEL_UPLOAD":
      return {
        ...state,
        files: state.files.map((file) =>
          file.id === action.payload
            ? {
                ...file,
                status: "cancelled",
              }
            : file
        ),
      };

    case "RETRY_UPLOAD":
      return {
        ...state,
        files: state.files.map((file) =>
          file.id === action.payload
            ? {
                ...file,
                status: "idle",
                progress: 0,
                error: null,
              }
            : file
        ),
      };

    case "REMOVE_FILE":
      return {
        ...state,
        files: state.files.filter(
          (file) => file.id !== action.payload
        ),
      };
    
case "HIDE_FILE":
  return {
    ...state,
    files: state.files.map((f) =>
      f.id === action.payload
        ? { ...f, hidden: true }
        : f
    ),
      };
    
    case "RETRY_UPLOAD":
  return {
    ...state,
    files: state.files.map((f) =>
      f.id === action.payload
        ? {
            ...f,
            status: "idle",
            progress: 0,
            error: null,
            hidden: false,
          }
        : f
    ),
  };

    default:
      return state;
  }
}