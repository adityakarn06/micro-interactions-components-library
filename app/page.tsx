import ButtonWrapper from "@/components/button-wrapper";

export default function Home() {
  return (
    <div className="h-screen w-full flex flex-col mx-30 my-16 bg-gray-50">
      <h1 className="text-xl font-semibold mb-8">Welcome to My UI Library</h1>
      <div className="">
        <ButtonWrapper />
      </div>
    </div>
  );
}
