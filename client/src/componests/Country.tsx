import type { CountryType } from "../App";

type PropsType = {
    country: CountryType;
}


const Country = ({ country }: PropsType) => {
    return (
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-4">

            <img
                src={country.flags.flags.png}
                alt={country.flags.flags.alt}
                className="w-full h-40 object-cover rounded-md"
            />

            <h2 className="text-lg font-bold mt-3">
                {country.name.common}
            </h2>

            <p className="text-sm text-gray-600">
                {country.name.official}
            </p>

            <div className="mt-2 text-sm">
                <p><span className="font-semibold">Code:</span> {country.cca3.cca3}</p>
                <p><span className="font-semibold">Region:</span> {country.region?.region}</p>
                <p><span className="font-semibold">Capital:</span> {country.capital?.capital?.[0]}</p>
            </div>
            <div className=" mt-2 flex gap-4">
                <button className=" border py-1 px-2 rounded-full cursor-pointer hover:bg-blue-700 hover:text-white active:scale-95">Visited</button>
                <button className=" border py-1 px-2 rounded-full cursor-pointer hover:bg-blue-700 hover:text-white active:scale-95">Add Visited Flag</button>
            </div>

        </div>
    );
};

export default Country;