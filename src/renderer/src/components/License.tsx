import { TriangleAlert } from "lucide-react";
import cover from "../assets/apexcover.png";
import Input from "./Input";

type Props = {
  data: {
    success: boolean;
    message: string;
    code: number;
  };
};
const License = ({ licenseData }) => {
  return (
    <div>
      <img className="h-screen object-cover blur-[4px]" src={cover} alt="" />
      <div
        className={`bg-whtie fixed inset-0 m-auto flex h-[300px] w-[500px] flex-col items-center rounded border bg-white p-6 text-center shadow-md shadow-gray-100`}
      >
        <TriangleAlert className={`h-8 w-8`} fill="#d92121" stroke="white" />
        <h2 className={`mt-2 text-lg font-medium`}>{licenseData.message}</h2>
        <p className={`mt-2 w-[350px]`}>
          Please enter lisence key. You may want to contact the support.
        </p>

        <Input className={`mx-auto mt-8 w-[70%]`} placeholder="license key" />
        <button
          className={`mt-4 h-8 w-[100px] cursor-pointer rounded border border-blue-400 text-blue-600`}
        >
          verify
        </button>
      </div>
    </div>
  );
};

export default License;
