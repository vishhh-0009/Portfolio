import type { EducationItem } from "@/types";

export const CGPA = 8.14;

export const education: EducationItem[] = [
  {
    level: "B.Tech \u2013 Computer Science Engineering",
    institution: "Madhav Institute of Technology & Science, Gwalior",
    score: `CGPA ${CGPA.toFixed(2)}`,
    period: "2023 \u2013 2027",
    note: "Currently in 7th semester",
  },
  {
    level: "Class XII (PCM)",
    institution: "St. Joseph\u2019s Convent Sr. Sec. School, Sagar (MP)",
    score: "70.4%",
  },
  {
    level: "Class X",
    institution: "St. Joseph\u2019s Convent Sr. Sec. School, Sagar (MP)",
    score: "86%",
  },
];
