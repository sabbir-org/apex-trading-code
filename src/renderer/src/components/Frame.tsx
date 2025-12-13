import {
  CustomLink,
  DarkToggle,
  Menu,
  MiniToast,
  Modal,
  Notification,
  Sheet,
  Spinner,
  Subtitle,
  Toast
} from "@/components";
import { useAutoUpdate, useFix, useMenu } from "@/hooks";
import { action } from "@/lib/constants";
import { useCloudStore, useMiniToastStore } from "@/store";
import {
  Anchor,
  Grid2x2,
  Package,
  PlusCircle,
  Truck,
  User,
  UserRoundPen,
  WandSparkles
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { v4 } from "uuid";
import icon from "../assets/icon.png";

const Frame = ({ children }) => {
  const { status, restartApp } = useAutoUpdate();

  const {} = useFix();

  return (
    <div className={`h-full`}>
      <DarkToggle />
      <Sidebar />
      <Main>{children}</Main>
      <Toast />
      <MiniToast />
      <Modal />
      <Sheet />

      {status.includes("Update now") && (
        <Notification className={`flex h-[140px] w-[400px] gap-x-2 px-4 py-6`}>
          <WandSparkles className={`h-5 w-5 text-blue-600 dark:text-blue-400`} />
          <div>
            <h2 className={`text-base font-medium`}>A new version is available</h2>
            <p className={`mt-1 mb-4 text-gray-600 dark:text-gray-400`}>
              Click on update to install the new version
            </p>

            <button
              className={`absolute right-4 bottom-4 cursor-pointer rounded bg-blue-50 px-4 py-1 font-medium text-blue-700 dark:bg-zinc-700/50 dark:text-blue-400`}
              onClick={restartApp}
            >
              Update
            </button>
          </div>
        </Notification>
      )}
    </div>
  );
};

const Sidebar = () => {
  const menuHook = useMenu();
  const { user, loading, syncFile } = useCloudStore();
  const navigate = useNavigate();
  const [newId, setNewId] = useState("");

  useEffect(() => {
    if (!user) syncFile();
    window.context.onBackupComplete((data) => {
      useMiniToastStore.getState().toast(action.common.autosync, data.message, "cloud");
    });
  }, []);

  function handleMenuClick(e: React.MouseEvent) {
    const id = v4();
    setNewId(id);
    menuHook.openMenu(id, e, { x: e.clientX, y: e.clientY });
  }

  return (
    <div
      className={`fixed top-0 left-0 z-10 flex h-full w-[200px] flex-col justify-between border-r bg-white dark:bg-zinc-800`}
    >
      <div className={`p-4`}>
        <nav
          className={`mb-8 flex items-center gap-x-2`}
          // onClick={() => useMiniToastStore.getState().toast("hello", "updated", "cloud")}
        >
          <img src={icon} className={`h-[20px]`} alt="icon" />{" "}
          <span className={`font-medium`}>Apex Trading</span>
        </nav>

        <Subtitle className={`mb-3`}>Menu</Subtitle>

        <div className={`space-y-1`}>
          <CustomLink to={"/"}>
            <Grid2x2 size={16} />
          </CustomLink>
          <CustomLink to={"/product"}>
            <Package size={16} />
          </CustomLink>

          <CustomLink to={"/customer"}>
            <User size={16} />
          </CustomLink>
          <CustomLink to={"/supplier"}>
            <UserRoundPen size={16} />
          </CustomLink>

          <CustomLink to={"/sales"}>
            <Truck size={16} />
          </CustomLink>

          <CustomLink to={"/purchases"}>
            <Anchor size={16} />
          </CustomLink>
        </div>

        <div className={`mt-4 flex w-full flex-col gap-y-2`}>
          <button
            className={`mx-auto flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-blue-300 px-2 text-lg text-blue-600 outline-[4px] outline-blue-100 dark:border-gray-700 dark:text-blue-400 dark:outline-gray-600`}
            onClick={handleMenuClick}
          >
            +
          </button>
          {menuHook.openMenuId === newId && (
            <Menu hook={menuHook}>
              <div className={`flex flex-col`} onClick={menuHook.closeMenu}>
                <button
                  className={`flex h-8 items-center justify-between rounded px-2 outline-none hover:bg-gray-100 hover:dark:bg-zinc-700/60`}
                  onClick={() => navigate("/newsale")}
                >
                  create bill{" "}
                  <PlusCircle className={`h-4 w-4 text-blue-600 dark:text-blue-400`}></PlusCircle>
                </button>
                <button
                  className={`flex h-8 items-center justify-between rounded px-2 outline-none hover:bg-gray-100 hover:dark:bg-zinc-700/60`}
                  onClick={() => navigate("/newpurchase")}
                >
                  make purhase{" "}
                  <PlusCircle className={`h-4 w-4 text-blue-600 dark:text-blue-400`}></PlusCircle>
                </button>
              </div>
            </Menu>
          )}
        </div>
      </div>
      <div className={`p-2`}>
        {user ? (
          <div className={`ml-8 flex h-8 items-center space-x-4`}>
            <img className={`h-6 w-6 rounded-full`} src={user.picture} alt="dp" />
            <span className={``}>{user.name}</span>
          </div>
        ) : (
          <button
            className={`flex h-8 w-full cursor-pointer items-center justify-center rounded bg-blue-600 text-white dark:bg-transparent dark:border dark:border-zinc-700 dark:text-blue-400`}
            onClick={syncFile}
          >
            {loading ? <Spinner /> : "Cloud sync"}
          </button>
        )}
      </div>
    </div>
  );
};

const Main = ({ children }) => {
  return (
    <div
      /**
  |--------------------------------------------------
  | min-h-full flex-1 not used
  |--------------------------------------------------
  */ className={`ml-[200px] p-4`}
    >
      {children}
    </div>
  );
};
export default Frame;
