export let gastos = [];

export function adicionarGasto(gasto) {
  gastos.push(gasto);
}

export function removerGastos() {
  gastos.splice(index, 1);
}
