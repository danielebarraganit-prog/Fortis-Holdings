import { Metadata } from "next";
import { getUnit } from "@/config/units";
import { UnitPageTemplate } from "@/components/sections/UnitPageTemplate";

const unit = getUnit("health-care")!;

export const metadata: Metadata = {
  title: unit.name,
  description: unit.description,
};

export default function Page() {
  return <UnitPageTemplate unit={unit} />;
}
