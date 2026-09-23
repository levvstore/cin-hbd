const fs = require('fs');
const path = require('path');

const komikDir = 'd:/Project/cin-hbd/komik';

function getSortedImages(dirPath) {
  return fs.readdirSync(dirPath)
    .filter(f => f.endsWith('.png') || f.endsWith('.webp') || f.endsWith('.jpg'))
    .sort((a, b) => {
      let matchA = a.match(/(?:IMG|BONUS_)(\d+)/i);
      let matchB = b.match(/(?:IMG|BONUS_)(\d+)/i);
      if (matchA && matchB) {
        return parseInt(matchA[1]) - parseInt(matchB[1]);
      }
      return a.localeCompare(b);
    });
}

const chapters = [
  {
    title: "Title Page",
    folder: "",
    images: ["TITLE_PAGE_SEBELUM_AKU_MELIHATMU.png"]
  },
  {
    title: "Bab 1",
    folder: "bab 1",
    images: getSortedImages(path.join(komikDir, 'bab 1'))
  },
  {
    title: "Bab 2",
    folder: "bab 2",
    images: getSortedImages(path.join(komikDir, 'bab 2'))
  },
  {
    title: "Bab 3",
    folder: "bab 3",
    images: getSortedImages(path.join(komikDir, 'bab 3'))
  },
  {
    title: "Bab 4",
    folder: "bab 4",
    images: getSortedImages(path.join(komikDir, 'bab 4'))
  },
  {
    title: "Bab 5",
    folder: "bab 5",
    images: getSortedImages(path.join(komikDir, 'bab 5'))
  },
  {
    title: "Bonus Final",
    folder: "BONUS FINAL AFTER BAB 5",
    images: getSortedImages(path.join(komikDir, 'BONUS FINAL AFTER BAB 5'))
  },
  {
    title: "Personal Note",
    folder: "",
    images: ["PERSONAL_NOTE_UNTUK_CINCIN.png"]
  },
  {
    title: "Back Cover",
    folder: "",
    images: ["BACK_COVER_SEBELUM_AKU_MELIHATMU.png"]
  }
];

const out = `const comicChapters = ${JSON.stringify(chapters, null, 2)};`;
fs.writeFileSync(path.join(komikDir, 'comic_data.js'), out);
console.log("comic_data.js regenerated successfully!");
