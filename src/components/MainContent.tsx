import React from "react";
import Search from "./Search";

const MainContent = () => {
    return (
        <div
            className="mainContent"
            style={{
                flex: 1
            }}
        >
            <h1>Поиск видео</h1>
            <Search />
        </div>
    );
};

export default MainContent;
