import { useEffect } from "react";
import { Route, Routes } from "react-router";
import { Frame } from "./components";
import {
  Customer,
  Dashboard,
  NewPurchase,
  NewSale,
  Product,
  Purchases,
  Sales,
  Supplier
} from "./pages";
import CustomerDetails from "./pages/customer/CustomerDetails";
import { useExtraStore } from "./store";
import { useThemeStore } from "./store/data/themeStore";

function App() {
  useEffect(() => {
    (async () => {
      await window.context.reloadDatabase();
    })();
    useExtraStore.getState().fetchAll();

    useThemeStore.getState().loadTheme();
  }, []);

  return (
    <Frame>
      <Routes>
        <Route path="/" element={<Dashboard></Dashboard>}></Route>
        <Route path="/product" element={<Product></Product>}></Route>
        <Route path="/customer">
          <Route index element={<Customer></Customer>}></Route>
          <Route path=":id" element={<CustomerDetails></CustomerDetails>}></Route>
        </Route>
        <Route path="/supplier" element={<Supplier></Supplier>}></Route>
        <Route path="/sales" element={<Sales></Sales>}></Route>
        <Route path="/purchases" element={<Purchases></Purchases>}></Route>
        <Route path="/newsale" element={<NewSale></NewSale>}></Route>
        <Route path="/newpurchase" element={<NewPurchase></NewPurchase>}></Route>
        <Route path="*" element={<h2>page not found</h2>} />
      </Routes>
    </Frame>
  );
}

export default App;
