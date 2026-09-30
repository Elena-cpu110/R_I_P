import { api } from "./client";
import { Technique } from "@/types";

export async function getTechniques(): Promise<Technique[]> {
  return api.get<Technique[]>("/techniques");
}

export async function getTechnique(id: string): Promise<Technique> {
  return api.get<Technique>(`/techniques/${id}`);
}
