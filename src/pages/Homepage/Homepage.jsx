import Filter from "../../components/Filter/Filter";
import Card from "../../components/Card/Card";
import { useState } from "react";

export default function Homepage() {

  const [search, setSearch] = useState("");


  return (
    <section className=" bg-white min-h-screen w-full pt-6 flex flex-col">
      <div className="container px-3 md:px-0 xl:max-w-7xl lg:max-w-4xl md:max-w-2xl mx-auto pt-6 grid grid-cols-1 md:grid-cols-4 gap-6">
        <Filter search={search} setSearch={setSearch} />
        <div className="col-span-3">
          <Card search={search} />
        </div>
      </div>
    </section>
  );
}
