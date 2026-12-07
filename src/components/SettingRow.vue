<template>
  <div class="setting-group">
    <label>{{ title }}</label>

    <div class="password-wrapper">
      <input
        v-model="model"
        :name="name"
        :placeholder="placeholder"
        :type="!secure ? 'text' : show ? 'text' : 'password'"
      />

      <button v-if="secure" @click="show = !show">
        {{ showToken ? "Hide" : "Show" }}
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: "SettingRow",
  props: {
    settings: Object,
    name: String,
    title: String,
    placeholder: String,
    isSecure: {
      type: Array,
      default: () => [],
    },
  },

  computed: {
    model: {
      get() {
        return this.settings[this.name];
      },
      set(value) {
        this.settings[this.name] = value;
      },
    },

    secure() {
      return this.isSecure.includes(this.name);
    },
  },

  data() {
    return {
      show: false,
    };
  },
};
</script>
