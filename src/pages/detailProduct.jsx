import { useParams } from "react-router-dom";
import { getDetailProduct } from "../Services/product.service";
import { useEffect, useState } from "react";
import { useAuthenticate } from "../hooks/useLogin";

const DetailProductPage = () => {
  const [detailProd, setDetailProd] = useState({});
  const id = useParams().id;
  useAuthenticate();
  useEffect(() => {
    getDetailProduct(id, (res) => {
      setDetailProd(res);
    });
  }, [id]);
  return (
    <>
      <div className="w-100 min-h-screen flex justify-center items-center">
        {Object.keys(detailProd).length > 0 && (
          <div className="flex font-sans max-w-2xl">
            <div className="flex-none w-48  relative">
              <img
                src={detailProd.image}
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <form className="flex-auto p-6">
              <div className="flex flex-wrap">
                <h1 className="flex-auto text-lg font-semibold text-slate-900">
                  {detailProd.title}
                </h1>
                <div className="text-lg font-semibold text-slate-500">
                  ${detailProd.price}
                </div>
                <div className="w-full flex-none text-sm font-medium text-slate-700 mt-2">
                  {detailProd.category}
                </div>
              </div>
              <div className="flex items-baseline mt-4 mb-6 pb-6 border-b border-slate-200">
                <div className="space-x-2 flex text-sm">
                  {detailProd.description}
                </div>
              </div>
              <div className="flex space-x-4 mb-6 text-sm font-medium">
                <div className="flex-auto flex space-x-4">
                  <button
                    className="h-10 px-6 font-semibold rounded-md bg-black text-white"
                    type="submit"
                  >
                    Buy now
                  </button>
                  <button
                    className="h-10 px-6 font-semibold rounded-md border border-slate-200 text-slate-900"
                    type="button"
                  >
                    Add to bag
                  </button>
                </div>
                <button
                  className="flex-none flex items-center justify-center w-9 h-9 rounded-md text-slate-300 border border-slate-200"
                  type="button"
                  aria-label="Like"
                >
                  <svg
                    width="20"
                    height="20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                    />
                  </svg>
                </button>
              </div>
              <p className="text-sm text-slate-700">
                Review :{" "}
                <span className="text-green-600">
                  {detailProd.rating.rate}/5
                </span>{" "}
                ({detailProd.rating.count})
              </p>
            </form>
          </div>
        )}
      </div>
    </>
  );
};
export default DetailProductPage;
