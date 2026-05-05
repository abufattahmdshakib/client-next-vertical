import React from "react";
import ArchitecturalPortfolio from "./ArchitecturalPortfolio/ArchitecturalPortfolio";
import InteriorPortfolio from "./InteriorPortfolio/InteriorPortfolio";

function Page() {
  return (
    <div className="mt-[40px] lg:mt-[54px] xl:mt-[71px] 2xl:mt-[80px] 3xl:mt-[100px]">
      <ArchitecturalPortfolio />
      <InteriorPortfolio />
    </div>
  );
}

export default Page;
