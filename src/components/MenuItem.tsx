import type { menuItemsType } from "../types";

type menuItemsProps = {
  item: menuItemsType;
  addItemToOrder: (item: menuItemsType) => void;
};

export const MenuItems = ({ item, addItemToOrder }: menuItemsProps) => {
  return (
    <button
      onClick={() => addItemToOrder(item)}
      className="flex gap-3 w-full hover:bg-purple-800 cursor-pointer hover:text-white justify-between border-2 hover:animate-pulse border-purple-400  pl-3 pr-2.5 py-0.5 "
    >
      <p>{item.name}</p>
      <p className="text-lg font-bold">${item.price}</p>
    </button>
  );
};
