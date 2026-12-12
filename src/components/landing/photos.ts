import computerLab480 from "../../assets/images/computer-lab-480.webp";
import computerLab720 from "../../assets/images/computer-lab-720.webp";
import computerLab960 from "../../assets/images/computer-lab-960.webp";
import computerLab1200 from "../../assets/images/computer-lab-1200.webp";
import classroom480 from "../../assets/images/classroom-listening-480.webp";
import classroom547 from "../../assets/images/classroom-listening-547.webp";
import placement480 from "../../assets/images/students-placement-480.webp";
import placement678 from "../../assets/images/students-placement-678.webp";
import reading480 from "../../assets/images/students-reading-480.webp";
import reading512 from "../../assets/images/students-reading-512.webp";

/**
 * Every photograph on the public site. Variants are real resolutions only: each file is a downscale of the
 * source (never an upscale), so the largest variant is the source's own pixel size. To replace a photo with a
 * higher resolution original, add larger variants here and the browser will pick them automatically.
 */
export interface PhotoSet {
  /** Pixel size of the largest variant. Used for width and height attributes so layout never shifts. */
  width: number;
  height: number;
  variants: { width: number; url: string }[];
}

const set = (width: number, height: number, variants: [number, string][]): PhotoSet => ({
  width,
  height,
  variants: variants.map(([w, url]) => ({ width: w, url })),
});

export const PHOTOS = {
  computerLab: set(1200, 800, [
    [480, computerLab480],
    [720, computerLab720],
    [960, computerLab960],
    [1200, computerLab1200],
  ]),
  studentsReading: set(512, 256, [
    [480, reading480],
    [512, reading512],
  ]),
  classroomListening: set(547, 365, [
    [480, classroom480],
    [547, classroom547],
  ]),
  studentsPlacement: set(678, 452, [
    [480, placement480],
    [678, placement678],
  ]),
} as const;
