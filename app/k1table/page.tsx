import K1TableComponent from "./_Components/K1TableComponent";

export default async function page({
  searchParams,
}: {
  searchParams: Promise<{ input: string }>;
}) {
  const param = await searchParams;
  let input = param.input;
//   console.log("input : ", input);
  return (
    <div className="p-4 lg:mt-7">
      <K1TableComponent input={input} />
    </div>
  );
}
