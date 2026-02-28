import "./App.css";
import Navigation from "./components/Navigation/Navigation";
import ContactHeader from "./components/ContactHeader/ContactHeader";
import Contact from "./components/ContactForm/Contact";
function App() {
  return (
    <>
      <div>
        <Navigation />
        <main className="main_container">
          <ContactHeader />

          <Contact />
        </main>
      </div>
    </>
  );
}

export default App;
