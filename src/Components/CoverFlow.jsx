function CoverFlow({ images, activeIndex, setActiveIndex }) {
  return (
    <div
      className="relative w-full max-w-2xl mx-auto"
      style={{ perspective: "1200px" }}
    >
      {/* Main Slider */}
      <div
        className="relative h-[350px] sm:h-[400px]
        w-full flex items-center justify-center"
      >
        {images.map((image, index) => {
          const relative =
            (index - activeIndex + images.length) % images.length;

          const offset =
            relative > Math.floor(images.length / 2)
              ? relative - images.length
              : relative;

          const visible = Math.abs(offset) <= 1;

          return (
            <button
              type="button"
              key={index}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${image.title}`}
              className="absolute left-1/2 top-1/2 text-left
                rounded-3xl overflow-hidden"
              style={{
                width: "min(62%, 340px)",
                height: "82%",
                transform: `
                  translate(-50%, -50%)
                  translateX(${offset * 62}%)
                  scale(${offset === 0 ? 1 : 0.86})
                  rotateY(${-offset * 10}deg)
                `,
                opacity: visible ? (offset === 0 ? 1 : 0.65) : 0,
                zIndex: 10 - Math.abs(offset),
                transition: "all 750ms cubic-bezier(0.22, 1, 0.36, 1)",
                pointerEvents: visible ? "auto" : "none",
                boxShadow:
                  offset === 0
                    ? "0 25px 60px rgba(0,0,0,0.35)"
                    : "0 12px 30px rgba(0,0,0,0.2)",
              }}
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover"
              />

              {/* Image Overlay */}
              <div
                className="absolute inset-0
                bg-gradient-to-t from-black/85
                via-black/10 to-transparent"
              />

              {/* Center Image Information */}
              {offset === 0 && (
                <div
                  className="absolute bottom-0 left-0
                  w-full p-5 sm:p-6 text-white"
                >
                  <p
                    className="text-xs text-[#B7E4A0]
                    font-medium tracking-wider mb-2"
                  >
                    {String(index + 1).padStart(2, "0")}
                    {" / "}
                    {String(images.length).padStart(2, "0")}
                  </p>

                  <h2
                    className="text-xl sm:text-2xl
                    font-bold leading-tight"
                  >
                    {image.title}
                  </h2>

                  <p
                    className="text-white/75 text-xs
                    sm:text-sm mt-2"
                  >
                    {image.location}
                  </p>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Navigation Dots */}
      <div
        className="flex justify-center items-center
        gap-2 mt-3"
      >
        {images.map((_, index) => (
          <button
            type="button"
            key={index}
            onClick={() => setActiveIndex(index)}
            aria-label={`Show slide ${index + 1}`}
            className={`h-2 rounded-full
              transition-all duration-500 ${
                activeIndex === index
                  ? "w-8 bg-[#B7E4A0]"
                  : "w-2 bg-white/30 hover:bg-white/60"
              }`}
          />
        ))}
      </div>
    </div>
  );
}

export default CoverFlow;
