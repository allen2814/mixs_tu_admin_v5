import { defineStore } from 'pinia';

export interface StoryListCache {
  activeTab: string;
  formValues: Record<string, any>;
  pager: {
    currentPage: number;
    pageSize: number;
  };
  sort?: {
    field?: string;
    order?: string;
  };
}

export const useStoryListCacheStore = defineStore('story-list-cache', {
  actions: {
    clear() {
      this.cache = null;
      this.pendingRestore = false;
    },
    markRestored() {
      this.pendingRestore = false;
    },
    peek(): null | StoryListCache {
      return this.pendingRestore ? this.cache : null;
    },
    save(payload: StoryListCache) {
      this.cache = payload;
      this.pendingRestore = true;
    },
  },
  state: () => ({
    cache: null as null | StoryListCache,
    pendingRestore: false,
  }),
});
