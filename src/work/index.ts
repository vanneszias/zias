import { words } from "../copy";
import { loadWriting } from "../writing";
import atelier from "./atelier-4/study";
import ichtus from "./ichtus-leuven/study";
import smog from "./smog/study";
import stayClose from "./stay-close/study";
import thesisImage from "./thesis.webp";
import type { Study } from "./types";
import zias from "./zias/study";

const studies: Study[] = [atelier, ichtus, smog, stayClose, zias];

// The homepage, menu and next-project links all use the same reading order.
export async function loadPortfolio(en: boolean) {
  const { essays, thesis } = await loadWriting(en);
  const copy = words(en);
  const lang = en ? "en" : "nl";
  const projects = studies.map((study) => ({
    path: `/work/${study.slug}`,
    name: study.name,
    summary: study.summary[lang],
    meta: `${study.kind[lang]} · ${copy.work.when(study.year, study.ongoing)}`,
    image: study.cover.image,
    study,
    lang: undefined,
  }));
  const research = thesis
    ? [
        {
          path: "/thesis",
          name: thesis.data.title,
          summary: copy.thesis.summary,
          meta: en ? copy.thesis.kind : `${copy.thesis.kind} · Engels`,
          image: thesisImage,
          study: undefined,
          lang: "en",
        },
      ]
    : [];
  const work = [...projects, ...research].map((item, index) => ({
    ...item,
    number: String(index + 1).padStart(2, "0"),
  }));
  return { essays, thesis, work };
}

export type Work = Awaited<ReturnType<typeof loadPortfolio>>["work"];
