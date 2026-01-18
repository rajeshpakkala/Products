import axios from "axios";
import type { Gadget, GadgetsTotal } from "../types/gadget";

const API = axios.create({
  baseURL: "/gadget",
});

export const saveGadget = (gadgets: Gadget[]) =>
  API.post<GadgetsTotal>("/saveGadget", gadgets);

export const fetchAllGadgets = () =>
  API.get<GadgetsTotal[]>("/fetchAll");

export const findByName = (gadgetName: string) =>
  API.get<Gadget>("/findByName", {
    params: { gadgetName },
  });
