"use client"

const SaveButton = ({saved = true, onClick, type }) => {
  return (
    <button
      onClick={onClick}
      type={type}
      className={
        saved
          ? "w-full h-4rem mt-6rem whitespace-nowrap px-1rem py-[0.32rem] border-4 border-callToAction rounded-xs font-bold text-h5size text-callToAction opacity-40 border-green-tertiary hover:text-green-tertiary hover:animate-smoothHover hover:cursor-pointer"
          : "w-full h-4rem mt-6rem px-2rem py-0.5rem bg-callToAction rounded-xs font-bold text-h5size bg-green-tertiary hover:cursor-pointer hover:border-2"
      }
    >
      {saved ? "Gemt" : "Gem"}
    </button>
  );
};

export default SaveButton;