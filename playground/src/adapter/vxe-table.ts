import type { VxeTableGridOptions } from '@vben/plugins/vxe-table';
import type { Recordable } from '@vben/types';

import type { ComponentType } from './component';

import { h } from 'vue';

import { IconifyIcon } from '@vben/icons';
import { $t, $te } from '@vben/locales';
import {
  setupVbenVxeTable,
  useVbenVxeGrid as useGrid,
} from '@vben/plugins/vxe-table';
import { get, isFunction, isString } from '@vben/utils';
import { useAccess } from '@vben/access';


import { objectOmit } from '@vueuse/core';

import { Avatar, Badge, Button, Image, message, Popconfirm, Switch, Tag, Tooltip } from 'ant-design-vue';

import { changeSwitch } from '#/api';
import { vipTagStyle } from '#/views/common/style';

import { useVbenForm } from './form';

async function onChange(
  check: boolean | number | string,
  row: any,
  props: any,
  field: string,
) {
  const { fieldValue, id, isDeep, path, reload } = props;
  const par = {
    id: row?.[id],
    params: {
      [fieldValue ?? 'status']: check,
    },
    url: `${path}/${row?.[id]}`,
  };
  if (isDeep) {
    row.user.status = check;
  } else {
    row[field] = check;
  }
  try {
    await changeSwitch(par);
    message.success('操作成功');
  } catch {
    message.error('操作失败');
    reload?.();
  }
}
function getDeepValue(row: any, field: string) {
  const arr = field.split('.');
  if (Array.isArray(arr)) {
    let lastAcc = row;
    let secondLastAcc;
    let secondLastKey;

    for (const key of arr) {
      if (lastAcc && key in lastAcc) {
        secondLastAcc = lastAcc;
        lastAcc = lastAcc[key];
      } else {
        return {
          secondLastAcc: undefined,
          secondLastKey: undefined,
          value: undefined,
        };
      }
    }

    return { secondLastAcc, secondLastKey, value: lastAcc };
  }
  return {
    lastKey: field,
    secondLastAcc: undefined,
    secondLastKey: undefined,
    value: row[field],
  };
}

function getAlbum(row: any) {
  return row?.album ?? row;
}

function getStory(row: any) {
  return row?.story ?? row;
}
function getUser(row: any) {
  const rowValue = (row?.user?.info || row?.user || row?.info) ?? row;
  return {
    ...rowValue,
    avatar: rowValue?.avatar || rowValue?.user_avatar || rowValue?.info?.avatar,
    nickname:
      rowValue?.nickname || rowValue?.original_nickname || rowValue?.user_name,
    user_type: row?.user_type,
  };
}

