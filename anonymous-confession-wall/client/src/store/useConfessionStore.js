// client/src/store/confessionStore.js
import { create } from "zustand";
import {
  fetchAll, fetchMine, fetchSaved,
  postConfession, editConfession,
  deleteConfession, reactToPost, toggleSave,
} from "../api/confessionApi";

const useConfessionStore = create((set, get) => ({
  confessions: [],
  myPosts:     [],
  saved:       [],
  loading:     false,
  error:       null,

  loadAll: async () => {
    set({ loading: true });
    try {
      const res = await fetchAll();
      set({ confessions: res.data.data, loading: false });
    } catch (e) {
      set({ error: e.message, loading: false });
    }
  },

  loadMine: async () => {
    const res = await fetchMine();
    set({ myPosts: res.data.data });
  },

  loadSaved: async () => {
    const res = await fetchSaved();
    set({ saved: res.data.data });
  },

  addConfession: async (data) => {
    const res = await postConfession(data);
    set((s) => ({ confessions: [res.data.data, ...s.confessions] }));
  },

  updateConfession: async (id, data) => {
    await editConfession(id, data);
    set((s) => ({
      confessions: s.confessions.map((c) =>
        c._id === id ? { ...c, content: data.content } : c
      ),
      myPosts: s.myPosts.map((c) =>
        c._id === id ? { ...c, content: data.content } : c
      ),
    }));
  },

  removeConfession: async (id, data) => {
    await deleteConfession(id, data);
    set((s) => ({
      confessions: s.confessions.filter((c) => c._id !== id),
      myPosts:     s.myPosts.filter((c) => c._id !== id),
    }));
  },

  react: async (id, type) => {
    const res = await reactToPost(id, type);
    set((s) => ({
      confessions: s.confessions.map((c) =>
        c._id === id ? { ...c, reactions: res.data.data } : c
      ),
    }));
  },

  toggleSavePost: async (id) => {
    const res = await toggleSave(id);
    set((s) => ({
      confessions: s.confessions.map((c) =>
        c._id === id
          ? {
              ...c,
              savedBy: res.data.data.saved
                ? [...c.savedBy, "me"]
                : c.savedBy.filter((x) => x !== "me"),
            }
          : c
      ),
    }));
  },
}));

export default useConfessionStore;