<template>
  <view class="da-dropdown-picker" v-if="viewCol && viewCol.length">
    <view class="da-dropdown-picker-inner" v-for="(vc, vci) in viewCol" :key="vci">
      <scroll-view class="da-dropdown-picker-view" scroll-y>
        <view
          class="da-dropdown-picker-item"
          :class="vr.checked ? 'is-actived' : ''"
          v-for="(vr, vri) in viewRow[vci]"
          :key="vr.label + vri"
          @click="handleSelect(vr, vci, vri)"
        >
          <text class="da-dropdown-picker-item--name">{{ vr.label }}</text>
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script>
import { defineComponent, ref, watch } from 'vue'
import { deepClone } from '../utils'

export default defineComponent({
  props: {
    dropdownItem: {
      type: Object,
      default: null,
    },
    dropdownIndex: {
      type: Number,
    },
  },
  emits: ['success'],
  setup(props, { emit }) {
    const viewCol = ref([])
    const viewRow = ref([])

    function checkData(selected, list) {
      for (let i = 0; i < list.length; i++) {
        const k = list[i]
        for (let j = 0; j < selected.length; j++) {
          const x = selected[j]
          if (k.value === x) {
            k.checked = true
            viewCol.value.push(k.value)
            viewRow.value.push(list)
            if (k.children?.length) {
              checkData(selected, k.children)
            }
            break
          }
        }
      }
    }

    function initData(item) {
      const list = deepClone(item?.options || [])
      if (list?.length) {
        if (item.value?.length) {
          viewCol.value = []
          viewRow.value = []

          checkData(item.value, list)
        } else {
          viewCol.value.push('tmpValue')
          viewRow.value.push(list)
        }
      } else {
        viewCol.value = []
        viewRow.value = []
      }
    }

    function handleSelect(item, colIndex, _rowIndex) {
      let lastItem = false
      viewCol.value.splice(colIndex)
      viewCol.value[colIndex] = item.value

      if (viewRow.value[colIndex]?.length) {
        viewRow.value[colIndex].forEach((k) => {
          k.checked = false
        })
      }

      item.checked = true
      const list = item?.children || null

      if (list?.length) {
        viewCol.value[colIndex + 1] = 'tmpValue'
        viewRow.value[colIndex + 1] = list
        lastItem = false
      } else {
        console.warn('最后一项', item)
        lastItem = true
      }

      try {
        if (viewRow.value[colIndex + 1]?.length) {
          viewRow.value[colIndex + 1].forEach((k) => {
            k.checked = false
          })
        }
      } catch (e) {
        console.warn('try clean row data', e)
        // --
      }

      if (lastItem) {
        if (props.dropdownItem?.prop) {
          const res = { [props.dropdownItem.prop]: deepClone(viewCol.value) }
          emit('success', res, viewCol.value, item, props.dropdownIndex)
        } else {
          console.error(`菜单项${props.dropdownItem.title}未定义prop，返回内容失败`)
        }
      }
    }

    watch(
      () => props.dropdownItem,
      (v) => {
        initData(v)
      },
      { immediate: true, deep: true },
    )

    return {
      viewCol,
      viewRow,

      handleSelect,
    }
  },
})
</script>

<style lang="scss" scoped>
.da-dropdown-picker {
  display: flex;
  width: 100%;
  min-height: 273 * 2rpx;
  max-height: 500 * 2rpx;
  overflow: hidden;
  line-height: 1;

  &-inner:nth-child(1) {
    min-width: 100 * 2rpx;
    background-color: #f8f7fa;
  }
  &-inner:nth-child(2) {
    flex: 1;
    background-color: #fff;
  }

  &-view {
    display: flex;

    /* #ifdef MP-ALIPAY */
    flex-direction: column;
    flex-wrap: wrap;

    /* #endif */

    width: 100%;
    height: 100%;
  }

  &-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 30rpx;
    font-size: 28rpx;
    color: var(--dropdown-text-color);
    text-align: left;

    &--icon {
      width: 24rpx;
      height: 24rpx;

      &::after {
        /* stylelint-disable-next-line font-family-no-missing-generic-family-keyword */
        font-family: 'da-dropdown-iconfont' !important;
        font-size: 28rpx;
        font-style: normal;
        content: '\e643';
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }
    }

    &--check {
      flex-shrink: 0;
      width: 24rpx;
      height: 24rpx;

      &::after {
        /* stylelint-disable-next-line font-family-no-missing-generic-family-keyword */
        font-family: 'da-dropdown-iconfont' !important;
        font-size: 28rpx;
        font-style: normal;
        content: '\e696';
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }
    }

    &.is-actived {
      color: #8041e6;
    }
  }
}
</style>
