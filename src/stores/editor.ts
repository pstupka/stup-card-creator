import { defineStore } from "pinia";

// State for the Card open in the Editor. Empty until the open-Card store (build plan 2.6).
// The store outlives the page: going from /edit/a to /edit/b reuses it, so 2.6 must
// reset or reload it when cardId changes.
export const useEditorStore = defineStore("editor", () => {
    return {};
});
