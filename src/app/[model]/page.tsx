import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Viewer from "@/components/Viewer";
import { MODELS } from "@/lib/models";

type Props = { params: Promise<{ model: string }> };

const find = async (params: Props["params"]) => {
  const { model } = await params;
  return MODELS.find((m) => m.id === model);
};

export const dynamicParams = false;
export const generateStaticParams = () => MODELS.map(({ id }) => ({ model: id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const sample = await find(params);
  return { title: sample && `${sample.name} · Live2D in Next.js` };
}

export default async function ModelPage({ params }: Props) {
  const sample = await find(params);
  if (!sample) notFound();
  return <Viewer key={sample.id} sample={sample} />;
}
