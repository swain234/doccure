import { Route, Routes } from "react-router";
import { authRoutes, publicRoutes } from "./router.link";
import AuthLayout from "../layouts/authLayout";
import PharmacyLayout from "../layouts/pharmacyLayout";



const ALLRoutes: React.FC = () => {
  return (
    <>
      <Routes>
        <Route element={<PharmacyLayout />}>
          {publicRoutes.map((route, idx) => (
            <Route path={route.path} element={route.element} key={idx} />
          ))}
        </Route>

        <Route element={<AuthLayout />}>
          {authRoutes.map((route, idx) => (
            <Route path={route.path} element={route.element} key={idx} />
          ))}
        </Route>
      </Routes>
    </>
  );
};

export default ALLRoutes;
