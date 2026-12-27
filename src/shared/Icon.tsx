const paths = {
  check: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M7 12l3 3 7-7",
  book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  claim: "M2 15h4l3-2h5a2 2 0 0 1 0 4h-4m5-1 5-2q3 0 2 3l-8 4H8l-6-2zM13 11 8 6C5 2 11 0 13 4 15 0 21 2 18 6z",
  scan: "M3 9V5q0-2 2-2h4m6 0h4q2 0 2 2v4m0 6v4q0 2-2 2h-4m-6 0H5q-2 0-2-2v-4M4 12h16",
  right: "m9 5 7 7-7 7",
  lock: "M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 5v2",
  warn: "M11 4q1-2 2 0l9 16H2zM12 10v4m0 3v.1",
  fail: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M8 8l8 8m0-8-8 8",
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[name]} />
  </svg>;
}
