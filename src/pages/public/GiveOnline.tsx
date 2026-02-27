import SectionWrapper from "../../components/wrappers/SectionWrapper";
import { usePageTitle } from "../../hooks";
import BankDetailsCard from "../../components/elements/cards/BankDetailsCard";

const GiveOnline = () => {
  usePageTitle("Give Online - Breakthrough Cathedral");

  const accounts = [
    {
      bankName: "Fidelity",
      accountNumber: "6060075449",
      accountName: "RCCG BREAKTHROUGH PARISH",
      description: "TITHE, OFFERING AND SEED",
    },
    {
      bankName: "GUARANTY TRUST BANK (GTBANK)",
      accountNumber: "0543903364",
      accountName: "RCCG LP78 PROGRAM ACCOUNT",
      description: "GIVE YOUR OFFERING ONLINE",
    },
    {
      bankName: "Fidelity",
      accountNumber: "4011466690",
      accountName: "RCCG BREAKTHROUGH PARISH PROGRAMME",
      description: "BREAKTHROUGH OFFERING",
    },
  ];

  return (
    <main className="bg-gray-50 min-h-screen pt-24 pb-12 w-full">
      <SectionWrapper className="flex-col gap-10">
        <div className="flex flex-col items-center gap-4 w-full text-center max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900">
            Give Your Offering Online
          </h1>
          <p className="text-gray-600 md:text-lg mt-2 font-medium">
            "Give, and it shall be given unto you; good measure, pressed down,
            and shaken together, and running over..." (Luke 6:38)
          </p>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-4">
          {accounts.map((acc, i) => (
            <BankDetailsCard
              key={i}
              bankName={acc.bankName}
              accountNumber={acc.accountNumber}
              accountName={acc.accountName}
              description={acc.description}
            />
          ))}
        </div>

        {/* God Bless You Banner */}
        <div className="w-full max-w-4xl mx-auto mt-8 bg-primary text-white rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-lg relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
          <div className="relative z-10 flex flex-col items-center gap-3">
            <i className="mgc_heart_fill text-4xl text-white/90" />
            <h3 className="text-2xl md:text-3xl font-bold">God Bless You!</h3>
            <p className="text-sm md:text-base font-medium max-w-md text-white/90 uppercase tracking-widest mt-2">
              Let us continue to worship God through offering
            </p>
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
};

export default GiveOnline;
