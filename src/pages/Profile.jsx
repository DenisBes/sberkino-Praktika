import Layout from "../components/Layout/Layout";

import { useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";

import { useNavigate } from "react-router-dom";

export default function Profile() {

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  const logoutHandler = () => {

    dispatch(logout());

    navigate("/login");
  };

  return (
    <Layout>

      <div className="profile-card">

        <div className="avatar-big">
          {
            user?.username
              ? user.username[0].toUpperCase()
              : "A"
          }
        </div>

        <h1>
          {
            user?.username ||
            "Admin"
          }
        </h1>

        <p>
          Подписка Premium
        </p>

        <button
          onClick={logoutHandler}
        >
          Выйти
        </button>

      </div>

    </Layout>
  );
}