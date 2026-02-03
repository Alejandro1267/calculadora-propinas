import { useMemo, Dispatch } from "react";
import { OrderItem } from "../types";
import { formatCurrency } from "../helpers";
import { OrderActions } from "../reducers/order-reducer";

type OrderTotalsProps = {
  order: OrderItem[];
  tip: number;
  dispatch: Dispatch<OrderActions>;
};

export default function OrderTotals({
  order,
  tip,
  dispatch,
}: OrderTotalsProps) {
  const subtotalAmount = useMemo(
    () => order.reduce((total, item) => total + item.quantity * item.price, 0),
    [order]
  );

  return (
    <>
      <div className="space-y-3">
        <h2 className="font-black text-2xl">Totales y Propinas:</h2>
        <p>
          Subtotal a Pagar:
          <span className="font-bold"> {formatCurrency(subtotalAmount)}</span>
        </p>
        <p>
          Propinas:
          <span className="font-bold">
            {" "}
            {formatCurrency(tip * subtotalAmount)}
          </span>
        </p>
        <p>
          Total a Pagar:
          <span className="font-bold">
            {" "}
            {formatCurrency(subtotalAmount + tip * subtotalAmount)}
          </span>
        </p>
      </div>
      <button
        className="w-full bg-black text-white p-3 font-bold mt-10 rounded disabled:opacity-25"
        disabled={subtotalAmount + tip * subtotalAmount === 0}
        onClick={() => dispatch({ type: "place-order" })}
      >
        Guardar Orden
      </button>
    </>
  );
}
