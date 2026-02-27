import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import SectionWrapper from "../../../wrappers/SectionWrapper";

const testimonies = [
  {
    id: 1,
    name: "Kristin Watson",
    role: "Software Engineer",
    text: "When I first stepped into this church, I was at a breaking point. Life had hit me hard—I had lost my job unexpectedly, my health was failing, and I felt completely alone. But the moment I walked through those doors, I felt a sense of peace I hadn't experienced in years. The love and support from this community gave me the strength to keep going. Today, I'm fully restored, employed again, and healthier than ever. God truly turned my life around.",
    image: "https://i.pravatar.cc/150?u=1",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Entrepreneur",
    text: "For years, I struggled with finding purpose. I was chasing success but feeling empty inside. Joining this ministry opened my eyes to the true meaning of living a purpose-driven life. Through the teachings and the incredible fellowship, I've not only found spiritual grounding but also seen my business flourish in ways I never imagined. I'm forever grateful for the spiritual family here.",
    image: "https://i.pravatar.cc/150?u=2",
  },
  {
    id: 3,
    name: "Sarah Johnson",
    role: "Teacher",
    text: "My marriage was on the brink of divorce. We had tried counseling and everything else, but nothing seemed to work. A friend invited us to the couples' seminar here, and it was the breakthrough we needed. The biblical principles we learned and the prayers of the pastoral team brought healing to our home. Today, my husband and I are more in love than when we first met.",
    image: "https://i.pravatar.cc/150?u=3",
  },
  {
    id: 4,
    name: "David Adeleke",
    role: "Student",
    text: "As a college student, I faced intense anxiety and depression. The pressure of balancing academics and life was overwhelming. The youth group here became my safe haven. They didn't just pray for me; they walked with me through my darkest moments. I learned how to cast my cares on God. Now, I have graduated with honors and possess a peace that surpasses all understanding.",
    image: "https://i.pravatar.cc/150?u=4",
  },
  {
    id: 5,
    name: "Grace Olayinka",
    role: "Healthcare Worker",
    text: "Working in healthcare during the toughest times completely drained me physically and emotionally. I came to a Sunday service desperately needing a word from God. The message that day felt like it was tailored just for me. My strength was renewed, and I found the courage to continue serving others with joy. This church is a hospital for souls.",
    image: "https://i.pravatar.cc/150?u=5",
  },
];

const Testimonies = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    loop: true,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setActiveIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(
    () => emblaApi && emblaApi.scrollPrev(),
    [emblaApi],
  );
  const scrollNext = useCallback(
    () => emblaApi && emblaApi.scrollNext(),
    [emblaApi],
  );

  const activeTestimony = testimonies[activeIndex] || testimonies[0];

  return (
    <div className="w-full bg-white py-20 overflow-hidden">
      <SectionWrapper className="flex flex-col lg:flex-row items-center lg:items-start gap-12 lg:gap-16">
        {/* Left Side: Fixed Content & Dynamic Image */}
        <div className="w-full lg:w-1/3 flex flex-col items-center lg:items-start text-center lg:text-left shrink-0">
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-3xl overflow-hidden mb-8 shadow-xl transition-all duration-500 ease-in-out">
            <img
              src={activeTestimony.image}
              alt="Testifier"
              className="w-full h-full object-cover grayscale transition-opacity duration-300"
              key={activeTestimony.id} // Forces re-render for clean transition
            />
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0B1525] tracking-tight mb-4">
            Testimonies
          </h2>
          <p className="text-gray-600 mb-10 text-lg leading-relaxed max-w-sm">
            Welcome to our testimony wall—where lives are transformed, miracles
            are experienced.
          </p>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              className={`p-3 rounded-full border border-gray-300 transition-colors ${
                !canScrollPrev
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-gray-100 text-[#2B303A]"
              }`}
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={scrollNext}
              disabled={!canScrollNext}
              className={`p-3 rounded-full bg-[#2B303A] text-white transition-colors ${
                !canScrollNext
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[#1A1D24]"
              }`}
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Right Side: Embla Carousel */}
        <div className="w-full lg:w-2/3">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-4 md:-ml-6">
              {testimonies.map((testimony) => (
                <div
                  key={testimony.id}
                  className="flex-[0_0_100%] sm:flex-[0_0_80%] md:flex-[0_0_60%] lg:flex-[0_0_55%] min-w-0 pl-4 md:pl-6"
                >
                  <div className="bg-[#F8F9FA] rounded-[32px] p-8 md:p-10 h-full flex flex-col shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <h4 className="font-bold text-gray-900 text-lg">
                          {testimony.name}
                        </h4>
                        <p className="text-sm text-gray-500">
                          {testimony.role}
                        </p>
                      </div>
                      <img
                        src={testimony.image}
                        alt={testimony.name}
                        className="w-14 h-14 rounded-full object-cover shadow-md"
                      />
                    </div>

                    <div className="mb-4">
                      <Quote
                        size={32}
                        className="text-[#FFC107] fill-[#FFC107]"
                      />
                    </div>

                    <p className="text-gray-600 text-lg leading-relaxed flex-grow">
                      {testimony.text.length > 150
                        ? `${testimony.text.substring(0, 150)}...`
                        : testimony.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default Testimonies;
