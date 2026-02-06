import fe1 from "../assets/features/feature-1.png";
import fe2 from "../assets/features/feature-2.png";
import Subserv from "./Subserv";

function Service() {
    const list1 = [
    "Continuous integration and deployment",
    "Development workflow",
    "Knowledge management",
  ];

  const list2 = [
    "Dynamic reports and dashboards",
    "Templates for everyone",
    "Development workflow",
    "Limitless business automation",
    "Knowledge management",
  ];
  return (
    <>
      <section class="bg-gray-50 dark:bg-gray-800">
        <div class="max-w-screen-xl px-4 py-8 mx-auto space-y-12 lg:space-y-20 lg:py-24 lg:px-6">
          <div class="items-center gap-8 lg:grid lg:grid-cols-2 xl:gap-16">
            <Subserv heading="Work with tools you already use" data={list1}/>
            <img
              class="hidden w-full mb-4 rounded-lg lg:mb-0 lg:flex"
              src={fe1}
              alt="dashboard feature image"
            />
          </div>
          <div class="items-center gap-8 lg:grid lg:grid-cols-2 xl:gap-16">
            <img
              class="hidden w-full mb-4 rounded-lg lg:mb-0 lg:flex"
              src={fe2}
              alt="dashboard feature image"
            />
            <Subserv heading="We invest in the world’s potential" data={list2}/>
          </div>
        </div>
      </section>
    </>
  );
}

export default Service;
