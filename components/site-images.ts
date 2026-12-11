/**
 * Central image assignments for the public site.
 *
 * Update a slot here when a supplied photo replaces a design image.
 */
export const siteImages = {
  home: {
    archive2018Card: 'archive/2018/IMG_0202.JPG',
    archive2026Card: 'archive/2026/DSC_5474.JPG',
    inPictures: [
      'archive/2026/01.JPG',
      'archive/2026/DSC_5883.JPG',
      'archive/2026/03.JPG',
      'archive/2026/04.JPG',
    ],
  },
  about: {
    hero: 'archive/2026/43.JPG',
    attendance: 'archive/2018/IMG_0209.JPG',
    gallery: [
      {
        file: 'archive/2018/DSC_0141.jpg',
        alt: 'Traditional rulers gathered at the 10th Mega-Summit in Abuja',
        title: 'The 10th edition',
        subtitle: '2018 · Abuja',
      },
      {
        file: 'archive/2026/Copy-of-DSC_0072.jpg',
        alt: 'Traditional rulers gathered at the 13th Mega-Summit in Abuja',
        title: 'The 13th edition',
        subtitle: '2026 · Yar’Adua Centre, Abuja',
      },
      {
        file: 'archive/2018/DSC_0666.JPG',
        alt: 'Traditional rulers gathered outside the Summit venue',
        title: 'A national gathering',
        subtitle: '2018 · Abuja',
      },
      {
        file: 'archive/2018/DSC_0621.JPG',
        alt: 'Traditional rulers standing together at the Summit',
        title: 'Across generations',
        subtitle: '2018 · Abuja',
      },
    ],
  },
} as const;
