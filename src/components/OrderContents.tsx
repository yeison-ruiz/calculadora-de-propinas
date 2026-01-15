import { formatPrice } from "../helpers";
import type { menuItemsType, orderItem } from "../types";

type orderContentsProps = {
  order: orderItem[];
  removeItem: (id: menuItemsType["id"]) => void;
};

export const OrderContents = ({ order, removeItem }: orderContentsProps) => {
  return (
    <div>
      <h2 className="text-2xl uppercase font-extrabold text-center">Consumo</h2>
      <div className=" mt-5">
        {order.length === 0 ? (
          <span>La Orden Esta Vacia</span>
        ) : (
          order.map((item) => (
            <div
              key={item.id}
              className="flex gap-3 items-center justify-between space-y-4 border-t border-gray-200 py-3 px-3 last-of-type:border-b"
            >
              <div>
                <p className="text-lg font-normal">
                  {item.name} - {formatPrice(item.price)}
                </p>

                <p className="text-lg font-bold">
                  Cantidad: {item.quantity} -
                  {formatPrice(item.price * item.quantity)}
                </p>
              </div>
              <button
                onClick={() => removeItem(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer hover:bg-red-700"
              >
                X
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
