import { h } from 'vue';

import { setupVbenVxeTable, useVbenVxeGrid } from '@vben/plugins/vxe-table';

import { Button, Image, message, Switch, Tooltip } from 'ant-design-vue';

import { changeSwitch } from '#/api';

import { useVbenForm } from './form';

async function onChange(
  check: boolean | number | string,
  row: any,
  props: any,
  field: string,
) {
  const { id, path, reload } = props;
  const par = {
    [field]: check,
  };
  row[field] = check;
  try {
    await changeSwitch(par, row?.[id], path);
    message.success('操作成功');
  } catch {
    message.error('操作失败');
    reload?.();
  }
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
        minHeight: 180,
        pagerConfig: {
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
        size: 'small',
        toolbarConfig: {
          custom: true,
          export: false,
          refresh: true,
          zoom: true,
        },
      },
    });

    vxeUI.renderer.add('CellImage', {
      renderTableDefault(_renderOpts, params) {
        const { column, row } = params;
        return h(Image, { src: row[column.field] });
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

    vxeUI.renderer.add('CellInfo', {
      renderTableDefault(_, params) {
        const { row } = params;
        return h('div', { class: 'flex py-3' }, [
          h(Image, {
            src: row?.info?.cover,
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
                Button,
                {
                  style: { fontSize: '18px', fontWeight: '700' },
                  type: 'link',
                },
                `${row?.info?.name} | ${row?.info?.series_name}`,
              ),
              h(
                Button,
                {
                  style: {
                    color: '#aaacb1',
                    fontSize: '15px',
                    marginTop: '10px',
                  },
                  type: 'link',
                },
                `剧集ID：${row?.album_id ?? ''}`,
              ),
              h(
                Button,
                {
                  style: {
                    color: '#aaacb1',
                    fontSize: '15px',
                    marginTop: '10px',
                  },
                  type: 'link',
                },
                `创建时间：${row?.info?.created_at}`,
              ),
              h(
                Button,
                {
                  style: {
                    color: '#aaacb1',
                    fontSize: '15px',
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

    vxeUI.renderer.add('CellPreviewSwitch', {
      renderTableDefault(props, params) {
        const { row } = params;
        const {
          checkedChildren = '上架',
          checkedValue = '1',
          unCheckedChildren = '下架',
          unCheckedValue = '0',
        } = props as any;
        const isReview = Number(row?.review) === 1;
        return h(
          Tooltip,
          {
            placement: 'top',
            title: isReview ? '作品审核通过后即可操作上下架' : '',
          },
          {
            default: () =>
              h(Switch, {
                checked: String(row?.status),
                checkedChildren,
                checkedValue,
                disabled: isReview,
                onChange: (e) => onChange(e, row, props),
                unCheckedChildren,
                unCheckedValue,
              }),
          },
        );
      },
    });

    vxeUI.renderer.add('CellStatusSwitch', {
      renderTableDefault(props, params) {
        const { column, row } = params;
        const {
          checkedChildren = '是',
          checkedValue = '1',
          isString = false,
          unCheckedChildren = '否',
          unCheckedValue,
        } = props as any;
        const checked = isString
          ? String(row?.[column.field])
          : row?.[column.field];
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
  },
  useVbenForm,
});

export { useVbenVxeGrid };

export type * from '@vben/plugins/vxe-table';
