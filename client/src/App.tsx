import axios from "axios";
import { useEffect, useState } from "react";
import Countries from "./componests/Countries";


export type CountryType = {
    name: {
        common: string;
        official: string;
    };
    ccn3: {
        ccn3: string;
    };
    currencies: {
        currencies: {
            [key: string]: {
                name: string;
                symbol: string;
            };
        };
    };
    capital: {
        capital: string[];
    };
    region: {
        region: string;
    };
    languages: {
        languages: {
            [key: string]: string;
        };
    };
    area: {
        area: number;
    };
    cca3: {
        cca3: string;
    };
    population: {
        population: number;
    };
    continents: {
        continents: string[];
    };
    flags: {
        flags: {
            png: string;
            svg: string;
            alt: string;
        };
    };
};


type apiType = {
    status: boolean,
    message: string,
    countries: CountryType[]
}

const App = () => {
    const [countries, setCountries] = useState<CountryType[]>([])
    useEffect(() => {
        const featchCoutress = async () => {
            const res = await axios.get<apiType>('https://openapi.programming-hero.com/api/all')
            const data = res.data
            setCountries(data.countries)
        }
        featchCoutress()
    }, [])
    console.log(countries)
    return (
        <div className="">
            <Countries countries={countries} />
        </div>
    );
};

export default App;