import type { CountryType } from "../App";
import Country from "./Country";

type PropsType = {
    countries: CountryType[]
}


const Countries = ({ countries }: PropsType) => {
    console.log(countries)
    return (
        <div>
            <div className="w-11/12 p-4">
                <h1>In the countries: {countries.length}</h1>
                <p>Total Country Visited:0</p>
                <p>Total Flags Visited:0</p>
            </div>
            <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-5">
                {
                    countries.map((country) => (
                        <div >
                            <Country country={country} />
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default Countries;