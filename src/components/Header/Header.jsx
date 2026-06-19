import "./Header.scss";

import {
  useDispatch,
  useSelector
} from "react-redux";

import {
  IoSettingsOutline
} from "react-icons/io5";

import {
  useNavigate
} from "react-router-dom";

import {
  setQuery
} from "../../features/search/searchSlice";

export default function Header() {

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const query = useSelector(
    state => state.search.query
  );

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  const userLetter =
    user?.username
      ? user.username[0].toUpperCase()
      : "A";

  return (
    <div className="header">

      <div className="search">

        <input
          value={query}
          placeholder="Поиск фильма..."
          onChange={(e) =>
            dispatch(
              setQuery(
                e.target.value
              )
            )
          }
        />

      </div>

      <div className="user">

        <button
          className="settings-btn"
          onClick={() =>
            navigate("/settings")
          }
        >
          <IoSettingsOutline />
        </button>

        <div
          className="avatar"
          onClick={() =>
            navigate("/profile")
          }
          style={{
            cursor: "pointer"
          }}
        >
          {userLetter}
        </div>

      </div>

    </div>
  );
}