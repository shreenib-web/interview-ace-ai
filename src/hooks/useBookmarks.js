import useAuth from "./useAuth";

const emptyBookmarks = [];

function useBookmarks() {
  const { user, toggleBookmark } = useAuth();

  return {
    bookmarks: user?.bookmarks || emptyBookmarks,
    toggleBookmark,
  };
}

export default useBookmarks;
