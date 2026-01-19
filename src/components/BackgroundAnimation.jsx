import { Star, Circle, Hexagon } from "lucide-react";

const BackgroundAnimation = () => {
  const shapes = Array.from({ length: 15 }, (_, i) => {
    const icons = [Star, Circle, Hexagon];
    const Icon = icons[Math.floor(Math.random() * icons.length)];
    const color = Math.random() > 0.6 ? "var(--gold)" : "var(--emerald)";
    const size = Math.random() * 36 + 12; // 12px - 48px
    const left = Math.random() * 100; // %
    const delay = Math.random() * 20; // seconds
    const duration = Math.random() * 30 + 20; // 20s - 50s

    return (
      <Icon
        key={i}
        size={size}
        className="floating-shape"
        style={{
          left: `${left}%`,
          bottom: `-50px`,
          color: color,
          animationDelay: `${delay}s`,
          animationDuration: `${duration}s`,
        }}
      />
    );
  });

  return <div className="fixed top-0 left-0 w-full h-full z-0 overflow-hidden">{shapes}</div>;
};

export default BackgroundAnimation;
