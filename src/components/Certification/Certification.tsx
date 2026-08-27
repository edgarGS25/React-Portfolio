import type { Certification } from "../../data/db";

type CertificationProps = {
 certification: Certification;
};

export default function Certification({ certification }: CertificationProps) {
 return (
   <a
     href={certification.link}
     target="_blank"
     rel="noreferrer"
     className="flex w-full max-w-[320px] items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 text-zinc-900 no-underline shadow-sm transition duration-300 hover:scale-[1.05] hover:shadow-md"
   >
     <img
       src={`icons/${certification.site}.svg`}
       alt="Certification image or icon"
       className="h-[100px] w-[100px] object-cover"
     />
     <h2 className="text-2xl font-medium text-zinc-900">{certification.name}</h2>
   </a>
 );
}
