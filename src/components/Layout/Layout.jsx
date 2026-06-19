import Sidebar from "../Sidebar/Sidebar";
import Header from "../Header/Header";

import "./Layout.scss";

export default function Layout({
  children
}) {
  return (
    <div className="layout">

      <Sidebar />

      <main className="content">

        <Header />

        {children}

      </main>

    </div>
  );
}