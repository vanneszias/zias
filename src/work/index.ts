import atelier from "./atelier-4/study";
import ichtus from "./ichtus-leuven/study";
import smog from "./smog/study";
import stayClose from "./stay-close/study";
import type { Study } from "./types";

/** The homepage and the next-project links use this order. */
export const studies: Study[] = [atelier, ichtus, smog, stayClose];
