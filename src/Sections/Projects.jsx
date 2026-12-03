import SelectedWork from "@/Components/SelectedWork";
import { projects } from "@/data/projects";

export default function Projects() {
  return <SelectedWork projects={projects} />;
}
