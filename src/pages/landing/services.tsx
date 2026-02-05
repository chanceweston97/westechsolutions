import ReusableHero from "./components/reusableHero";
import Services from "./components/services";
import Ready from "./components/ready";

function Service() {
  return (
    <div>
      <ReusableHero
        badge={"OUR SERVICES"}
        heading={"Comprehensive Software"}
        heading2={"Development Services"}
        desc={
          "From concept to deployment, we deliver solutions designed to help your business grow and succeed in the digital world."
        }
      />
      <Services noTitle={true} />
      <Ready />
    </div>
  );
}

export default Service;
