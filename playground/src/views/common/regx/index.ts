export const phoneRegex = /^1[3-9]\d{9}$/;

export const urlHash = (url: string) => url.match(/\/([^/]+?)\.[^.]+$/)?.[1];
