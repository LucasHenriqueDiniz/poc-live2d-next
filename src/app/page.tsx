import Viewer from "@/components/Viewer";
import { MODELS } from "@/lib/models";

export default function Home() {
  return <Viewer sample={MODELS[0]} />;
}
