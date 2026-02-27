import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import PageWrapper from "./PageWrapper";
import Header from "../layout/global/headers/public/Header";
import { Footer } from "../layout/pages/landing";
import PageHeader from "../layout/global/headers/public/PageHeader";
import ScrollToTop from "../elements/buttons/ScrollToTop";

interface IPubWrap {
  children: React.ReactNode;
  pageName?: string;
}

const PublicWrapper = ({ children, pageName = "" }: IPubWrap) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    // This helps restore keyboard scrolling focus after a route transition
    document.body.setAttribute("tabindex", "-1");
    document.body.focus();
    document.body.removeAttribute("tabindex");
  }, [pathname]);

  return (
    <PageWrapper>
      <Header />
      {pageName && <PageHeader pageName={pageName} />}
      {children}
      <Footer />
      <ScrollToTop />
    </PageWrapper>
  );
};

export default PublicWrapper;
