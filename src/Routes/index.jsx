import { Fragment } from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  redirect,
  Route,
} from "react-router-dom";
import { PrivateLayout, PublicLayout } from "./layout";
import Login from "./login";
import Home from "./Home";

const isAuthenticated = () => {
  return localStorage.getItem("user");
};

const privateLoader = async () => {
  if (!isAuthenticated()) {
    throw redirect("/login");
  }
  return null;
};

const publicLoader = async () => {
  if (isAuthenticated()) {
    throw redirect("/");
  }
  return null;
};

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Fragment>
      <Route path="/" element={<PrivateLayout />} loader={privateLoader}>
        <Route path="/" element={<Home />} />
      </Route>
      <Route path="/" element={<PublicLayout />} loader={publicLoader}>
        <Route path="/login" element={<Login />} />
      </Route>
    </Fragment>
  )
);
