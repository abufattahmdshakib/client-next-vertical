import React from "react";
import DefiningMoments from "./DefiningMoments/DefiningMoments";
import StructuralRecord from "./StructuralRecord/StructuralRecord";

function page() {
  return (
    <div className="mt-[40px] lg:mt-[54px] xl:mt-[71px] 2xl:mt-[80px] 3xl:mt-[100px]">
      <DefiningMoments />
      <StructuralRecord />
    </div>
  );
}

export default page;
