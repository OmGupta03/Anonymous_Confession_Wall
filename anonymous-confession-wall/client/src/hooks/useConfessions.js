import { useEffect } from "react";
import useConfessionStore from "../store/useConfessionStore";

const useConfessions = () => {
  const {
    confessions,
    pagination,
    loading,
    posting,
    error,
    page,
    setPage,
    loadConfessions,
    addConfession,
    likeConfession,
    reactToConfession,
    removeConfession,
    clearError,
  } = useConfessionStore();

  // Reload whenever page changes
  useEffect(() => {
    loadConfessions();
  }, [page]);

  return {
    confessions,
    pagination,
    loading,
    posting,
    error,
    page,
    setPage,
    refresh:          loadConfessions,
    addConfession,
    likeConfession,
    reactToConfession,
    removeConfession,
    clearError,
  };
};

export default useConfessions;