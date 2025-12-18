import { TlicenseData } from "@/lib/constants";
import { TriangleAlert } from "lucide-react";
import { useState } from "react";
import cover from "../assets/apexcover.png";
import Input from "./Input";

type Props = {
  biosId: string | null;
  licenseData: TlicenseData;
  setLicenseData: React.Dispatch<React.SetStateAction<TlicenseData | null>>;
};

const License: React.FC<Props> = ({ biosId, licenseData, setLicenseData }) => {
  const [key, setKey] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(biosId!);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const handleVerification = async () => {
    const res = await window.context.verifyLicense(key);
    setLicenseData(res);
  };

  return (
    <div>
      <img className="h-screen object-cover blur-[4px]" src={cover} alt="" />
      <div
        className={`bg-whtie fixed inset-0 m-auto grid h-[300px] w-[500px] justify-center rounded border bg-white p-6 text-center shadow-md shadow-gray-100`}
      >
        <TriangleAlert className={`mx-auto h-8 w-8`} fill="#d92121" stroke="white" />
        <h2 className={`mt-2 text-lg font-medium`}>{licenseData.message}</h2>
        <p className={`mt-2 w-[400px]`}>
          If you do not have a license key, please copy and send the following{" "}
          <span className={`text-blue-700`}>ID</span> to the developer for a license key.
        </p>

        <div className={`mx-auto mt-4 flex rounded border text-zinc-400`}>
          <span className={`flex h-8 items-center border-r border-zinc-300 bg-zinc-100 px-2`}>
            ID
          </span>
          <span
            className={`flex h-8 cursor-pointer items-center px-2 transition-all`}
            onClick={handleCopy}
          >
            {copied ? "copied" : biosId}
          </span>
        </div>

        <Input
          className={`mx-auto mt-2 w-full`}
          placeholder="enter license key"
          onChange={(e) => setKey(e.target.value)}
        />
        <button
          className={`mx-auto mt-4 h-8 w-[100px] cursor-pointer rounded border border-blue-400 text-blue-600`}
          onClick={handleVerification}
        >
          verify
        </button>
      </div>
    </div>
  );
};

export default License;
