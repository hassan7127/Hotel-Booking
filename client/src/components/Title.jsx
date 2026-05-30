const Title = ({ title, subTitle, align, font }) => {
  return (
    <div
      className={`flex flex-col justify-center ${
        align === "left" ? "items-start text-left" : "items-center text-center"
      }`}
    >
      <h1
        className={`text-3xl sm:text-4xl md:text-5xl lg:text-[52px] leading-tight ${
          font || "font-playfair font-semibold"
        }`}
      >
        {title}
      </h1>

      <p
        className={`mt-3 text-sm sm:text-base md:text-lg text-gray-500/90 
          max-w-full sm:max-w-[300px] md:max-w-[500px]`}
      >
        {subTitle}
      </p>
    </div>
  );
};

export default Title;
