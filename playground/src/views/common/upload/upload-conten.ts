import { defineComponent, h } from 'vue';

import { UploadIconFile, UploadIconImage } from '@vben/icons';

function uploadContentImage() {
  return defineComponent({
    name: `UploadContent`,
    setup() {
      return () =>
        h(
          'div',
          {
            style: {
              alignItems: 'center',
              display: 'flex',
              flexDirection: 'column',
            },
          },
          [
            h(UploadIconImage, { style: { fontSize: '50px' } }),
            h('div', { style: { fontSize: '12px' } }, '上传'),
          ],
        );
    },
  });
}
function uploadContentFile() {
  return defineComponent({
    name: `UploadContent`,
    setup() {
      return () =>
        h(
          'div',
          {
            style: {
              alignItems: 'center',
              border: '1px dashed #d9d9d9',
              borderRadius: '10px',
              display: 'flex',
              flexDirection: 'column',
              padding: '0 15px',
            },
          },
          [
            h(UploadIconFile, { style: { fontSize: '50px' } }),
            h('div', { style: { fontSize: '12px' } }, '上传'),
          ],
        );
    },
  });
}

export { uploadContentFile, uploadContentImage };
