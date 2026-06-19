import {
  MdHome,
  MdMovie,
  MdPerson
} from "react-icons/md";
import logo from "../../assets/images/sber-logo.png";

import { NavLink } from "react-router-dom";

import "./Sidebar.scss";

export default function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar__logo">
        <img
          src={logo}
          alt="СберКино"
          className="logo-image"
        />

        <h2>СберКино</h2>
      </div>

      <nav>

        <NavLink to="/">
          <MdHome />
          Главная
        </NavLink>

        <NavLink to="/movies">
          <MdMovie />
          Фильмы
        </NavLink>

        <NavLink to="/profile">
          <MdPerson />
          Профиль
        </NavLink>

      </nav>

    </aside>
  );
}