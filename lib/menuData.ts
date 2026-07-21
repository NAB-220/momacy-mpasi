export interface MenuItem {
  name: string;
  description: string;
  price?: string;
}

export const menuData: Record<string, MenuItem[]> = {
  "6-8 Bulan": [
    { name: "Puree Apel Manis", description: "Puree apel segar dengan tekstur sangat lembut untuk awal MPASI." },
    { name: "Puree Brokoli & Kentang", description: "Campuran brokoli dan kentang tumbuk halus kaya serat." },
    { name: "Puree Kabocha Ayam", description: "Labu kuning jepang manis dipadukan dengan ayam kampung cincang halus." },
  ],
  "9-11 Bulan": [
    { name: "Bubur Tim Ayam Sayur", description: "Tim nasi dengan ayam kampung dan kaldu gurih bertekstur agak kasar." },
    { name: "Mashed Potato & Beef", description: "Kentang tumbuk kasar dengan daging sapi cincang premium." },
    { name: "Bubur Salmon Teri Nasi", description: "Paduan ikan salmon dan teri nasi kaya omega-3." },
  ],
  "12+ Bulan": [
    { name: "Nasi Tim Mercon Ricebox", description: "Nasi utuh dengan topping cincang lauk bergizi (tidak pedas)." },
    { name: "Sup Krim Makaroni", description: "Sup krim lezat dengan makaroni lembut dan sayuran." },
    { name: "Nasi Bola Ayam Udang", description: "Bola daging ayam dan udang dengan bumbu rempah ringan." },
  ]
};
