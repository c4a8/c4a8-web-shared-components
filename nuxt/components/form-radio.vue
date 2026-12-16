<template>
  <div class="form__radio-control mb-1 vue-component">
    <template v-if="radio?.placeholder">
      <input
        class="form__radio"
        type="radio"
        :data-form-group="group"
        :required="required"
        :name="otherName"
        :id="otherId"
      />
      <label class="form__radio-label" :for="otherId"></label>
      <input
        class="form__input form-control form-control-sm"
        type="text"
        :name="name"
        :id="idValue"
        :placeholder="radio?.placeholder"
        :data-form-group="group"
      />
    </template>
    <template v-else>
      <input
        class="form__radio"
        type="radio"
        :name="name"
        :id="idValue"
        :value="valueAttribute"
        :data-form-group="group"
        :required="required"
        @change="changed(radio)"
      />
      <label class="form__radio-label" :for="idValue" v-html="radio?.label"> </label>
    </template>
  </div>
</template>
<script>
export default {
  tagName: 'form-radio',
  computed: {
    otherId() {
      return `${this.idValue}_radio`;
    },
    otherName() {
      return `${this.radio.id}_radio`;
    },
    required() {
      return this.radio?.required ? 'required' : null;
    },
    idValue() {
      return this.id ? this.id : this.radio.id;
    },
    // Ohne value-Attribut schickt ein Radio nur 'on', die Auswahl waere also
    // nicht erkennbar. radio.value erlaubt einen von der id abweichenden Wert,
    // etwa den Optionswert eines Personio-Attributs.
    valueAttribute() {
      return this.radio?.value ?? this.radio?.id;
    },
  },
  props: {
    radio: Object,
    group: String,
    id: String,
    name: String,
  },
  methods: {
    changed(radio) {
      this.$emit('action-changed', radio.changeAction || null);
    },
  },
};
</script>
