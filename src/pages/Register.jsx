import { useState } from "react";

import { useNavigate } from "react-router-dom";

export default function Register() {

  const navigate = useNavigate();

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [confirmPassword,
    setConfirmPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const registerHandler = (e) => {

    e.preventDefault();

    if (
      !username ||
      !password ||
      !confirmPassword
    ) {
      setError(
        "Заполните все поля"
      );
      return;
    }

    if (
      password !==
      confirmPassword
    ) {
      setError(
        "Пароли не совпадают"
      );
      return;
    }

    localStorage.setItem(
      "user",
      JSON.stringify({
        username,
        password
      })
    );

    navigate("/login");
  };

  return (
    <div className="login-wrapper">

      <div className="login-glow"></div>

      <form
        className="login-card"
        onSubmit={
          registerHandler
        }
      >

        <div className="login-logo">
          S
        </div>

        <h1>
          Регистрация
        </h1>

        <p>
          Создайте аккаунт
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

        <input
          type="password"
          placeholder="Повторите пароль"
          value={confirmPassword}
          onChange={(e) =>
            setConfirmPassword(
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
          Зарегистрироваться
        </button>

      </form>

    </div>
  );
}