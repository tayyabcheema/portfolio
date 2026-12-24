import Image from "next/image";

const DevImg = ({ containerStyles, imgSrc, alt = "", imgStyles = "object-contain" }) => {
  return (
    <div className={`${containerStyles}`}>
      <Image src={imgSrc} fill priority alt={alt} className={imgStyles} />
    </div>
  );
};

export default DevImg;
