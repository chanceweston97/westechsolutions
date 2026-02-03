import ReusableHero from "./components/reusableHero";
import ContactUs from "./components/contactUs";

function Contact() {
  return (
    <div>
      <ReusableHero
        badge={"GET IN TOUCH"}
        heading={"Let's Start a"}
        heading2={"Conversation"}
        desc={
          "Have a project in mind? We'd love to hear from you. Send us a message and we'll respond as soon as possible."
        }
        nobtn={true}
      />
      <ContactUs />
    </div>
  );
}

export default Contact;
