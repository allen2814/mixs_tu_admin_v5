interface AlbumCommentLibraryInfo {
  [x: string]: any;
  album_sound_comment_library_id: number;
  content: string;
  titile: string;
}

interface AlbumCommentLibraryFormData {
  [x: string]: any;
  content: string;
  type: number;
}

export type { AlbumCommentLibraryFormData, AlbumCommentLibraryInfo };