setupVbenVxeTable({
  configVxeTable: (vxeUI) => {
    vxeUI.setConfig({
      grid: {
        align: 'center',
        border: false,
        columnConfig: {
          resizable: true,
        },
        editConfig: {
          mode: 'row',
          trigger: 'click',
        },
        formConfig: {
          // 全局禁用vxe-table的表单配置，使用formOptions
          enabled: false,
        },
        minHeight: 220,
        pagerConfig: {
          layouts: [
            'Home',
            'PrevJump',
            'PrevPage',
            'Number',
            'NextPage',
            'NextJump',
            'End',
            'Sizes',
            'FullJump',
            'Total',
          ],
          pageSize: 10,
        },
        proxyConfig: {
          autoLoad: true,
          enabled: true,
          response: {
            result: 'items',
            total: 'pageInfo.total',
          },
          showActiveMsg: true,
          showResponseMsg: false,
        },
        round: true,
        rowConfig: {
          isHover: true,
        },
        showOverflow: false,
        size: 'medium',
        toolbarConfig: {
          custom: true,
          export: false,
          refresh: true,
          zoom: true,
        },
      },
    });

    /**
     * 解决vxeTable在热更新时可能会出错的问题
     */
    vxeUI.renderer.forEach((_item, key) => {
      if (key.startsWith('Cell')) {
        vxeUI.renderer.delete(key);
      }
    });

    // 表格配置项可以用 cellRender: { name: 'CellImage' },
    vxeUI.renderer.add('CellImage', {
      renderTableDefault(_renderOpts, params) {
        const { column, row } = params;
        const src = row[column.field];
        if (!src) {
          return h('div', {}, '暂无图片');
        }
        return h(Image, {
          src: row[column.field],
          width: 180,
        });
      },
    });

    vxeUI.renderer.add('CellLink', {
      renderTableDefault(renderOpts) {
        const { props } = renderOpts;
        return h(
          Button,
          { size: 'small', type: 'link' },
          { default: () => props?.text },
        );
      },
    });

    // 单元格渲染： Tag
    vxeUI.renderer.add('CellTag', {
      renderTableDefault({ options, props }, { column, row }) {
        const value = get(row, column.field);
        const tagOptions = options ?? [
          { color: 'success', label: $t('common.enabled'), value: 1 },
          { color: 'error', label: $t('common.disabled'), value: 0 },
        ];
        const tagItem = tagOptions.find((item) => item.value === value);
        return h(
          Tag,
          {
            ...props,
            ...objectOmit(tagItem ?? {}, ['label']),
          },
          { default: () => tagItem?.label ?? value },
        );
      },
    });

    vxeUI.renderer.add('CellSwitch', {
      renderTableDefault({ attrs, props }, { column, row }) {
        const loadingKey = `__loading_${column.field}`;
        const finallyProps = {
          checkedChildren: $t('common.enabled'),
          checkedValue: 1,
          unCheckedChildren: $t('common.disabled'),
          unCheckedValue: 0,
          ...props,
          checked: row[column.field],
          loading: row[loadingKey] ?? false,
          'onUpdate:checked': onChange,
        };
        async function onChange(newVal: any) {
          row[loadingKey] = true;
          try {
            const result = await attrs?.beforeChange?.(newVal, row);
            if (result !== false) {
              row[column.field] = newVal;
            }
          } finally {
            row[loadingKey] = false;
          }
        }
        return h(Switch, finallyProps);
      },
    });

    /**
     * 注册表格的操作按钮渲染器
     */
    vxeUI.renderer.add('CellOperation', {
      renderTableDefault({ attrs, options, props }, { column, row }) {
        const defaultProps = { size: 'small', type: 'link', ...props };
        let align = 'end';
        switch (column.align) {
          case 'center': {
            align = 'center';
            break;
          }
          case 'left': {
            align = 'start';
            break;
          }
          default: {
            align = 'end';
            break;
          }
        }
        const presets: Recordable<Recordable<any>> = {
          delete: {
            danger: true,
            text: $t('common.delete'),
          },
          edit: {
            text: $t('common.edit'),
          },
        };
        const operations: Array<Recordable<any>> = (
          options || ['edit', 'delete']
        )
          .map((opt) => {
            if (isString(opt)) {
              return presets[opt]
                ? { code: opt, ...presets[opt], ...defaultProps }
                : {
                    code: opt,
                    text: $te(`common.${opt}`) ? $t(`common.${opt}`) : opt,
                    ...defaultProps,
                  };
            } else {
              return { ...defaultProps, ...presets[opt.code], ...opt };
            }
          })
          .map((opt) => {
            const optBtn: Recordable<any> = {};
            Object.keys(opt).forEach((key) => {
              optBtn[key] = isFunction(opt[key]) ? opt[key](row) : opt[key];
            });
            return optBtn;
          })
          .filter((opt) => opt.show !== false);

        function renderBtn(opt: Recordable<any>, listen = true) {
          return h(
            Button,
            {
              ...props,
              ...opt,
              icon: undefined,
              onClick: listen
                ? () =>
                    attrs?.onClick?.({
                      code: opt.code,
                      row,
                    })
                : undefined,
            },
            {
              default: () => {
                const content = [];
                if (opt.icon) {
                  content.push(
                    h(IconifyIcon, { class: 'size-5', icon: opt.icon }),
                  );
                }
                content.push(opt.text);
                return content;
              },
            },
          );
        }

        function renderConfirm(opt: Recordable<any>) {
          let viewportWrapper: HTMLElement | null = null;
          return h(
            Popconfirm,
            {
              /**
               * 当popconfirm用在固定列中时，将固定列作为弹窗的容器时可能会因为固定列较窄而无法容纳弹窗
               * 将表格主体区域作为弹窗容器时又会因为固定列的层级较高而遮挡弹窗
               * 将body或者表格视口区域作为弹窗容器时又会导致弹窗无法跟随表格滚动。
               * 鉴于以上各种情况，一种折中的解决方案是弹出层展示时，禁止操作表格的滚动条。
               * 这样既解决了弹窗的遮挡问题，又不至于让弹窗随着表格的滚动而跑出视口区域。
               */
              getPopupContainer(el) {
                viewportWrapper = el.closest('.vxe-table--viewport-wrapper');
                return document.body;
              },
              placement: 'topLeft',
              title: $t('ui.actionTitle.delete', [attrs?.nameTitle || '']),
              ...props,
              ...opt,
              icon: undefined,
              onOpenChange: (open: boolean) => {
                // 当弹窗打开时，禁止表格的滚动
                if (open) {
                  viewportWrapper?.style.setProperty('pointer-events', 'none');
                } else {
                  viewportWrapper?.style.removeProperty('pointer-events');
                }
              },
              onConfirm: () => {
                attrs?.onClick?.({
                  code: opt.code,
                  row,
                });
              },
            },
            {
              default: () => renderBtn({ ...opt }, false),
              description: () =>
                h(
                  'div',
                  { class: 'truncate' },
                  $t('ui.actionMessage.deleteConfirm', [
                    row[attrs?.nameField || 'name'],
                  ]),
                ),
            },
          );
        }

        const btns = operations.map((opt) =>
          opt.code === 'delete' ? renderConfirm(opt) : renderBtn(opt),
        );
        return h(
          'div',
          {
            class: 'flex table-operations',
            style: { justifyContent: align },
          },
          btns,
        );
      },
    });

    vxeUI.renderer.add('CellReward', {
      renderTableDefault(_renderOpts, params) {
        const { index } = _renderOpts as { index: number };
        const { row } = params;
        const record = row.detail?.[index];
        if (!record) {
          return '';
        }
        return h('div', { class: 'text-center' }, [
          h('div', [
            h('span', { class: 'text-gray-400' }, '扣费数: '),
            h('span', { class: 'whitespace-pre-wrap' }, record?.count),
          ]),
          h('div', [
            h('span', { class: 'text-gray-400' }, '比率: '),
            h(
              'span',
              { class: 'whitespace-pre-wrap' },
              record?.rate ? `${(record?.rate * 100).toFixed(2)}%` : '',
            ),
          ]),
        ]);
      },
    });

    vxeUI.renderer.add('CellAvatar', {
      renderTableDefault(_renderOpts, params) {
        const { column, row } = params;
        const src = row.info ? row.info[column.field] : row[column.field];
        return h(Avatar, {
          size: 'large',
          src:
            src ??
            'http://backend.xiread.cn/uploadfile/20240519/650691531979632640.png',
        });
      },
    });

    vxeUI.renderer.add('CellIp', {
      renderTableDefault(_renderOpts, params) {
        const { row } = params;
        return h('div', {}, [
          h('div', {}, row.info?.ip),
          h('div', {}, row?.ip_address),
        ]);
      },
    });

    vxeUI.renderer.add('CellPosition', {
      renderTableDefault(_, params) {
        const { column, row } = params;
        const { field } = column;
        const value = row[field];
        // 计算小时、分钟和秒
        const hours = Math.floor(value / 3600);
        const minutes = Math.floor((value % 3600) / 60);
        const secs = value % 60;
        let text = '';
        if (hours === 0 && minutes === 0) {
          text = `${secs}秒`;
        } else if (hours === 0) {
          text = `${minutes}分${secs}秒`;
        } else {
          text = `${hours}时${minutes}分${secs}秒`;
        }
        return h('span', {}, text);
      },
    });

    vxeUI.renderer.add('CellBadge', {
      renderTableDefault(props, params) {
        const { column, row } = params;
        const { failText, propsValue = 1, successText } = props as any;
        const { field } = column;
        const value = row[field];
        const color = value === propsValue ? 'red' : 'green';
        const texts = value === propsValue ? failText : successText;
        return h(Badge, { color, text: texts });
      },
    });

    vxeUI.renderer.add('CellImage', {
      renderTableDefault(_, params) {
        const { column, row } = params;
        const { field } = column;
        const value = row[field];
        if (!value) {
          return '';
        }
        return h(Image, {
          height: 100,
          src: value,
        });
      },
    });

    vxeUI.renderer.add('CellInfoItems', {
      renderTableDefault(props, params) {
        const { items = [] } = props as any;
        const { row } = params;
        return h(
          'div',
          { class: 'text-center' },
          items.map(
            (item: {
              isRow?: boolean;
              label: string;
              unit?: string;
              utilsFormat?: (value: any) => any;
              value: string;
            }) => {
              const deepValue = getDeepValue(row, item.value);
              const label = item.label;
              const value = item.isRow ? row : deepValue.value;
              const utilsFormat = item.utilsFormat;
              const unit = item.unit;
              return h('div', {}, [
                h('span', { class: 'text-gray-400' }, `${label}: `),
                h(
                  'span',
                  { class: 'whitespace-pre-wrap' },
                  utilsFormat
                    ? `${utilsFormat(value)}${unit ?? ''}`
                    : `${value}${unit ?? ''}`,
                ),
              ]);
            },
          ),
        );
      },
    });

    vxeUI.renderer.add('CellUserInfo', {
      renderTableDefault(_, params) {
        const row = getUser(params.row);
        return h('div', { class: 'flex justify-center py-3' }, [
          h(Avatar, {
            height: 120,
            src: row?.avatar,
            style: {
              borderRadius: '10px',
            },
          }),
          h('div', { class: 'flex flex-col pl-5' }, [
            h(
              'span',
              {
                style: { fontSize: '14px', fontWeight: '400' },
                type: 'link',
              },
              [
                row?.nickname,
                !!row?.user_type &&
                  h(
                    'span',
                    {
                      style: vipTagStyle,
                    },
                    [1, 2].includes(row?.user_type) ? 'VIP' : 'SVIP',
                  ),
              ],
            ),
            h(
              'span',
              {
                style: {
                  color: '#7f8083',
                  fontSize: '15px',
                  fontWeight: '600',
                  marginTop: '10px',
                },
                type: 'link',
              },
              row?.user_id || row?.id,
            ),
          ]),
        ]);
      },
    });

    vxeUI.renderer.add('CellBasicAlbumInfo', {
      renderTableDefault(_, params) {
        const row = getAlbum(params.row);
        return h('div', { class: 'flex flex-col justify-around pl-5' }, [
          h(
            'span',
            {
              style: { fontSize: '16px', fontWeight: '400' },
            },
            [
              `${row?.album_name ?? (row.name || '')}${row?.series_name ?? ''}`,
              h(
                'span',
                {
                  style: vipTagStyle,
                },
                row?.is_commercial ? '商剧' : '',
              ),
            ],
          ),
        ]);
      },
    });

    vxeUI.renderer.add('CellAlbumInfo', {
      renderTableDefault(_, params) {
        const { row } = params;
        const { height, width } = row?.pixel || {};
        return h('div', { class: 'flex py-3' }, [
          h('div', { class: 'relative' }, [
            h(Image, {
              src: row?.info?.cover,
              style: {
                borderRadius: '10px',
              },
              width: 120,
            }),
            row?.pixel &&
              h(
                'div',
                {
                  style: {
                    backgroundColor: 'rgba(0, 0, 0, 0.3)',
                    borderTopRightRadius: '10px',
                    color: 'white',
                    fontSize: '12px',
                    padding: '1px 2px',
                    position: 'absolute',
                    right: '0',
                    top: '0',
                  },
                },
                `${width} x ${height}`,
              ),
          ]),
          h(
            'div',
            { class: 'flex flex-col items-baseline justify-around pl-5' },
            [
              h(
                'div',
                {
                  style: { fontSize: '18px', fontWeight: '700' },
                  type: 'link',
                },
                [
                  `${row?.info?.name} ${row?.info?.series_name ? `| ${row?.info?.series_name}` : ''}`,
                  h(
                    'span',
                    {
                      style: vipTagStyle,
                    },
                    `${row?.info?.is_vip ? 'VIP' : ''}`,
                  ),
                ],
              ),
              h(
                'div',
                {
                  style: {
                    color: '#7f8083',
                    fontSize: '15px',
                    fontWeight: '600',
                    marginTop: '10px',
                  },
                  type: 'link',
                },
                `剧集ID：${row?.album_id ?? ''}`,
              ),
              row?.info?.created_at &&
                h(
                  'div',
                  {
                    style: {
                      color: '#7f8083',
                      fontSize: '15px',
                      fontWeight: '600',
                      marginTop: '10px',
                    },
                    type: 'link',
                  },
                  `创建时间：${row?.info?.created_at ?? ''}`,
                ),
              row?.publish_at &&
                h(
                  'div',
                  {
                    style: {
                      color: '#7f8083',
                      fontSize: '15px',
                      fontWeight: '600',
                      marginTop: '10px',
                    },
                    type: 'link',
                  },
                  `发布时间：${row?.publish_at ?? '暂无'}`,
                ),
            ],
          ),
        ]);
      },
    });

    vxeUI.renderer.add('CellVipAlbumInfo', {
      renderTableDefault(_, params) {
        const { row } = params;
        return h('div', { class: 'flex py-3' }, [
          h(Image, {
            src: row?.cover,
            style: {
              borderRadius: '10px',
            },
            width: 120,
          }),
          h(
            'div',
            { class: 'flex flex-col items-baseline justify-around pl-5' },
            [
              h(
                'div',
                {
                  style: { fontSize: '18px', fontWeight: '700' },
                  type: 'link',
                },
                [
                  `${(row?.name || row?.album?.name) ?? ''}${(row?.series_name || row?.album?.series_name) ?? ''}`,
                  h(
                    'span',
                    {
                      style: vipTagStyle,
                    },
                    `${row?.is_vip ? 'VIP' : ''}`,
                  ),
                  h(
                    'span',
                    {
                      style: vipTagStyle,
                    },
                    row?.is_commercial ? '商剧' : '',
                  ),
                ],
              ),
              h(
                'div',
                {
                  style: {
                    color: '#7f8083',
                    fontSize: '15px',
                    fontWeight: '600',
                    marginTop: '10px',
                  },
                  type: 'link',
                },
                `剧集ID：${row?.type_id ?? ''}`,
              ),
            ],
          ),
        ]);
      },
    });

    vxeUI.renderer.add('CellAlbumSoundInfo', {
      renderTableDefault(_, params) {
        const { row } = params;
        return h('div', { class: 'flex py-3' }, [
          h(Image, {
            src: row?.info?.cover,
            style: {
              borderRadius: '10px',
              minWidth: '120px',
            },
            width: 120,
          }),
          h(
            'div',
            {
              class: 'flex flex-col items-baseline justify-around pl-5',
            },
            [
              h(
                'div',
                {
                  class: 'text-wrap',
                  style: {
                    fontSize: '18px',
                    fontWeight: '700',
                  },
                  type: 'link',
                },
                [
                  row?.info?.name,
                  h(
                    'span',
                    {
                      style: vipTagStyle,
                    },
                    `${row?.is_free ? '收费' : ''}`,
                  ),
                ],
              ),
              h(
                'div',
                {
                  style: {
                    color: '#7f8083',
                    fontSize: '15px',
                    fontWeight: '600',
                    marginTop: '10px',
                  },
                  type: 'link',
                },
                `音频ID：${row?.album_sound_id ?? ''}`,
              ),
              h(
                'div',
                {
                  style: {
                    color: '#7f8083',
                    fontSize: '15px',
                    fontWeight: '600',
                    marginTop: '10px',
                  },
                  type: 'link',
                },
                `${row?.info?.full_name ?? ''}`,
              ),
              h(
                'div',
                {
                  style: {
                    color: '#7f8083',
                    fontSize: '15px',
                    fontWeight: '600',
                    marginTop: '10px',
                  },
                  type: 'link',
                },
                `创建时间：${row?.created_at}`,
              ),
            ],
          ),
        ]);
      },
    });

    vxeUI.renderer.add('CellBasicStoryInfo', {
      renderTableDefault(_, params) {
        const row = getStory(params.row);
        return h('div', { class: 'flex flex-col justify-around pl-5' }, [
          h(
            'span',
            {
              style: { fontSize: '16px', fontWeight: '400' },
            },
            [
              row?.title ?? (row.name || ''),
              h(
                'span',
                {
                  style: vipTagStyle,
                },
                row?.is_vip ? 'VIP' : '',
              ),
            ],
          ),
        ]);
      },
    });

    vxeUI.renderer.add('CellStoryInfo', {
      renderTableDefault(_, params) {
        const { row } = params;
        return h('div', { class: 'flex py-3' }, [
          h(Image, {
            src:
              row?.cover_image ||
              'https://backend.xiread.cn/uploadfile/20240519/650691531979632640.png',
            style: {
              borderRadius: '10px',
            },
            width: 120,
          }),
          h(
            'div',
            { class: 'flex flex-col items-baseline justify-around pl-5' },
            [
              h(
                'div',
                {
                  style: { fontSize: '18px', fontWeight: '700' },
                  type: 'link',
                },
                [
                  row?.title,
                  h(
                    'span',
                    {
                      style: vipTagStyle,
                    },
                    `${row?.is_vip ? 'VIP' : ''}`,
                  ),
                ],
              ),
              row?.author?.nickname &&
                h(
                  'div',
                  {
                    style: {
                      color: '#7f8083',
                      fontSize: '15px',
                      fontWeight: '600',
                      marginTop: '10px',
                    },
                    type: 'link',
                  },
                  `作者：${row?.author?.nickname ?? ''}`,
                ),
              h(
                'div',
                {
                  style: {
                    color: '#7f8083',
                    fontSize: '15px',
                    fontWeight: '600',
                    marginTop: '10px',
                  },
                  type: 'link',
                },
                `小说ID：${row?.user_story_id ?? ''}`,
              ),
              row?.free_length &&
                h(
                  'div',
                  {
                    style: {
                      color: '#7f8083',
                      fontSize: '15px',
                      fontWeight: '600',
                      marginTop: '10px',
                    },
                    type: 'link',
                  },
                  `免费占比：${row?.free_length ? `${Number(row?.free_length).toFixed(0)}%` : ''}`,
                ),
            ],
          ),
        ]);
      },
    });

    vxeUI.renderer.add('CellTopicInfo', {
      renderTableDefault(_, params) {
        const { row } = params;
        const src = Array.isArray(row?.photo) ? row?.photo[0] : '';
        return h('div', { class: 'flex py-3' }, [
          h(Image, {
            src,
            style: {
              borderRadius: '10px',
              maxHeight: '120px',
            },
            width: 60,
          }),
          h(
            'div',
            { class: 'flex flex-col items-baseline justify-around pl-5' },
            [
              h(
                'div',
                {
                  style: { fontSize: '18px', fontWeight: '700' },
                  type: 'link',
                },
                [
                  `${row?.title}`,
                  h(
                    'span',
                    {
                      style: vipTagStyle,
                    },
                    `${row?.is_hot === '1' ? '热门' : ''}`,
                  ),
                ],
              ),
              h(
                'div',
                {
                  style: {
                    color: '#7f8083',
                    fontSize: '15px',
                    fontWeight: '600',
                    marginTop: '10px',
                  },
                  type: 'link',
                },
                `是否草稿：${row?.is_draft === '1' ? '是' : '否'}`,
              ),
              h(
                'div',
                {
                  style: {
                    color: '#7f8083',
                    fontSize: '15px',
                    fontWeight: '600',
                    marginTop: '10px',
                  },
                  type: 'link',
                },
                `发表时间：${row?.created_at}`,
              ),
            ],
          ),
        ]);
      },
    });

    // vxeUI.renderer.add('CellPreviewSwitch', {
    //   renderTableDefault(props, params) {
    //     const { row } = params;
    //     const {
    //       checkedChildren = '上架',
    //       checkedValue = '1',
    //       unCheckedChildren = '下架',
    //       unCheckedValue = '0',
    //     } = props as any;
    //     const isReview = Number(row?.review) === 1;
    //     return h(
    //       Tooltip,
    //       {
    //         placement: 'top',
    //         title: isReview ? '作品审核通过后即可操作上下架' : '',
    //       },
    //       {
    //         default: () =>
    //           h(Switch, {
    //             checked: String(row?.status),
    //             checkedChildren,
    //             checkedValue,
    //             disabled: isReview,
    //             onChange: (e) => onChange(e, row, props),
    //             unCheckedChildren,
    //             unCheckedValue,
    //           }),
    //       },
    //     );
    //   },
    // });

    vxeUI.renderer.add('CellStatusSwitch', {
      renderTableDefault(props, params) {
        const { column, row } = params;
        const {
          authCode,
          checkedChildren = '是',
          checkedValue = '1',
          helpText = '',
          isDeep = false,
          isShowHelp = false,
          isString = false,
          unCheckedChildren = '否',
          unCheckedValue,
        } = props as any;
        let checked: boolean | number | string | undefined;
        if (isDeep) {
          checked = getDeepValue(row, column.field).value;
        } else {
          checked = isString
            ? String(row?.[column.field])
            : row?.[column.field];
        }

        // 使用权限
        const { hasAccessByCodes } = useAccess();

        // 检查是否有权限
        const hasAlbumSpreadPermission = hasAccessByCodes(authCode ?? []);

        if (!hasAlbumSpreadPermission) {
          // 选项1: 返回禁用状态的 Switch
          return h(
            Tooltip,
            {
              placement: 'top',
              title: '暂无权限',
            },
            {
              default: () =>
                h(Switch, {
                  checked,
                  checkedChildren,
                  checkedValue,
                  disabled: true,
                  unCheckedChildren,
                  unCheckedValue,
                }),
            },
          );
        }
        if (isShowHelp && helpText) {
          return h(
            Tooltip,
            {
              placement: 'top',
              title: helpText,
            },
            {
              default: () =>
                h(Switch, {
                  checked,
                  checkedChildren,
                  checkedValue,
                  onChange: (e) => onChange(e, row, props, column.field),
                  unCheckedChildren,
                  unCheckedValue,
                }),
            },
          );
        }
        // 有权限时正常显示 Switch
        return h(Switch, {
          checked,
          checkedChildren,
          checkedValue,
          onChange: (e) => onChange(e, row, props, column.field),
          unCheckedChildren,
          unCheckedValue,
        });
      },
    });

    vxeUI.renderer.add('CellBasicParagraphs', {
      renderTableDefault(_, params) {
        const { row } = params;
        if (row?.is_contract === 2 || !row?.contract) {
          return h('div', { class: 'text-center text-gray-400' }, '暂未签约');
        }
        return h('div', { class: 'text-center' }, [
          h('div', {}, [
            h('span', { class: 'text-gray-400' }, '类型: '),
            h(
              'span',
              { class: 'whitespace-pre-wrap' },
              row?.contract?.type === 1 ? '买断' : '分成',
            ),
          ]),
          row?.contract?.type === 2 &&
            h('div', {}, [
              h('span', { class: 'text-gray-400' }, '比例: '),
              h(
                'span',
                { class: 'whitespace-pre-wrap' },
                `${row?.contract?.proportion}%`,
              ),
            ]),
        ]);
      },
    });
  },
  useVbenForm,
});

export const useVbenVxeGrid = <T extends Record<string, any>>(
  ...rest: Parameters<typeof useGrid<T, ComponentType>>
) => useGrid<T, ComponentType>(...rest);

export type OnActionClickParams<T = Recordable<any>> = {
  code: string;
  row: T;
};
export type OnActionClickFn<T = Recordable<any>> = (
  params: OnActionClickParams<T>,
) => void;
export type * from '@vben/plugins/vxe-table';
