import SparkMD5 from 'spark-md5';
/**
 * 计算文件Md5
 * 将文件分片逐步计算最终合并得出整个文件md5, 提升计算速度
 * @param {*} file
 */
export function computeFileMD5(file: File) {
  return new Promise((resolve, reject) => {
    const blobSlice = File.prototype.slice;
    const chunkSize = 2_097_152; // 按照一片 2MB 分片
    const chunks = Math.ceil(file.size / chunkSize); // 片数
    let currentChunk = 0;
    const spark = new SparkMD5.ArrayBuffer();
    const fileReader = new FileReader();

    fileReader.addEventListener('load', (e) => {
      spark.append(e.target?.result);
      currentChunk++;

      if (currentChunk < chunks) {
        loadNext();
      } else {
        const md5 = spark.end(); // 最终md5值
        spark.destroy(); // 释放缓存
        resolve(md5);
      }
    });

    // eslint-disable-next-line unicorn/prefer-add-event-listener
    fileReader.onerror = function (e) {
      console.warn('oops, something went wrong.');
      reject(e);
    };

    function loadNext() {
      const start = currentChunk * chunkSize;
      const end = Math.min(start + chunkSize, file.size);
      // eslint-disable-next-line unicorn/prefer-blob-reading-methods
      fileReader.readAsArrayBuffer(blobSlice.call(file, start, end));
    }

    loadNext();
  });
}
