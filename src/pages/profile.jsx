import { useAuthenticate, useLogin } from "../hooks/useLogin";

const ProfilePages = () => {
  const user = useLogin();
  useAuthenticate();
  return (
    <>
      <div className="text-center h-screen flex justify-center items-center">
        <h1 className="text-4xl text-center">
          Welcome to Your Profile{" "}
          <span className="text-orange-500">{user}</span>
        </h1>
      </div>
    </>
  );
};

export default ProfilePages;
