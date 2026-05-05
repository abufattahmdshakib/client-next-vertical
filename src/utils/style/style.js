export const getWidth = (size) => {
  const width = `lg:w-[${(size * 0.5333).toFixed()}px]  xl:w-[${(size * 0.7114).toFixed()}px]  2xl:w-[${(size * 0.8).toFixed()}px]  3xl:w-[${size.toFixed()}px]`;
  return width;
};

export const getHeight = (size) => {
  const height = `lg:h-[${(size * 0.5333).toFixed()}px]  xl:h-[${(size * 0.7114).toFixed()}px]  2xl:h-[${(size * 0.8).toFixed()}px]  3xl:h-[${size.toFixed()}px]`;
  return height;
};
