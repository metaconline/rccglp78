import type { ComponentType } from "react";
import { LandingPage, AboutUs, Parishes, Page404, GiveOnline } from "./public";

interface IPage {
  path: string;
  comp: ComponentType;
  isPublic?: boolean;
  pageName?: string;
}

const Pages: IPage[] = [
  {
    path: "/",
    comp: LandingPage,
    isPublic: true,
  },
  {
    path: "/about-us",
    comp: AboutUs,
    isPublic: true,
    pageName: "About Us",
  },
  {
    path: "/parishes",
    comp: Parishes,
    isPublic: true,
    pageName: "Find a Parish Near You",
  },
  {
    path: "/give-online",
    comp: GiveOnline,
    isPublic: true,
    pageName: "Give Online",
  },
  {
    path: "*",
    comp: Page404,
  },
];

export default Pages;
