import { create } from "zustand";
import {
  fetchAll, fetchMine, fetchSaved,
  postConfession, editConfession, deleteConfession,
  reactToPost, toggleSave,
} from "../api/confessionApi";

// Always returns { like:0, love:0, laugh:0 } shape
const toReactions = (r) => {
  if (!r || Array.isArray(r)) return { like: 0, love: 0, laugh: 0 };
  return { like: Number(r.like || 0), love: Number(r.love || 0), laugh: Number(r.laugh || 0) };
};

const norm = (c) => ({
  ...c,
  reactions: toReactions(c?.reactions),
  savedBy:   Array.isArray(c?.savedBy) ? c.savedBy : [],
});

const useConfessionStore = create((set, get) => ({
  confessions: [],
  myPosts:     [],
  saved:       [],
  loading:     false,
  error:       null,

  loadAll: async () => {
    set({ loading: true, error: null });
    try {
      const res  = await fetchAll();
      const data = Array.isArray(res?.data?.data) ? res.data.data.map(norm) : [];
      set({ confessions: data, loading: false });
    } catch (e) {
      set({ error: e?.response?.data?.message || "Failed to load", loading: false });
    }
  },

  loadMine: async () => {
    try {
      const res  = await fetchMine();
      const data = Array.isArray(res?.data?.data) ? res.data.data.map(norm) : [];
      set({ myPosts: data });
    } catch (e) { console.error("loadMine:", e); }
  },

  loadSaved: async () => {
    try {
      const res  = await fetchSaved();
      const data = Array.isArray(res?.data?.data) ? res.data.data.map(norm) : [];
      set({ saved: data });
    } catch (e) { console.error("loadSaved:", e); }
  },

  addConfession: async (data) => {
    const res  = await postConfession(data);
    const newC = norm(res.data.data);
    set((s) => ({ confessions: [newC, ...s.confessions], myPosts: [newC, ...s.myPosts] }));
    return newC;
  },

  updateConfession: async (id, data) => {
    await editConfession(id, data);
    const patch = (arr) => arr.map((c) => c._id === id ? { ...c, content: data.content } : c);
    set((s) => ({ confessions: patch(s.confessions), myPosts: patch(s.myPosts) }));
  },

  removeConfession: async (id, data) => {
    await deleteConfession(id, data);
    const drop = (arr) => arr.filter((c) => c._id !== id);
    set((s) => ({ confessions: drop(s.confessions), myPosts: drop(s.myPosts), saved: drop(s.saved) }));
  },

  react: async (id, type) => {
    // optimistic bump
    set((s) => ({
      confessions: s.confessions.map((c) =>
        c._id === id ? { ...c, reactions: { ...c.reactions, [type]: (c.reactions[type] || 0) + 1 } } : c
      ),
    }));
    try {
      const res = await reactToPost(id, type);
      const sr  = toReactions(res?.data?.data);
      set((s) => ({
        confessions: s.confessions.map((c) => c._id === id ? { ...c, reactions: sr } : c),
      }));
    } catch {
      // revert
      set((s) => ({
        confessions: s.confessions.map((c) =>
          c._id === id ? { ...c, reactions: { ...c.reactions, [type]: Math.max(0,(c.reactions[type]||1)-1) } } : c
        ),
      }));
    }
  },

  toggleSavePost: async (id, userId) => {
    const wasSaved = (c) => Array.isArray(c.savedBy) && c.savedBy.includes(userId);
    set((s) => ({
      confessions: s.confessions.map((c) => {
        if (c._id !== id) return c;
        const saved = wasSaved(c);
        return { ...c, savedBy: saved ? c.savedBy.filter((x) => x !== userId) : [...c.savedBy, userId] };
      }),
    }));
    await toggleSave(id);
  },
}));

export default useConfessionStore;