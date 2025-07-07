// Vuex store module
export default {
  getters: {
    currentFieldName: (state) => state.fieldNames[state.currentSystem],
  },
  mutations: {
    setCurrentSystem(state, system) {
      state.currentSystem = system;
    },
  },
  state: {
    currentSystem: 'management', // 或 'data'
    fieldNames: {
      data: 'dataField',
      management: 'managementField',
    },
  },
};
