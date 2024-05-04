import Vue from 'vue'

export const store = Vue.observable({
  user: null,
  logout: function () {
    this.user = null
  }
})
