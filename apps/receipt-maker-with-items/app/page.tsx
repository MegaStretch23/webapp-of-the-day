import { N } from "@/lib/niche";
import Tool from "@/components/Tool";

export default function Home() {
  return (
    <>
      <h1>{N.title}</h1>
      <p className="lede">{N.description}</p>
      <Tool />
    </>
  );
}
