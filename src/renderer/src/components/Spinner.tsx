import style from "./css/spinner.module.css";

function Spinner() {
  return (
    <div
      className={`${style.spin} h-4 w-4 rounded-full border-2 border-blue-200 border-b-blue-600`}
    ></div>
  );
}

export default Spinner;
