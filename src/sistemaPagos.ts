type Pago =
  | { metodo: "tarjeta"; numeroTarjeta: string; cvv: string }
  | { metodo: "transferencia"; banco: string; cuenta: string }
  | { metodo: "efectivo" }

function validarPago(pago: Pago) {
  if (pago.metodo === "tarjeta") {
    return pago.numeroTarjeta.length === 16 && pago.cvv.length === 3
  } else if (pago.metodo === "transferencia") {
    return !!pago.banco && !!pago.cuenta
  } else {
    return true
  }
}

const pagos: Pago[] = [
  { metodo: "tarjeta", numeroTarjeta: "1234567890123456", cvv: "123" },
  { metodo: "transferencia", banco: "Bancolombia", cuenta: "001245678" },
  { metodo: "efectivo" }
]

console.log(pagos.map(p => ({ ...p, valido: validarPago(p) })))
