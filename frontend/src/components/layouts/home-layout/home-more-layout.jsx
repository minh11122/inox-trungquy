import { HeaderHome } from "./header-home";
import { FooterHome } from "./footer-home";
import { Outlet } from "react-router-dom";
import { SectionHome } from "./section-home";

export const HomeMore = () => {
  return (
    <>
      <HeaderHome />
      <SectionHome />
      <Outlet />
      <FooterHome />
    </>
  );
};
