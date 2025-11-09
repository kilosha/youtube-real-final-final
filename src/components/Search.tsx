import React from "react";

const Search = () => {
    return (
        <div className="search">
            <input
                className="search__input"
                placeholder="Что ищем сегодня?"
            ></input>
            <button className="search__button">Найти</button>
        </div>
    );
};

export default Search;
