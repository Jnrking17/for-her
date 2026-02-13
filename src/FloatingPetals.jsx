export default function FloatingPetals() {
  const petals = Array.from({ length: 20 });

  return (
    <div className="petalContainer">
      {petals.map((_, i) => (
        <div
          key={i}
          className="petalFloat"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${8 + Math.random() * 5}s`
          }}
        />
      ))}
    </div>
  );
}
