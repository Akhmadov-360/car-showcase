import { Hero } from "../components/Hero";
import { CarCard } from "../components/ui/car-card";
import { CustomFilter } from "../components/ui/custom-filter";
import { SearchBar } from "../components/ui/search-bar";
import { fuels, yearsOfProduction } from "../constants";
import { HomeProps } from "../types";
import { fetchCars } from "../utils";

export default async function Home({ searchParams }: HomeProps) {
  const searchParamsValue = await searchParams;

  const allCars = await fetchCars({
    manufacturer: searchParamsValue.manufacturer || "",
    year: searchParamsValue.year || 2022,
    fuel: searchParamsValue.fuel || "",
    limit: searchParamsValue.limit || 10,
    model: searchParamsValue.model || "",
  });
  const isDataEmpty = !Array.isArray(allCars) || allCars.length < 1 || !allCars;

  return (
    <main className="overflow-hidden">
      <Hero />

      <div className="mt-12 padding-x padding-y max-width" id="discover">
        <div className="home__text-container">
          <h1 className="text-4xl font-extrabold">Car Catalogue</h1>
          <p>EXplore the cars you might like</p>
        </div>

        <div className="home__filters">
          <SearchBar />

          <div className="home__filter-container">
            <CustomFilter title="fuel" options={fuels} />
            <CustomFilter title="year" options={yearsOfProduction} />
          </div>
        </div>

        {!isDataEmpty ? (
          <section>
            <div className="home__cars-wrapper">
              {allCars?.map((car) => (
                <CarCard car={car} />
              ))}
            </div>
          </section>
        ) : (
          <div className="home__error-container">
            <h2 className="text-black text-xl font-bold">Oops, no results</h2>
          </div>
        )}
      </div>
    </main>
  );
}
