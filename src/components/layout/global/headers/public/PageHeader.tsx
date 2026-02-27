import { CrowdWorshippingImage } from "../../../../../assets/images";
import {
  BlueGradientEllipse,
  OrangeGradientEllipse,
  OrangeGradientEllipse2,
} from "../../../../../assets/vectors";

interface IPageHeader {
  pageName: string;
  bgImage?: string;
}

const PageHeader = ({ pageName, bgImage }: IPageHeader) => {
  return (
    <section className="relative w-full h-96 md:h-72 bg-black">
      {/* Background image */}
      <img
        src={bgImage || CrowdWorshippingImage}
        alt={pageName}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Lights */}
      <>
        <img
          src={BlueGradientEllipse}
          className="absolute top-0 left-0 opacity-70"
        />
        <img
          src={OrangeGradientEllipse2}
          className="absolute top-3/5 -translate-y-2/5 right-0 opacity-70"
        />
        <img
          src={OrangeGradientEllipse}
          className="absolute bottom-0 left-2/3 -translate-x-2/2 opacity-70"
        />
      </>

      {/* Overlay */}
      <div className="absolute size-full flex items-center justify-center p-16 bg-linear-to-br from-black/50 to-black/20 backdrop-blur-sm">
        <h2 className="text-3xl font-bold text-white text-center">
          {pageName}
        </h2>
      </div>
    </section>
  );
};

export default PageHeader;
