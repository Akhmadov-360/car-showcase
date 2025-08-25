import { CarProps, FilterProps } from "../types";

function generateFakeCars(baseCar: CarProps, count = 10): CarProps[] {
  const carBrands: Record<string, string[]> = {
    Toyota: ["Camry", "Corolla", "Prius", "RAV4"],
    Honda: ["Civic", "Accord", "CR-V", "Pilot"],
    Mazda: ["CX-5", "Mazda3", "MX-5", "CX-9"],
    Audi: ["A3", "A7", "Q7", "Q4"],
    BMW: ["X5", "X3", "M3", "M5"],
    Mercedes: ["C-Class", "E-Class", "GLA", "GLC"],
  };

  const trims = ["Standard", "Sport", "Premium", "Limited", "Performance"];
  const fuelTypes = ["gas", "electric"];
  const drives = ["fwd", "rwd", "awd"];
  const transmissions = ["a", "m"];

  const brandKeys = Object.keys(carBrands);

  const fakeCars: CarProps[] = [];

  for (let i = 0; i < count; i++) {
    const make = Math.random() > 0.3 ? baseCar.make : brandKeys[Math.floor(Math.random() * brandKeys.length)];
    const models = carBrands[make] || [baseCar.model];
    const modelBase = models[Math.floor(Math.random() * models.length)];
    const model = `${modelBase} ${trims[Math.floor(Math.random() * trims.length)]}`;

    fakeCars.push({
      ...baseCar,
      make,
      model,
      year: baseCar.year - Math.floor(Math.random() * 15), // до 15 лет разницы
      transmission: transmissions[Math.floor(Math.random() * transmissions.length)],
      drive: drives[Math.floor(Math.random() * drives.length)],
      fuel_type: fuelTypes[Math.floor(Math.random() * fuelTypes.length)],
      displacement: +(Math.random() * (5 - 1.5) + 1.5).toFixed(1), // от 1.5L до 5.0L
      cylinders: Math.floor(Math.random() * 6) + 2, // от 2 до 8
      class: "car", // фиксированное поле (если нужно, можно рандомизировать)
    });
  }

  return fakeCars;
}

export async function fetchCars(filters: FilterProps) {
  const { manufacturer, year, model, fuel } = filters;

  const headers = {
    "X-Api-Key": "OPKBfuWQsSiXF412dwEjww==hgxje4ELp9YTMcsu",
  };

  const response = await fetch(
    `https://api.api-ninjas.com/v1/cars?make=${manufacturer}&year=${year}&model=${model}&fuel_type=${fuel}`,
    {
      headers,
    }
  );

  const result = await response.json();

  if (result.length > 0) {
    const baseCar = result[0];
    const fakeCars = generateFakeCars(baseCar, 11);
    return [baseCar, ...fakeCars];
  }

  return [];
}

export function calculateCarRent(year: number, fuel_type: string, cylinders: number): number {
  const basePricePerDay = 50; // базовая цена за день
  const currentYear = new Date().getFullYear();

  // Доплата/скидка за возраст
  const age = currentYear - year;
  const ageDiscount = age * 0.5; // каждые 1 год → -$0.5

  // Доплата за топливо
  let fuelSurcharge = 0;
  if (fuel_type.toLowerCase() === "electricity") fuelSurcharge = -10; // электромобили дешевле
  else if (fuel_type.toLowerCase() === "gasoline") fuelSurcharge = 5;
  else if (fuel_type.toLowerCase() === "diesel") fuelSurcharge = 8;

  // Доплата за мощность двигателя (по цилиндрам)
  const engineSurcharge = cylinders > 4 ? (cylinders - 4) * 3 : 0;

  // Итог
  const pricePerDay = basePricePerDay - ageDiscount + fuelSurcharge + engineSurcharge;
  return Math.max(pricePerDay, 20); // не меньше $20
}

export const generateCarImageUrl = (car: CarProps, angle?: string) => {
  const url = new URL("https://cdn.imagin.studio/getimage");
  const { make, model, year } = car;

  url.searchParams.append("customer", "img");
  url.searchParams.append("make", make);
  url.searchParams.append("modelFamily", model.split(" ")[0]);
  url.searchParams.append("zoomType", "fullscreen");
  url.searchParams.append("modelYear", `${year}`);
  url.searchParams.append("angle", `${angle}`);

  return `${url}`;
};

export const updateSearchParams = (type: string, value: string) => {
  const searchParams = new URLSearchParams(window.location.search);

  searchParams.set(type, value);

  const newPathname = `${window.location.pathname}?${searchParams.toString()}`;

  return newPathname;
};
