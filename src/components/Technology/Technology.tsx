type TechnologyProps = {
  technology: string;
  className?: string;
};

export default function Technology({ technology, className = "" }: TechnologyProps) {
  return (
    <img
      src={`icons/${technology}.svg`}
      alt={`${technology} icon.`}
      className={`h-10 w-10 object-contain transition-transform duration-300 hover:scale-110 ${className}`}
    />
  );
}
