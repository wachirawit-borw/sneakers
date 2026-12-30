import Carousel from "./Carousel";

const looks = [
  { id: 3, height: 1620, name: "Street Runner", category: "Everyday", alt: "Chunky grey and red sneakers with relaxed streetwear" },
  { id: 10, height: 1350, name: "The Penny Loafer", category: "Classic", alt: "Brown leather penny loafers against a dark background" },
  { id: 6, height: 1620, name: "City Motion", category: "Sport", alt: "Grey sneakers with bright red laces in motion" },
  { id: 1, height: 978, name: "Explorer", category: "Outdoor", alt: "Olive trail shoes on a reflective wet surface" },
  { id: 5, height: 1620, name: "Skate Sessions", category: "Street", alt: "Black sneakers on a skateboard beside a yellow ramp" },
  { id: 11, height: 1619, name: "Urban Layers", category: "Everyday", alt: "Dark technical sneakers worn with black trousers" },
  { id: 8, height: 1620, name: "The Oxford", category: "Classic", alt: "Brown formal lace-up shoes" },
  { id: 4, height: 720, name: "Knit Runner", category: "Sport", alt: "Grey knit sneakers with vivid orange soles" },
  { id: 2, height: 608, name: "After Hours", category: "Everyday", alt: "Black sneakers with colourful patterned soles" },
  { id: 7, height: 720, name: "Red Dash", category: "Sport", alt: "Red running shoes outdoors" },
  { id: 9, height: 1080, name: "Off Duty", category: "Everyday", alt: "Black athletic sneakers arranged on a wooden stand" },
  { id: 12, height: 1620, name: "Black & White", category: "Street", alt: "Black sneakers with white soles on textured gravel" },
] as const;

export default function Product() {
  return (
    <section id="collection" className="collection">
      <div className="section-shell">
      <div className="section-heading">
        <div>
          <p className="eyebrow"><span /> The collection</p>
          <h2>Explore the <em>collection.</em></h2>
        </div>
        <p>12 looks, from classic leather shoes to modern streetwear and athletic silhouettes.</p>
      </div>
      <Carousel>
        {looks.map(({ id, height, name, category, alt }) => (
          <figure className="look-card" key={id}>
            <div className="look-image">
              <img src={`/picture/shoes-image${id}.webp`} alt={alt} width={1080} height={height} loading="lazy" decoding="async" />
            </div>
            <figcaption><h3>{name}</h3><p>{category}</p></figcaption>
          </figure>
        ))}
      </Carousel>
      </div>
    </section>
  );
}
