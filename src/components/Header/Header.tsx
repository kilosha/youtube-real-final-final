import React from "react";
import styles from "./header.module.css";
import logo from "../../assets/sibdev-logo.svg";

const Header = () => {
    return (
        <header className={styles.header}>
            <img src={logo} className="header_container__item"></img>
            <ul className="header_nav">
                <li className="header_nav__item active">Поиск</li>
                <li className="header_nav__item">Избранное</li>
            </ul>
            <button className="header_container__item">Выйти</button>
        </header>
    );
};

export default Header;
