import React from 'react';

type CountriesType = {
    countries: {
        name: string;
        ccn3: string;
    }[];
};

const User = ({ countries }: CountriesType) => {
    return (
        <div>
            {countries.map((country, index) => (
                <div key={index}>
                    <p>{country.name}</p>
                    <p>{country.ccn3}</p>
                </div>
            ))}
        </div>
    );
};

export default User;