import { Header } from "./components/Header";
import { MenuItems } from "./components/MenuItem";
import { menuItems } from "./data/db";
import { useOrder } from "./hook/useOrder";

import { OrderContents } from "./components/OrderContents";

function App() {
  const { addItemToOrder, order, removeItem } = useOrder();

  return (
    <>
      <Header />

      <main className="max-w-7xl mx-auto py-20  grid md:grid-cols-2">
        <div className="p-3">
          <h2 className="text-2xl font-black text-center uppercase"> Menu </h2>
          <div className="mt-5 space-y-2">
            {menuItems.map((item) => (
              <MenuItems
                item={item}
                key={item.id}
                addItemToOrder={addItemToOrder}
              />
            ))}
          </div>
        </div>
        <div>
          <div className="border-2 border-purple-400 m-3 p-3 rounded-lg space-y-4 h-dvh overflow-y-auto">
            <OrderContents order={order} removeItem={removeItem} />
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
