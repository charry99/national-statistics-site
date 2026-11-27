/* Bharat in Numbers — data.js
   Every figure on the site lives in this file, with its source and year.
   Sources: Census of India 2011 (Primary Census Abstract), UN World Population
   Prospects 2024, World Bank 2024–2025. State figures are on present-day
   boundaries (Andhra Pradesh / Telangana split 2014; Jammu & Kashmir / Ladakh
   split 2019; Dadra & Nagar Haveli and Daman & Diu merged 2020). */

var INDIA_DATA = {

  headline: [
    { value: "1.45 billion", label: "Population, 2024 estimate", source: "UN WPP 2024: 1,450,935,791", accent: true },
    { value: "3.29 million km²", label: "Land area", source: "Census of India 2011: 3,287,240 km²" },
    { value: "$3.76 trillion", label: "GDP, 2024", source: "World Bank 2024" },
    { value: "74.04%", label: "Literacy rate, 2011", source: "Census of India 2011 (age 7+)" },
    { value: "72.2 years", label: "Life expectancy, 2024", source: "World Bank 2024" },
    { value: "382 /km²", label: "Population density, 2011", source: "Census of India 2011" }
  ],

  peopleCards: [
    { value: "1,210,854,977", label: "Counted in Census 2011", source: "Census of India 2011", accent: true },
    { value: "≈ 2.0", label: "Children per woman, 2024", source: "World Bank 2024 (total fertility rate)" },
    { value: "36%", label: "Urban share, 2020s estimate", source: "World Bank; Census 2011: 31.16%" },
    { value: "943", label: "Females per 1,000 males, 2011", source: "Census of India 2011" }
  ],

  /* Census totals in millions, plus the UN 2024 estimate. */
  populationTrend: [
    { year: 1951, millions: 361, label: "361 million" },
    { year: 1961, millions: 439, label: "439 million" },
    { year: 1971, millions: 548, label: "548 million" },
    { year: 1981, millions: 683, label: "683 million" },
    { year: 1991, millions: 846, label: "846 million" },
    { year: 2001, millions: 1029, label: "1,029 million" },
    { year: 2011, millions: 1211, label: "1,211 million" },
    { year: 2024, millions: 1451, label: "1,451 million (estimate)", estimate: true }
  ],

  ageStructure: [
    { label: "Under 15", pct: 24.6 },
    { label: "Age 15–64", pct: 68.3 },
    { label: "65 and over", pct: 7.1 }
  ],

  urbanShare: [
    { label: "Census 2011", pct: 31.16 },
    { label: "2020s estimate", pct: 36 }
  ],

  sexRatio: [
    { label: "All ages, 2011", value: 943 },
    { label: "Children 0–6, 2011", value: 919 }
  ],

  economyCards: [
    { value: "$3.96 trillion", label: "GDP, 2025", source: "World Bank 2025", accent: true },
    { value: "$2,592", label: "GDP per person, 2024", source: "World Bank 2024" },
    { value: "×100", label: "GDP growth since 1960", source: "World Bank: $37.0B (1960) → $3.76T (2024)" },
    { value: "$468 billion", label: "GDP in 2000", source: "World Bank 2000" }
  ],

  /* GDP in billions of current US dollars. */
  gdpSeries: [
    { year: 1960, billions: 37.0, label: "$37.0 billion" },
    { year: 1990, billions: 321.0, label: "$321.0 billion" },
    { year: 2000, billions: 468.4, label: "$468.4 billion" },
    { year: 2010, billions: 1675.6, label: "$1.68 trillion" },
    { year: 2015, billions: 2100, label: "$2.10 trillion" },
    { year: 2020, billions: 2670, label: "$2.67 trillion" },
    { year: 2023, billions: 3500, label: "$3.50 trillion" },
    { year: 2024, billions: 3760, label: "$3.76 trillion" },
    { year: 2025, billions: 3960, label: "$3.96 trillion" }
  ],

  perCapita: [
    { label: "GDP per person, 2024", dollars: 2592, label2: "$2,592" }
  ],

  /* Census 2011, present-day boundaries. density = people per km²,
     sexRatio = females per 1,000 males. */
  states: [
    { name: "Uttar Pradesh", type: "State", pop: 199812341, density: 829, sexRatio: 912 },
    { name: "Maharashtra", type: "State", pop: 112374333, density: 365, sexRatio: 929 },
    { name: "Bihar", type: "State", pop: 104099452, density: 1106, sexRatio: 918 },
    { name: "West Bengal", type: "State", pop: 91276115, density: 1028, sexRatio: 950 },
    { name: "Madhya Pradesh", type: "State", pop: 72626809, density: 236, sexRatio: 931 },
    { name: "Tamil Nadu", type: "State", pop: 72147030, density: 555, sexRatio: 996 },
    { name: "Rajasthan", type: "State", pop: 68548437, density: 200, sexRatio: 928 },
    { name: "Karnataka", type: "State", pop: 61095297, density: 319, sexRatio: 973 },
    { name: "Gujarat", type: "State", pop: 60439692, density: 308, sexRatio: 919 },
    { name: "Andhra Pradesh", type: "State", pop: 49577103, density: 304, sexRatio: 997 },
    { name: "Odisha", type: "State", pop: 41974218, density: 270, sexRatio: 979 },
    { name: "Telangana", type: "State", pop: 35003674, density: 307, sexRatio: 988 },
    { name: "Kerala", type: "State", pop: 33406061, density: 860, sexRatio: 1084 },
    { name: "Jharkhand", type: "State", pop: 32988134, density: 414, sexRatio: 948 },
    { name: "Assam", type: "State", pop: 31205576, density: 398, sexRatio: 958 },
    { name: "Punjab", type: "State", pop: 27743338, density: 551, sexRatio: 895 },
    { name: "Chhattisgarh", type: "State", pop: 25545198, density: 189, sexRatio: 991 },
    { name: "Haryana", type: "State", pop: 25351462, density: 573, sexRatio: 879 },
    { name: "NCT of Delhi", type: "Union territory", pop: 16787941, density: 11320, sexRatio: 868 },
    { name: "Jammu & Kashmir", type: "Union territory", pop: 12267032, density: 290, sexRatio: 889 },
    { name: "Uttarakhand", type: "State", pop: 10086292, density: 189, sexRatio: 963 },
    { name: "Himachal Pradesh", type: "State", pop: 6864602, density: 123, sexRatio: 972 },
    { name: "Tripura", type: "State", pop: 3673917, density: 350, sexRatio: 960 },
    { name: "Meghalaya", type: "State", pop: 2966889, density: 132, sexRatio: 989 },
    { name: "Manipur", type: "State", pop: 2855794, density: 128, sexRatio: 985 },
    { name: "Nagaland", type: "State", pop: 1978502, density: 119, sexRatio: 931 },
    { name: "Goa", type: "State", pop: 1458545, density: 394, sexRatio: 973 },
    { name: "Arunachal Pradesh", type: "State", pop: 1383727, density: 17, sexRatio: 938 },
    { name: "Puducherry", type: "Union territory", pop: 1247953, density: 2547, sexRatio: 1037 },
    { name: "Mizoram", type: "State", pop: 1097206, density: 52, sexRatio: 976 },
    { name: "Chandigarh", type: "Union territory", pop: 1055450, density: 9258, sexRatio: 818 },
    { name: "Sikkim", type: "State", pop: 610577, density: 86, sexRatio: 890 },
    { name: "Dadra & Nagar Haveli and Daman & Diu", type: "Union territory", pop: 586956, density: 975, sexRatio: 706 },
    { name: "Andaman & Nicobar Islands", type: "Union territory", pop: 380581, density: 46, sexRatio: 876 },
    { name: "Ladakh", type: "Union territory", pop: 274270, density: 5, sexRatio: 690 },
    { name: "Lakshadweep", type: "Union territory", pop: 64473, density: 2149, sexRatio: 946 }
  ],

  languageCards: [
    { value: "22", label: "Scheduled languages", source: "Constitution of India, Eighth Schedule", accent: true },
    { value: "43.63%", label: "Hindi mother tongue", source: "Census of India 2011" },
    { value: "8.03%", label: "Bengali mother tongue", source: "Census of India 2011" },
    { value: "≈ 97 million", label: "Bengali speakers, 2011", source: "8.03% of Census 2011 total" }
  ],

  /* Mother-tongue share, Census 2011. "All other" = 100 − sum of the rest. */
  languages: [
    { name: "Hindi", pct: 43.63 },
    { name: "Bengali", pct: 8.03 },
    { name: "Marathi", pct: 6.86 },
    { name: "Telugu", pct: 6.70 },
    { name: "Tamil", pct: 5.70 },
    { name: "Gujarati", pct: 4.58 },
    { name: "Urdu", pct: 4.19 },
    { name: "Kannada", pct: 3.61 },
    { name: "Odia", pct: 3.10 },
    { name: "Malayalam", pct: 2.88 },
    { name: "Punjabi", pct: 2.74 },
    { name: "Assamese", pct: 1.26 },
    { name: "Maithili", pct: 1.12 },
    { name: "All other languages", pct: 5.60 }
  ],

  healthCards: [
    { value: "74.04%", label: "Literacy rate, 2011", source: "Census of India 2011 (age 7+)", accent: true },
    { value: "82.14%", label: "Male literacy, 2011", source: "Census of India 2011" },
    { value: "65.46%", label: "Female literacy, 2011", source: "Census of India 2011" },
    { value: "72.2 years", label: "Life expectancy, 2024", source: "World Bank 2024" }
  ],

  literacy: [
    { label: "All, 2011", pct: 74.04 },
    { label: "Men, 2011", pct: 82.14 },
    { label: "Women, 2011", pct: 65.46 }
  ],

  health: [
    { label: "Life expectancy (years), 2024", value: 72.2, max: 85, display: "72.2 years" },
    { label: "Children per woman, 2024", value: 2.0, max: 5, display: "2.0" }
  ]
};
