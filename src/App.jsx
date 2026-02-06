import Companies from "./components/Companies";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Service from "./components/Service";

export default function App() {
  return (
    <>
      <body class="bg-gray-100 min-h-screen flex flex-col">
        <Header />
        <Hero />
        <Companies />
        <Service  />
      </body>
    </>
  );
}
