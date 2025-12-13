import { action } from "@/lib/constants";
import { wordFilter } from "@/lib/utils";
import { useModalStore, useSaleStore, useSheetStore } from "@/store";
import { TProduct } from "@shared/models";
import clsx from "clsx";
import { Check, Plus, Search } from "lucide-react";
import { useState } from "react";

const Cart = ({ args }) => {
  const { storedItems, setValue } = args;
  const [filteredItems, setFilteredItems] = useState<TProduct[]>(storedItems);
  const { cart, updateCart, updateCartValue, clearCart } = useSaleStore();

  const handleSearchLogic = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const filtered = storedItems.filter((item) => wordFilter(item.name, value));
    setFilteredItems(filtered);
  };

  const handleAddNewProduct = () => {
    useModalStore.getState().closeModal();
    useSheetStore.getState().openSheet(action.product.create);
  };

  const handleConfirm = () => {
    setValue("products", cart);
    useModalStore.getState().closeModal();
  };

  return (
    <div className={`min-h-[600px] w-[800px]`}>
      <div
        className={`relative flex h-8 w-[200px] items-center rounded border px-2 focus-within:border-blue-300 focus-within:bg-blue-50/30 focus-within:dark:border-zinc-700 focus-within:dark:bg-zinc-700/20`}
      >
        <label htmlFor="search">
          <Search className={`absolute top-2 left-2 h-4 w-4 text-gray-500`} />
        </label>
        <input
          id="search"
          type="text"
          className={`ml-5 w-full outline-none`}
          placeholder="search..."
          onChange={handleSearchLogic}
        />
      </div>

      <button
        className={`absolute top-4 right-4 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-blue-50 dark:bg-zinc-700`}
        onClick={handleAddNewProduct}
      >
        <Plus className={`h-4 w-4 text-blue-600 dark:text-blue-400`}></Plus>
      </button>

      <div className={`mt-2`}>
        <p className={`mb-2 text-gray-400`}>suggestions</p>
        <div className={`h-[480px] overflow-y-auto rounded border`}>
          <div
            className={`sticky top-0 grid h-8 grid-cols-8 items-center gap-x-2 border-b bg-gray-50 px-2 dark:bg-zinc-800`}
          >
            <p className={`col-span-2 font-medium`}>Name</p>
            <p className={`font-medium`}>Brand</p>
            <p className={`font-medium`}>Size</p>
            <p className={`font-medium`}>Unit</p>
            <p className={`font-medium`}>Quantity</p>
            <p className={`font-medium`}>Rate</p>
            <p className={`font-medium`}>Total Cost</p>
          </div>

          {filteredItems?.map((item) => {
            const matchedProduct = cart?.find((prod) => prod.productId === item.id);
            return (
              <div
                key={item.id}
                className={`grid min-h-9 grid-cols-8 items-center gap-x-2 rounded border-b px-2 hover:bg-gray-50 dark:hover:bg-zinc-700/20 ${matchedProduct ? "text-blue-600 dark:text-blue-400" : ""}`}
                onMouseDown={() => updateCart(item)}
              >
                <p className={`col-span-2 flex items-center gap-x-2`}>
                  {matchedProduct ? (
                    <Check
                      className={`h-[13px] w-[13px] rounded-sm border border-blue-500 bg-blue-500 text-white dark:border-zinc-600 dark:bg-zinc-600`}
                    ></Check>
                  ) : (
                    <span
                      className={`block h-[13px] w-[13px] rounded-sm border border-gray-600`}
                    ></span>
                  )}

                  {item.name}
                </p>
                <p>{item.brand}</p>
                <p>{item.size}</p>
                <p>{item.unit}</p>
                {matchedProduct ? (
                  <>
                    <input
                      className={clsx(
                        `h-7 rounded-[2px] px-2 outline-1 outline-blue-400 dark:outline-zinc-700`
                      )}
                      type="text"
                      placeholder={item.quantity.toLocaleString()}
                      onMouseDown={(e) => e.stopPropagation()}
                      onChange={(e) => {
                        if (!Number(e.target.value)) return; // check if text is a number
                        updateCartValue(item, "quantity", Number(e.target.value));
                      }}
                    />
                    <input
                      className={clsx(
                        `h-7 rounded-[2px] px-2 outline-1 outline-blue-400 dark:outline-zinc-700`
                      )}
                      type="text"
                      placeholder={item.rate.toLocaleString()}
                      onMouseDown={(e) => e.stopPropagation()}
                      onChange={(e) => {
                        if (!Number(e.target.value)) return;
                        updateCartValue(item, "rate", Number(e.target.value));
                      }}
                    />
                  </>
                ) : (
                  <>
                    <p>{item.quantity}</p>
                    <p>{item.rate}</p>
                  </>
                )}
                <p>
                  {(() => {
                    const product = cart.find((prod) => prod.productId === item.id);
                    return product ? product.quantity * product.rate : 0;
                  })()}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className={`mt-4 flex justify-between space-x-2`}>
        <button
          className={`cursor-pointer text-blue-600 underline dark:text-blue-400`}
          onClick={clearCart}
        >
          Reset
        </button>
        <button
          className={`h-8 w-[150px] cursor-pointer rounded border border-blue-400 font-medium text-blue-600 dark:border-zinc-700 dark:text-blue-400`}
          onClick={handleConfirm}
        >
          Add
        </button>
      </div>
    </div>
  );
};

export default Cart;
