import "./Blog.css";
import frutas from "../../assets/images/Categorias/frutas frescas.png";
import huerto from "../../assets/images/Categorias/verduras organicas.png";
import reciclaje from "../../assets/images/Categorias/producto organico.jpg";

const Blog = ({ onBackToHome }) => {
  const posts = [
    {
      id: 1,
      title: "Beneficios de consumir frutas y verduras frescas 🍎",
      image: frutas,
      excerpt:
        "Las frutas y verduras frescas aportan vitaminas, minerales y antioxidantes esenciales. Descubre cómo fortalecer tu sistema inmune naturalmente.",
      date: "15 Octubre 2025",
      content:
        "Consumir frutas y verduras frescas cada día mejora la digestión, la piel y el estado de ánimo. Los alimentos de temporada contienen más nutrientes, además de apoyar la economía local. En HuertoHogar promovemos la compra consciente y directa del campo al hogar 🌱."
    },
    {
      id: 2,
      title: "Crea tu propio huerto urbano 🌿",
      image: huerto,
      excerpt:
        "Aunque vivas en un departamento, puedes cultivar tus propios alimentos. Aprende cómo iniciar tu huerto en casa paso a paso.",
      date: "10 Octubre 2025",
      content:
        "Tener un huerto urbano no solo reduce tu huella ecológica, sino que también te conecta con la naturaleza. Comienza con hierbas simples como albahaca, perejil o menta. Con algo de sol y constancia, pronto disfrutarás tus propios productos frescos en casa 🍃."
    },
    {
      id: 3,
      title: "Pequeños cambios, gran impacto ♻️",
      image: reciclaje,
      excerpt:
        "Reducir, reutilizar y reciclar son los pilares de la sostenibilidad. Aprende cómo aplicar estos principios en tu vida diaria.",
      date: "1 Octubre 2025",
      content:
        "Cada acción cuenta: usar bolsas reutilizables, comprar a granel, compostar los desechos orgánicos o preferir envases retornables. En HuertoHogar creemos que la sostenibilidad comienza con decisiones cotidianas responsables 🌎."
    }
  ];

  return (
    <section className="blog-page container">
      <button className="back-btn" onClick={onBackToHome}>⬅ Volver</button>
      <h2 className="section-title">Blog HuertoHogar</h2>
      <p className="blog-subtitle">
        Consejos, inspiración y educación para una vida más saludable y sostenible 🌱
      </p>

      <div className="blog-grid">
        {posts.map((post) => (
          <div key={post.id} className="blog-card">
            <img src={post.image} alt={post.title} className="blog-img" />
            <div className="blog-info">
              <h3>{post.title}</h3>
              <span className="blog-date">{post.date}</span>
              <p className="blog-excerpt">{post.excerpt}</p>
              <details>
                <summary className="read-more">Leer más</summary>
                <p className="blog-content">{post.content}</p>
              </details>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Blog;
