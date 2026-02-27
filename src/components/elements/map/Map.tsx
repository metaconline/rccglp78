interface MapProps {
  address?: string;
}

const Map = ({ address }: MapProps) => {
  const encodedAddress = encodeURIComponent(
    address || "Breakthrough Cathedral, Kollington, Alagbado, Lagos",
  );
  const mapSrc = `https://maps.google.com/maps?q=${encodedAddress}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="w-full h-96 mt-10 rounded-3xl overflow-hidden shadow-lg border border-gray-800/40 bg-white relative flex items-center justify-center">
      <iframe
        title="Map"
        width="100%"
        height="100%"
        frameBorder="0"
        scrolling="no"
        marginHeight={0}
        marginWidth={0}
        src={mapSrc}
        className="absolute inset-0"
      ></iframe>
    </div>
  );
};

export default Map;
