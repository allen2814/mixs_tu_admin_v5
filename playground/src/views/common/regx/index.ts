export const phoneRegex = /^1[3-9]\d{9}$/;

export const urlHash = (url: string) => {
  const match = url.match(/\/([^/]+?)\.([^.]+)$/);
  return {
    extension: match?.[2],
    fileHash: match?.[1],
    filename: `${match?.[1]}.${match?.[2]}`,
  };
};
