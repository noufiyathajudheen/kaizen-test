import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar";

export const PrivateLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
};

export const PublicLayout = () => {
  return <Outlet />;
};
