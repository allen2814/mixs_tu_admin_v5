import type { ComedyEpisodeFileItem, ComedyEpisodeRow } from './typings';

/** 列表/详情里 files 可能是多清晰度数组，或旧版单个 URL 字符串 */
export function normalizeEpisodeFiles(
  row: Pick<ComedyEpisodeRow, 'files'>,
): ComedyEpisodeFileItem[] {
  const f = row.files;
  if (!f) return [];
  if (Array.isArray(f)) return f;
  if (typeof f === 'string' && f.trim()) {
    return [{ file_url: f, resolution: 'raw' }];
  }
  return [];
}

/** 优先 raw，否则取第一条 */
export function getComedyEpisodePrimaryFileUrl(
  row: ComedyEpisodeRow,
): string | undefined {
  const list = normalizeEpisodeFiles(row);
  if (list.length === 0) return undefined;
  const raw = list.find(
    (x) => String(x.resolution ?? '').toLowerCase() === 'raw',
  );
  if (raw?.file_url) return raw.file_url;
  return list[0]?.file_url;
}

/**
 * 对齐 audioPreviewModal 的 info 结构：源文件 / 无损 / 极高 / 标准
 */
export function episodeFilesToPreviewInfo(
  items: ComedyEpisodeFileItem[],
): Record<string, string | undefined> {
  if (items.length === 0) {
    return {
      url: undefined,
      url_flac: undefined,
      url_mp3_higher: undefined,
      url_mp3_normal: undefined,
    };
  }
  const pick = (res: string) =>
    items.find(
      (x) => String(x.resolution ?? '').toLowerCase() === res.toLowerCase(),
    )?.file_url;
  return {
    url: pick('raw') ?? items[0]?.file_url,
    url_flac: pick('flac') ?? pick('lossless'),
    url_mp3_higher: pick('1080p') ?? pick('720p'),
    url_mp3_normal: pick('480p') ?? pick('360p'),
  };
}
