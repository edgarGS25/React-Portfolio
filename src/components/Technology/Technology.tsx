

type TechnologyProps = {
    technology: string
}

export default function Technology({technology} : TechnologyProps) {
  return (
    <img src={`icons/${technology}.svg`} alt={`${technology} icon.`} className={sytles.image}/>
  )
}
