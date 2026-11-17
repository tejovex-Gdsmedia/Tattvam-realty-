import { processSteps } from "@/data/process";
import { StackInteractor, type StackInteractorItem } from "./ui/connoisseur-stack-interactor";

const CLIP_IDS: StackInteractorItem["clipId"][] = ["clip-original", "clip-hexagons", "clip-pixels"];

export function ProcessSteps() {
  const items: StackInteractorItem[] = processSteps.map((step, i) => ({
    num: step.number,
    title: step.title,
    description: step.description,
    clipId: CLIP_IDS[i % CLIP_IDS.length],
    image: step.image,
    imageAlt: step.imageAlt,
  }));

  return <StackInteractor items={items} />;
}
