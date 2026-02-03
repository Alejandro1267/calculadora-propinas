import { Dispatch } from "react";
import { OrderActions } from "../reducers/order-reducer";

type TipPercentageFormProps = {
  dispatch: Dispatch<OrderActions>;
  tip: number;
};

let porcentaje = 0;
function funcion(tip: number) {
  return tip / 100;
}

export default function TipPercentageForm({
  dispatch,
}: TipPercentageFormProps) {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const valor = +event.target.value;
    porcentaje = funcion(valor);
    console.log(porcentaje);
    dispatch({ type: "add-tip", payload: { tip: porcentaje } });
  };

  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      (event.target as HTMLInputElement).blur();
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <div>
      <h3 className="font-black text-2xl">Propina:</h3>
      <form onSubmit={handleSubmit}>
        <div className="flex gap-2">
          <p>Porcentaje:</p>
          <div
            className="flex gap-1 border"
            style={{ display: "inline-flex", width: "12%" }}
          >
            <input
              className="font-black"
              type="number"
              name="tip"
              onChange={handleChange}
              onKeyUp={handleKeyPress}
              style={{ width: "100%" }}
            />
            <p className="font-black">%</p>
          </div>
        </div>
      </form>
    </div>
  );
}
