import { action } from "@/lib/constants";
import { wordFilter } from "@/lib/utils";
import { useModalStore, useSheetStore } from "@/store";
import { TCustomer, TSupplier } from "@shared/models";
import { Plus, Search } from "lucide-react";
import { useState } from "react";

const SearchUser = ({ args }) => {
  const { storedUsers, setUser, userType } = args;
  const [filteredItems, setFilteredItems] = useState<(TCustomer | TSupplier)[]>(storedUsers);

  const handleSearchLogic = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const filtered = storedUsers.filter((item) => wordFilter(item.name, value));
    setFilteredItems(filtered);
  };

  const handleSelectUser = (item: TCustomer | TSupplier) => {
    setUser(userType, item);
    useModalStore.getState().closeModal();
  };

  const handleAddNewUser = () => {
    useModalStore.getState().closeModal();
    if (userType === "customer") useSheetStore.getState().openSheet(action.customer.create);
    else useSheetStore.getState().openSheet(action.supplier.create);
  };

  return (
    <div className={`h-[350px] w-[450px]`}>
      <div
        className={`relative flex h-8 w-[200px] items-center rounded border border-gray-300 px-2 focus-within:border-blue-300 focus-within:bg-blue-50/30 dark:border-zinc-700 focus-within:dark:bg-zinc-700/20`}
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
        onClick={handleAddNewUser}
      >
        <Plus className={`h-4 w-4 text-blue-600 dark:text-blue-400`}></Plus>
      </button>

      <div className={`mt-2`}>
        <p className={`mb-2 text-gray-400`}>suggestions</p>
        <div className={`grid h-[274px] auto-rows-max grid-cols-2 gap-2 overflow-y-auto`}>
          {filteredItems?.map((item) => {
            return (
              <div
                key={item.id}
                onClick={() => handleSelectUser(item)}
                className={`rounded border border-zinc-200 px-2 py-1 hover:bg-gray-100 dark:border-zinc-600 hover:dark:bg-zinc-700/60`}
              >
                {item.name} - {item.identifier} - {item.address}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SearchUser;
