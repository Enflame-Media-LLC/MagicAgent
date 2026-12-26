<script setup lang="ts">
import type { FlowEmits, FlowProps, FlowSlots } from "@vue-flow/core";
import { Background } from "@vue-flow/background";
import { VueFlow } from "@vue-flow/core";
import { useForwardPropsEmits } from "reka-ui";
import "@vue-flow/core/dist/style.css";
import "@vue-flow/core/dist/theme-default.css";

const props = withDefaults(defineProps<FlowProps>(), {
  deleteKeyCode: () => ["Backspace", "Delete"],
  fitViewOnInit: true,
  panOnDrag: false,
  panOnScroll: true,
  selectNodesOnDrag: true,
  zoomOnDoubleClick: false,
});

const emits = defineEmits<FlowEmits>();
const slots = defineSlots<FlowSlots>();
// Shallow-cast to keep TS7 from exhausting instantiation depth on the huge
// vue-flow prop/emit generics; the result is only spread via v-bind.
const forwarded = useForwardPropsEmits(
  props as Record<string, unknown>,
  emits as (name: string, ...args: unknown[]) => void,
);
</script>

<template>
  <VueFlow data-slot="canvas" v-bind="forwarded">
    <Background />

    <template v-if="slots['connection-line']" #connection-line="connectionLineProps">
      <slot name="connection-line" v-bind="connectionLineProps" />
    </template>

    <template v-if="slots['zoom-pane']" #zoom-pane>
      <slot name="zoom-pane" />
    </template>

    <slot />
  </VueFlow>
</template>
