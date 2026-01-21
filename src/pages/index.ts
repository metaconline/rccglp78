import type { ComponentType } from "react";
import { LandingPage, Page404 } from "./public";
import AboutUs from "./public/AboutUs";

interface IPage {
  path: string;
  comp: ComponentType;
}

const Pages: IPage[] = [
  {
    path: "/",
    comp: LandingPage,
  },
  {
    path: "/about-us",
    comp: AboutUs,
  },
  {
    path: "*",
    comp: Page404,
  },
];

export default Pages;
