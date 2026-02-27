import SectionWrapper from "../../../wrappers/SectionWrapper";
import {
  DiggingDeepImage,
  HourOfMercy,
  FaithClinicImage,
} from "../../../../assets/images";

const WeeklyServices = () => {
  // We duplicate the services to allow for a seamless infinite scroll loop
  const services = [
    // { title: "Sunday Service", img: EventPlaceholderImage },
    { title: "Digging Deep", img: DiggingDeepImage },
    { title: "Hour of Mercy", img: HourOfMercy },
    { title: "Faith Clinic", img: FaithClinicImage },
    // { title: "Workers Meeting", img: EventPlaceholderImage },
  ];

  const duplicatedServices = [...services, ...services, ...services]; // Triple to ensure enough width for large screens

  return (
    <div className="w-full bg-[#151c24] py-16 overflow-hidden">
      <SectionWrapper className="flex-col gap-10 pb-0">
        <h2 className="text-white text-center text-3xl font-extrabold uppercase tracking-wider">
          Weekly Services
        </h2>
      </SectionWrapper>

      {/* Infinite Scroll Carousel */}
      <div className="relative mt-10 w-full flex overflow-hidden group">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] gap-6 px-3">
          {duplicatedServices.map((service, i) => (
            <div
              key={i}
              className="min-w-[300px] h-[350px] md:min-w-[400px] md:h-[450px] shrink-0 rounded-3xl overflow-hidden shadow-2xl relative border border-gray-800/80 transition-transform duration-300 hover:scale-[1.02]"
            >
              <img
                src={service.img}
                alt={service.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6">
                <h4 className="text-white text-xl font-bold tracking-wide">
                  {service.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeeklyServices;
