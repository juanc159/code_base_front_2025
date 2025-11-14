<script lang="ts" setup>
defineOptions({
  name: 'AppAutocomplete',
  inheritAttrs: false,
})

// const { class: _class, label, variant: _, ...restAttrs } = useAttrs()

const elementId = computed (() => {
  const attrs = useAttrs()
  const _elementIdToken = attrs.id
  const _id = useId()

  return _elementIdToken ? `app-autocomplete-${_elementIdToken}` : _id
})

const label = computed(() => useAttrs().label as string | undefined)

const requiredField = computed(
  () => useAttrs().requiredField as boolean | undefined
);

const tooltip = computed(
  () => useAttrs().tooltip as object | undefined
);
</script>

<template>
  <div
    class="app-autocomplete flex-grow-1"
    :class="$attrs.class"
  >
    <VLabel v-if="label" :for="elementId" class="mb-1 text-body-2 text-high-emphasis">
      {{ label }}
      <span v-if="requiredField">&nbsp; <b class="text-warning">*</b></span>
      <VTooltip v-if="tooltip" :location="tooltip.location ?? 'top'">
        <template #activator="{ props }">
          <VIcon v-if="tooltip.icon" v-bind="props" :icon="tooltip.icon" />
        </template>
        <span>{{ tooltip.text }}</span>
      </VTooltip>
    </VLabel>
    
    <VAutocomplete
      v-bind="{
        ...$attrs,
        class: null,
        label: undefined,
        id: elementId,
        variant: 'outlined',
        menuProps: {
          contentClass: [
            'app-inner-list',
            'app-autocomplete__content',
            'v-autocomplete__content',
          ],
        },
      }"
    >
      <template
        v-for="(_, name) in $slots"
        #[name]="slotProps"
      >
        <slot
          :name="name"
          v-bind="slotProps || {}"
        />
      </template>
    </VAutocomplete>
  </div>
</template>
