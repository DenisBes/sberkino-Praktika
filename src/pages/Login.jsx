import { useState } from "react";

import {
  useDispatch
} from "react-redux";

import {
  login
} from "../features/auth/authSlice";

import {
  useNavigate
} from "react-router-dom";

export default function Login() {

  const [username,
    setUsername] =
    useState("");

  const [password,
    setPassword] =
    useState("");

  const [error,
    setError] =
    useState("");

  const dispatch =
    useDispatch();

  const navigate =
    useNavigate();

  const submitHandler = (
    e
  ) => {

    e.preventDefault();

    const user =
      JSON.parse(
        localStorage.getItem(
          "user"
        )
      );

    if (
      user &&
      user.username === username &&
      user.password === password
    ) {

      dispatch(login());

      navigate("/profile");

    } else {

      setError(
        "Неверный логин или пароль"
      );
    }
  };

  return (
    <div className="login-wrapper">

      <div className="login-glow"></div>

      <form
        className="login-card"
        onSubmit={
          submitHandler
        }
      >

        <div className="login-logo">
          S
        </div>

        <h1>
          СберКино
        </h1>

        <p>
          Вход в аккаунт
        </p>

        <input
          placeholder="Логин"
          value={username}
          onChange={(e) =>
            setUsername(
              e.target.value
            )
          }
        />

        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        {error &&
          <div className="login-error">
            {error}
          </div>
        }

        <button>
          Войти
        </button>

        <p
          className="register-link"
        >

          Нет аккаунта?

          <span
            onClick={() =>
              navigate(
                "/register"
              )
            }
          >
            Регистрация
          </span>

        </p>

      </form>

    </div>
  );
}