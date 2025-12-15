import { bdt, fmtd } from "@/lib/utils";
import icon from "../../assets/icon.png";

const Invoice = ({ saleData, pdfRef }) => {
  const { products, customer, serial, poNum, chalanNum, billingDate, paid, paymentOption } =
    saleData;

  const billAmount = products?.reduce((acc, curr) => acc + curr.rate * curr.quantity, 0) || 0;
  const prevDue = customer?.totalPurchase - customer?.totalPaid || 0;

  return (
    <>
      <div className={`p-12`} ref={pdfRef}>
        <img src={icon} className={`absolute h-6 w-6`} alt="logo" />
        <h2 className={`text-center text-lg font-medium`}>Apex Trading Co.</h2>
        <p className={`mb-8 text-center`}>72 B.C.C Road, Wari, Dhaka</p>

        <div className={`flex justify-between gap-x-16`}>
          <div className={`w-[55%]`}>
            <div className={`flex`}>
              <p className={`w-[40%]`}>Bill number </p>
              <p className={`before:mr-1 before:content-[':']`}>
                {customer ? `${serial}-${customer.name.toLowerCase()}` : serial}
              </p>
            </div>
            <div className={`flex`}>
              <p className={`w-[40%]`}>Customer name </p>
              <p className={`before:mr-1 before:content-[':']`}>{customer?.name}</p>
            </div>
            <div className={`flex`}>
              <p className={`w-[40%]`}>Adress</p>
              <p className={`before:mr-1 before:content-[':']`}>{customer?.address}</p>
            </div>
            <div className={`flex`}>
              <p className={`w-[40%]`}>Phone </p>
              <p className={`before:mr-1 before:content-[':']`}>{customer?.phone}</p>
            </div>
          </div>

          <div className={`w-[45%]`}>
            <div className={`flex`}>
              <p className={`w-[45%]`}>Bill Date </p>
              <p className={`before:mr-1 before:content-[':']`}>{fmtd(billingDate)}</p>
            </div>
            <div className={`flex`}>
              <p className={`w-[45%]`}>PO Number </p>
              <p className={`before:mr-1 before:content-[':']`}>{poNum}</p>
            </div>
            <div className={`flex`}>
              <p className={`w-[45%]`}>Chalan Number </p>
              <p className={`before:mr-1 before:content-[':']`}>{chalanNum}</p>
            </div>
          </div>
        </div>
        <div className={`mt-4 h-[450px] border-t border-dashed border-[#7c7c7c] pt-4`}>
          <table className={`w-full border dark:border-[#52525c]`}>
            <thead>
              <tr className={`border-b border-black dark:border-[#52525c]`}>
                <th className={`p-1`}>SL</th>
                <th className={`border-l border-black p-1 dark:border-[#52525c]`}>Product Name</th>
                <th className={`border-l border-black p-1 dark:border-[#52525c]`}>Brand</th>
                <th className={`border-l border-black p-1 dark:border-[#52525c]`}>Qty</th>
                <th className={`border-l border-black p-1 dark:border-[#52525c]`}>Unit</th>
                <th className={`border-l border-black p-1 dark:border-[#52525c]`}>Rate</th>
                <th className={`border-l border-black p-1 dark:border-[#52525c]`}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {products?.map((product, index) => (
                <tr
                  key={product.productId}
                  className={`border-b border-black dark:border-[#52525c]`}
                >
                  <td className={`p-1`}>{index + 1}</td>
                  <td className={`border-l border-black p-1 dark:border-[#52525c]`}>
                    {product.name} {product.size}
                  </td>
                  <td className={`border-l border-black p-1 dark:border-[#52525c]`}>
                    {product.brand}
                  </td>
                  <td className={`border-l border-black p-1 dark:border-[#52525c]`}>
                    {product.quantity}
                  </td>
                  <td className={`border-l border-black p-1 dark:border-[#52525c]`}>
                    {product.unit}
                  </td>
                  <td className={`border-l border-black p-1 dark:border-[#52525c]`}>
                    {bdt(product.rate)}
                  </td>
                  <td className={`border-l border-black p-1 dark:border-[#52525c]`}>
                    {bdt(product.quantity * product.rate)}
                  </td>
                </tr>
              ))}
              <tr className={`border-b border-black dark:border-[#52525c]`}>
                <td></td>
                <td className={`border-l border-black p-1 dark:border-[#52525c]`}>Total</td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td className={`p-1`}>{billAmount}</td>
              </tr>
              <tr className={`border-b border-black dark:border-[#52525c]`}>
                <td></td>
                <td className={`border-l border-black p-1 dark:border-[#52525c]`}>Previous Due</td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td className={`p-1`}>{prevDue}</td>
              </tr>

              <tr className={`border-b border-black dark:border-[#52525c]`}>
                <td></td>
                <td className={`border-l border-black p-1 dark:border-[#52525c]`}>
                  Payment({paymentOption.join(", ")})
                </td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td className={`p-1`}>{paid}</td>
              </tr>

              <tr>
                <td></td>
                <td className={`border-l border-black p-1 dark:border-[#52525c]`}>Latest Due</td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td className={`p-1`}>{prevDue + billAmount - paid}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className={`relative`}>
          <p className={`mt-4 w-fit border-t border-dashed border-[#7c7c7c] px-4`}>
            Apex Trading Authorized
          </p>
        </div>
      </div>
      {/* 
      <button
        className={`absolute right-14 bottom-14 h-8 cursor-pointer rounded border border-blue-400 px-4 text-blue-600`}
        onClick={() => {
          htmlToPdf("tset", pdfRef);
        }}
      >
        PDF
      </button> */}
    </>
  );
};

export default Invoice;
