import parishes from "../../../../data/parish.json";

const LocationMap = () => {
  // Get the first parish from the JSON data
  const firstZone = parishes[0];
  const firstArea = firstZone?.areas[0];
  const firstParish = firstArea?.parishes[0];

  const address = firstParish?.address || "Lagos, Nigeria";
  const churchName = firstParish?.church_name || "RCCG Parish";

  // Combine church name and address for better map resolution
  const query = `${churchName}, ${address}`;
  const encodedQuery = encodeURIComponent(query);

  return (
    <div className="w-full bg-gray-50 flex flex-col items-center pt-16">
      <div className="px-6 text-center mb-10">
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#0B1525] tracking-tight">
          This is where you can find us
        </h2>
      </div>
      <div className="w-full h-[400px] md:h-[500px]">
        <iframe
          title="Parish Location Map"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://maps.google.com/maps?q=${encodedQuery}&t=k&z=15&ie=UTF8&output=embed`}
        ></iframe>
      </div>
    </div>
  );
};

export default LocationMap;
