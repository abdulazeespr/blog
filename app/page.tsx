import Header from "@/components/common/Header";
import Image from "next/image";

export default function Home() {
  return (
    <main className="pl-30 pr-20 pt-5">
      <Header/>
      <div>
        <h1 className="text-5xl font-bold">Welcome to Beyond UI</h1>
        <p className="mt-4 text-lg text-gray-600">
          Your go-to resource for frontend development insights, tutorials, and
          best practices.
        </p>
      </div>
    </main>
  );
}
