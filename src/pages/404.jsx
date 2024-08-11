import { useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();
  return (
    <div className="flex flex-col justify-center min-h-screen items-center ">
      <h1 className="mb-2 font-bold text-2xl ">Oops&nbsp;</h1>
      <p>Sorry unexpexted error has occured</p>
      <p>{`${error.statusText} ${error.status}`}</p>
    </div>
  );
};
export default ErrorPage;
