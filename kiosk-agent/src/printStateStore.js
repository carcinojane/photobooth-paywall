const state = {
  currentOrder: null
};

function setCurrentOrder(order) {
  state.currentOrder = order;
}

function getCurrentOrder() {
  return state.currentOrder;
}

function clearCurrentOrder() {
  state.currentOrder = null;
}

module.exports = {
  setCurrentOrder,
  getCurrentOrder,
  clearCurrentOrder
};
