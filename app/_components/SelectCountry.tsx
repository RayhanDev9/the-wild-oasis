import { getCountries } from "@/app/_lib/data-service";

interface Country {
  name: string;
  flag: string;
}

interface SelectCountryProps {
  defaultCountry?: string;
  name: string;
  id: string;
  className?: string;
}

async function SelectCountry({
  defaultCountry = "",
  name,
  id,
  className,
}: SelectCountryProps) {
  const data = await getCountries();
  const countries: Country[] = Array.isArray(data) ? data : [];

  const flag =
    countries.find((country) => country.name === defaultCountry)?.flag ?? "";

  return (
    <select
      name={name}
      id={id}
      key={defaultCountry}
      defaultValue={`${defaultCountry}%${flag}`}
      className={className}
    >
      <option value="">Select country...</option>
      {countries.map((c) => (
        <option key={c.name} value={`${c.name}%${c.flag}`}>
          {c.name}
        </option>
      ))}
    </select>
  );
}

export default SelectCountry;
