<script lang="ts" setup>
import type { AppVersionFormData } from '../typings';

import { computed, markRaw, reactive, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm, z } from '#/adapter/form';
import {
  createAppVersionApi,
  getLatestVersionApi,
  updateAppVersionApi,
} from '#/api';
import UploadFile from '#/views/common/upload/uploadFile.vue';
import { computeFileMD5 } from '#/views/common/upload/uploadHelper';

const data = ref<any>({});
const latestVersion = ref<string>('');
const parts = ref<number[]>([]);

const appType = computed(() => {
  return data.value.appType || 1; // 默认为Android
});

const fileList = computed(() => {
  const { row } = data.value;
  if (!data.value.isUpdate) {
    return [];
  }
  const url = Array.isArray(row?.url) ? row?.url[0] : row?.url;
  const extension = appType.value === 1 ? 'apk' : 'ipa';
  const name = `bunnyu_V${row.version}_${row.app_type}.${extension}`;
  return row?.url ? [{ name, url }] : [];
});

const isUpdate = computed(() => {
  return data.value.isUpdate;
});

// 生成下一个版本号
const generateNextVersion = (lastVersion: string) => {
  const versionParts = lastVersion.split('.').map(Number);
  // 取出最后一部分并加1
  if (
    versionParts.length > 0 &&
    versionParts[versionParts.length - 1] !== undefined
  ) {
    versionParts[versionParts.length - 1]! += 1;
  }
  // 将数组转换回版本号字符串
  return versionParts.join('.');
};

// 版本号校验规则
const getVersionRules = () => {
  return z
    .string()
    .nonempty('请输入版本号')
    .regex(/^(\d+\.){2}\d+$/, '版本号格式不正确')
    .refine(
      (value) => {
        if (parts.value.length > 0) {
          const currentParts = value.split('.').map(Number);
          const currentVersion = currentParts.join('');
          const latestVersionStr = parts.value.join('');
          return currentVersion >= latestVersionStr;
        }
        return true;
      },
      {
        message: `版本号不能低于${latestVersion.value}`,
      },
    );
};

// 根据appType生成表单schema
const formSchema = computed(() => {
  const schema: any[] = [];

  // Android 需要构建号，IOS 不需要
  if (appType.value === 1) {
    schema.push({
      component: 'InputNumber',
      fieldName: 'build_number',
      label: '构建号',
      rules: 'required',
    });
  }

  // 版本号
  schema.push(
    {
      component: 'Input',
      fieldName: 'version',
      help: '版本号格式为x.x.x,且只能为数字',
      label: '版本号',
      rules: getVersionRules(),
    },
    {
      component: 'Textarea',
      componentProps: {
        autoSize: { maxRows: 5, minRows: 3 },
        maxlength: 100,
        showCount: true,
      },
      fieldName: 'update_log',
      label: '更新日志',
      rules: 'required',
    },
  );

  // 版本文件
  const acceptFile = appType.value === 1 ? ['.apk'] : ['.ipa'];
  const helpText =
    appType.value === 1
      ? '上传版本文件前须填写构建号和版本号'
      : '上传版本文件前须填写版本号';

  schema.push({
    component: markRaw(UploadFile),
    componentProps: {
      accept: acceptFile,
      filed: 'url',
      fileList,
      isUpdate,
      onFileChange: async (file: any) => {
        if (!file) {
          return;
        }
        // Android 需要计算MD5，IOS 不需要
        if (appType.value === 1) {
          const md5 = await computeFileMD5(file);
          setValues({ salt: md5 });
        }
      },
      path: 'manage/app/version',
      size: 5,
    },
    disabledOnChangeListener: false,
    fieldName: 'url',
    formItemClass: 'col-span-1',
    help: helpText,
    label: '版本文件',
    rules: 'required',
  });

  // Android 需要显示MD5值，IOS 不需要
  if (appType.value === 1) {
    schema.push({
      component: 'Input',
      componentProps: {
        disabled: true,
        placeholder: '不可修改',
      },
      fieldName: 'salt',
      label: '文件MD5值',
    });
  }

  return schema;
});

const [BaseForm, { getValues, setValues, validate }] = useVbenForm(
  reactive({
    commonConfig: {
      componentProps: {
        class: 'w-4/5',
      },
    },
    layout: 'horizontal',
    schema: formSchema,
    showDefaultActions: false,
    wrapperClass: 'grid-cols-1',
  }),
);

const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onCancel() {
    data.value.reload?.();
    modalApi.close();
  },
  onConfirm: async () => {
    const isValid = await validate();
    if (isValid.valid) {
      const formData = (await getValues()) as AppVersionFormData;
      formData.app_type = appType.value;
      try {
        await (data.value.isUpdate
          ? updateAppVersionApi(formData, data.value.row?.build_number)
          : createAppVersionApi(formData));
        message.success('操作成功');
        modalApi.close();
      } catch (error) {
        console.error(error);
      } finally {
        data.value.reload?.();
      }
    }
  },
  onOpenChange: async (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      data.value = init;

      // 获取最新版本号
      try {
        const latest = await getLatestVersionApi();
        latestVersion.value = latest.version;
        parts.value = latest.version.split('.').map(Number);
        if (init.isUpdate) {
          setValues({ ...init.row, app_type: appType.value });
        } else {
          const nextVersion = generateNextVersion(latest.version);
          setValues({
            ...init.row,
            app_type: appType.value,
            version: nextVersion,
          });
        }
      } catch (error) {
        console.error('获取最新版本号失败:', error);
        setValues({ ...init.row, app_type: appType.value });
      }
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑版本' : '创建版本';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap">
    <BaseForm class="mt-2" />
  </Modal>
</template>
