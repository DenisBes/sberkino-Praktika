import "./HeroBanner.scss";

export default function HeroBanner() {
  return (
    <section className="hero">

      <div className="hero-left">

        <span>
          Эксклюзив
        </span>

        <h1>
          Погрузитесь
          <br />
          в мир кино
        </h1>

        <p>
          Тысячи фильмов,
          сериалов и премьер
        </p>

        <button>
          Смотреть
        </button>

      </div>

      <div className="hero-right">

        🎬

      </div>

    </section>
  );
}