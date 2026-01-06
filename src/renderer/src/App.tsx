import { WandSparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Route, Routes } from "react-router";
import { Frame, License, Notification } from "./components";
import { useFix } from "./hooks";
import { TlicenseData } from "./lib/constants";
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
  const {} = useFix();
  const [status, setStatus] = useState<string>("");
  const [biosId, setBiosId] = useState<string | null>(null);
  const [licenseData, setLicenseData] = useState<TlicenseData | null>(null);

  useEffect(() => {
    (async () => {
      const biosId = await window.context.getBiosUUID();
      setBiosId(biosId);
      const res = await window.context.checkLicense();

      setLicenseData(res);
    })();
    useExtraStore.getState().fetchAll();
    useThemeStore.getState().loadTheme();

    window.context.onUpdateStatus((_event, message: string) => {
      setStatus(message);
    });
  }, []);

  if (!licenseData) return <div>Loading...</div>;

  if (!licenseData?.success)
    return <License licenseData={licenseData} biosId={biosId} setLicenseData={setLicenseData} />;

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

      {status.includes("update now") && (
        <Notification className={`flex h-[140px] w-[400px] gap-x-2 px-4 py-6`}>
          <WandSparkles className={`h-5 w-5 text-blue-600 dark:text-sky-400`} />
          <div>
            <h2 className={`text-base font-medium`}>A new version is available</h2>
            <p className={`mt-1 mb-4 text-gray-600 dark:text-gray-400`}>
              Click on update to install the new version
            </p>

            <button
              className={`absolute right-4 bottom-4 cursor-pointer rounded bg-blue-50 px-4 py-1 font-medium text-blue-700 dark:bg-zinc-700/50 dark:text-sky-400`}
              onClick={window.context.restartApp}
            >
              Update
            </button>
          </div>
        </Notification>
      )}
    </Frame>
  );
}

export default App;
