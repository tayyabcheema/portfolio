"use client";
import CountUp from "react-countup";

const Badge = ({
  containerStyles = "",
  icon,
  endCountNum,
  endCountText = "",
  badgeText,
}) => {
  return (
    <div className={`badge ${containerStyles}`}>
      <div className="text-2xl text-primary" aria-hidden="true">
        {icon}
      </div>
      <div className="flex items-center gap-x-2">
        <div className="text-3xl font-bold leading-none text-secondary">
          <CountUp end={endCountNum} delay={1} duration={3} />
          {endCountText}
        </div>
        <div className="max-w-[72px] text-[13px] font-medium leading-tight text-secondary/75">
          {badgeText}
        </div>
      </div>
    </div>
  );
};

export default Badge;
