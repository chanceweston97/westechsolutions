import ReusableHero from "./components/reusableHero";
import PaymentPlan from "./components/paymentPlan";
import FAQ from "./components/faq";

function Pricing() {
  return (
    <div>
      <ReusableHero
        badge={"PRICING PLANS"}
        heading={"Simple, Transparent"}
        heading2={"Pricing"}
        desc={
          "Choose the plan that fits your needs. All plans include high-quality code, responsive design, and ongoing support."
        }
      />
      <PaymentPlan />
      <FAQ/>
    </div>
  );
}

export default Pricing;
