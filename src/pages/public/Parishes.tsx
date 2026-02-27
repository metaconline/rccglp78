import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import SectionWrapper from "../../components/wrappers/SectionWrapper";
import { usePageTitle } from "../../hooks";
import ParishData from "../../data/parish.json";
import ParishInfoCard from "../../components/elements/cards/ParishInfoCard";
import Map from "../../components/elements/map/Map";

const allParishes = ParishData.flatMap((zone) =>
  zone.areas.flatMap((area) => area.parishes),
);

const Parishes = () => {
  usePageTitle("Parishes - Breakthrough Cathedral");
  const [searchTerm, setSearchTerm] = useState("");
  const location = useLocation();
  const mapRef = useRef<HTMLDivElement>(null);
  const [activeAddress, setActiveAddress] = useState<string | undefined>(
    undefined,
  );

  useEffect(() => {
    if (location.state?.targetAddress) {
      setActiveAddress(location.state.targetAddress);

      setTimeout(() => {
        mapRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 100);
    }
  }, [location.state]);

  const filteredParishes = allParishes.filter((parish: any) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      parish.church_name?.toLowerCase().includes(searchLower) ||
      parish.pastor_name?.toLowerCase().includes(searchLower) ||
      parish.address?.toLowerCase().includes(searchLower)
    );
  });

  return (
    <main className="bg-gray-950 min-h-screen pt-24 pb-12 w-full">
      <SectionWrapper className="flex-col gap-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 w-full">
          <h1 className="text-3xl font-bold text-white">Our Parishes</h1>
          <div className="w-full md:max-w-md relative">
            <i className="mgc_search_line absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
            <input
              type="text"
              placeholder="Search by Parish Name, Pastor, or Location"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-900 border border-gray-800 rounded-full py-3 h-12 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-main-orange text-sm placeholder:text-gray-500 text-white"
            />
          </div>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredParishes.length > 0 ? (
            filteredParishes.map((parish: any, i) => (
              <ParishInfoCard
                key={i}
                church_name={parish.church_name}
                pastor_name={parish.pastor_name}
                address={parish.address}
                socials={parish.socials}
              />
            ))
          ) : (
            <div className="col-span-1 sm:col-span-2 md:col-span-3 text-center py-12 text-gray-400">
              No parishes found matching "{searchTerm}".
            </div>
          )}
        </div>

        <div ref={mapRef}>
          <Map address={activeAddress} />
        </div>
      </SectionWrapper>
    </main>
  );
};

export default Parishes;
