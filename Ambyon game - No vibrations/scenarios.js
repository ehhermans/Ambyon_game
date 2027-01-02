// One block per picture, one line per blue circle. Only fill in url: "".
//   url: "1.1.png"        opens that picture
//   url: "https://..."    opens a web page
//   url: ""               opens Wikipedia (for testing)
// { url: "" } = last picture of a scene, moves on by itself after 1 second.
// "ring" = outline circle, "arrow" = full blue circle (new scene).
// x, y, size are the circle's position in the picture; leave them as they are.
const SCENARIOS = {
  "1..png": [
    { x: 436, y: 697, size: 82, url: "1.1.png" },   // ring, middle centre
  ],
  "1.1.png": [
    { x: 55, y: 451, size: 82, url: "1.2.2.png" },   // arrow, top left
    { x: 817, y: 451, size: 82, url: "1.2.1.png" },   // arrow, top right
  ],
  "1.2.1.png": { url: "1.3.1.png" },   // no circles: moves on after 1 second
  "1.2.2.png": { url: "2..png" },   // no circles: moves on after 1 second
  "1.3.1.png": [
    { x: 435, y: 1365, size: 84, url: "1.4.1.png" },   // arrow, bottom centre
  ],
  "1.4.1.png": [
    { x: 55, y: 451, size: 82, url: "1.2.2.png" },   // arrow, top left
  ],
  "2..png": [
    { x: 340, y: 622, size: 82, url: "2.1.1.png" },   // ring, middle centre
    { x: 340, y: 1132, size: 82, url: "2.1.2.png" },   // ring, bottom centre
  ],
  "2.1.1.png": [
    { x: 55, y: 514, size: 82, url: "2.2.1.png" },   // arrow, middle left
  ],
  "2.1.2.png": { url: "2.2.2.png" },   // no circles: moves on after 1 second
  "2.2.1.png": { url: "2.3.1.png" },   // no circles: moves on after 1 second
  "2.2.2.png": { url: "2.3.2.png" },   // no circles: moves on after 1 second
  "2.3.1.png": { url: "3..png" },   // no circles: moves on after 1 second
  "2.3.2.png": { url: "3..png" },   // no circles: moves on after 1 second
  "3..png": [
    { x: 532, y: 832, size: 82, url: "3.1.1.png" },   // ring, middle centre
    { x: 355, y: 1006, size: 82, url: "3.1.2.png" },   // ring, bottom centre
  ],
  "3.1.1.png": { url: "3.2.1.png" },   // no circles: moves on after 1 second
  "3.1.2.png": { url: "3.2.2.png" },   // no circles: moves on after 1 second
  "3.2.1.png": { url: "3.3.1.png" },   // no circles: moves on after 1 second
  "3.2.2.png": { url: "3.3.2.png" },   // no circles: moves on after 1 second
  "3.3.1.png": { url: "3.4.1.png" },   // no circles: moves on after 1 second
  "3.3.2.png": { url: "4..png" },   // no circles: moves on after 1 second
  "3.4.1.png": { url: "4..png" },   // no circles: moves on after 1 second
  "4..png": [
    { x: 436, y: 79, size: 82, url: "4.1.1.png" },   // ring, top centre
    { x: 649, y: 463, size: 82, url: "4.1.2.png" },   // ring, middle right
  ],
  "4.1.1.png": { url: "5..png" },   // no circles: moves on after 1 second
  "4.1.2.png": { url: "4.2.1.png" },   // no circles: moves on after 1 second
  "4.2.1.png": [
    { x: 435, y: 54, size: 84, url: "4.3.2.png" },   // arrow, top centre
    { x: 435, y: 1341, size: 84, url: "4.3.1.png" },   // arrow, bottom centre
  ],
  "4.3.1.png": { url: "5..png" },   // no circles: moves on after 1 second
  "4.3.2.png": { url: "5..png" },   // no circles: moves on after 1 second
  "5..png": [
    { x: 352, y: 892, size: 82, url: "5.1.2.png" },   // ring, middle centre
    { x: 565, y: 1306, size: 82, url: "5.1.1.png" },   // ring, bottom centre
  ],
  "5.1.1.png": [
    { x: 565, y: 1084, size: 82, url: "5.2.1.png" },   // ring, bottom centre
  ],
  "5.1.2.png": [
    { x: 565, y: 559, size: 82, url: "5.2.3.png" },   // ring, middle centre
    { x: 91, y: 655, size: 82, url: "5.2.2.png" },   // ring, middle left
  ],
  "5.2.1.png": [
    { x: 351, y: 654, size: 84, url: "5.3.1.png" },   // ring, middle centre
  ],
  "5.2.2.png": { url: "6..png" },   // no circles: moves on after 1 second
  "5.2.3.png": [
    { x: 352, y: 91, size: 82, url: "5.3.2.png" },   // arrow, top centre
    { x: 91, y: 655, size: 82, url: "5.3.3.png" },   // arrow, middle left
  ],
  "5.3.1.png": [
    { x: 340, y: 55, size: 82, url: "5.4.1.png" },   // ring, top centre
    { x: 88, y: 655, size: 82, url: "5.4.2.png" },   // ring, middle left
  ],
  "5.3.2.png": { url: "6..png" },   // no circles: moves on after 1 second
  "5.3.3.png": { url: "6..png" },   // no circles: moves on after 1 second
  "5.4.1.png": { url: "6..png" },   // no circles: moves on after 1 second
  "5.4.2.png": { url: "6..png" },   // no circles: moves on after 1 second
  "6..png": [
    { x: 222, y: 699, size: 84, url: "6.1.3.png" },   // ring, middle left
    { x: 552, y: 954, size: 84, url: "6.1.1.png" },   // ring, bottom centre
    { x: 336, y: 1020, size: 84, url: "6.1.2.png" },   // ring, bottom centre
  ],
  "6.1.1.png": [
    { x: 552, y: 633, size: 84, url: "6.2.1.png" },   // ring, middle centre
    { x: 780, y: 699, size: 84, url: "6.2.2.png" },   // ring, middle right
  ],
  "6.1.2.png": { url: "6.2.2-1.png" },   // no circles: moves on after 1 second
  "6.1.3.png": [
    { x: 432, y: 54, size: 84, url: "6.2.3.png" },   // arrow, top centre
    { x: 432, y: 483, size: 84, url: "6.2.4.png" },   // ring, middle centre
  ],
  "6.2.1.png": [
    { x: 315, y: 54, size: 84, url: "6.3.1.png" },   // ring, top centre
  ],
  "6.2.2.png": { url: "7..png" },   // no circles: moves on after 1 second
  "6.2.2-1.png": [
    { x: 429, y: 54, size: 84, url: "6.3.2.png" },   // arrow, top centre
    { x: 81, y: 699, size: 84, url: "6.3.3.png" },   // arrow, middle left
    { x: 780, y: 699, size: 84, url: "6.3.4.png" },   // arrow, middle right
  ],
  "6.2.3.png": { url: "7..png" },   // no circles: moves on after 1 second
  "6.2.4.png": [
    { x: 432, y: 54, size: 84, url: "6.3.5.png" },   // arrow, top centre
    { x: 780, y: 699, size: 84, url: "6.3.6.png" },   // arrow, middle right
  ],
  "6.3.1.png": { url: "7..png" },   // no circles: moves on after 1 second
  "6.3.2.png": { url: "7..png" },   // no circles: moves on after 1 second
  "6.3.3.png": { url: "7..png" },   // no circles: moves on after 1 second
  "6.3.4.png": { url: "7..png" },   // no circles: moves on after 1 second
  "6.3.5.png": { url: "7..png" },   // no circles: moves on after 1 second
  "6.3.6.png": { url: "7..png" },   // no circles: moves on after 1 second
  "7..png": [
    { x: 340, y: 883, size: 82, url: "7.1.1.png" },   // ring, middle centre
    { x: 514, y: 1153, size: 82, url: "7.1.2.png" },   // ring, bottom centre
  ],
  "7.1.1.png": { url: "7.2.1.png" },   // no circles: moves on after 1 second
  "7.1.2.png": [
    { x: 513, y: 660, size: 84, url: "7.2.2.png" },   // ring, middle centre
  ],
  "7.2.1.png": { url: "7.3.1.png" },   // no circles: moves on after 1 second
  "7.2.2.png": [
    { x: 357, y: 72, size: 84, url: "7.3.2.png" },   // arrow, top centre
  ],
  "7.3.1.png": { url: "7.4.1.png" },   // no circles: moves on after 1 second
  "7.3.2.png": { url: "8..png" },   // no circles: moves on after 1 second
  "7.4.1.png": [
    { x: 339, y: 75, size: 84, url: "7.5.1.png" },   // arrow, top centre
  ],
  "7.5.1.png": { url: "8..png" },   // no circles: moves on after 1 second
  "8..png": [
    { x: 301, y: 823, size: 82, url: "8.1.2.png" },   // ring, middle centre
    { x: 514, y: 1078, size: 82, url: "8.1.1.png" },   // ring, bottom centre
  ],
  "8.1.1.png": { url: "8.2.1.png" },   // no circles: moves on after 1 second
  "8.1.2.png": { url: "8.2.2.png" },   // no circles: moves on after 1 second
  "8.2.1.png": [
    { x: 553, y: 628, size: 82, url: "8.3.2.png" },   // ring, middle centre
    { x: 322, y: 766, size: 82, url: "8.3.1.png" },   // ring, middle centre
  ],
  "8.2.2.png": [
    { x: 340, y: 352, size: 82, url: "8.3.3.png" },   // ring, top centre
  ],
  "8.3.1.png": [
    { x: 318, y: 573, size: 84, url: "8.4.1.png" },   // ring, middle centre
  ],
  "8.3.2.png": { url: "8.4.2.png" },   // no circles: moves on after 1 second
  "8.3.3.png": [
    { x: 427, y: 55, size: 82, url: "8.4.4.png" },   // arrow, top centre
    { x: 781, y: 352, size: 82, url: "8.4.3.png" },   // arrow, top right
  ],
  "8.4.1.png": [
    { x: 531, y: 72, size: 84, url: "8.5.1.png" },   // arrow, top centre
    { x: 780, y: 351, size: 84, url: "8.5.2.png" },   // arrow, top right
  ],
  "8.4.2.png": { url: "8.5.3.png" },   // no circles: moves on after 1 second
  "8.4.3.png": { url: "10..png" },   // no circles: moves on after 1 second
  "8.4.4.png": { url: "10..png" },   // no circles: moves on after 1 second
  "8.5.1.png": { url: "10..png" },   // no circles: moves on after 1 second
  "8.5.2.png": { url: "10..png" },   // no circles: moves on after 1 second
  "8.5.3.png": [
    { x: 531, y: 72, size: 84, url: "8.6.1.png" },   // arrow, top centre
    { x: 780, y: 351, size: 84, url: "8.6.2.png" },   // arrow, top right
  ],
  "8.6.1.png": { url: "10..png" },   // no circles: moves on after 1 second
  "8.6.2.png": { url: "10..png" },   // no circles: moves on after 1 second
  "10..png": [
    { x: 340, y: 1342, size: 82, url: "10.1.png" },   // ring, bottom centre
  ],
  "10.1.png": [
    { x: 361, y: 1120, size: 82, url: "10.2.png" },   // ring, bottom centre
  ],
  "10.2.png": [
    { x: 817, y: 748, size: 82, url: "10.3.png" },   // arrow, middle right
  ],
  "10.3.png": { url: "11..png" },   // no circles: moves on after 1 second
  "11..png": { url: "11..png" },   // no circles: moves on after 1 second
};
