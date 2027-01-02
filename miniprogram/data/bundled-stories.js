/*
 * Copyright (C) 2026 Lenovo
 * All Rights Reserved.
 * Lenovo Confidential Restricted.
 */

const TOPICS = ["科学", "航天", "太空", "AI", "科技", "金融", "地理", "发明", "生物", "大自然", "简单政治"];

const LENGTH_LABELS = {
  short: "短篇精读",
  medium: "中篇故事",
  long: "深度长篇"
};

const PLAY_ICON_URI = "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cpath%20fill%3D%22%23132743%22%20d%3D%22M8.5%204.5v15l11.5-7.5z%22/%3E%3C/svg%3E";
const PAUSE_ICON_URI = "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%225%22%20y%3D%224%22%20width%3D%225%22%20height%3D%2216%22%20rx%3D%222%22%20fill%3D%22%23132743%22/%3E%3Crect%20x%3D%2214%22%20y%3D%224%22%20width%3D%225%22%20height%3D%2216%22%20rx%3D%222%22%20fill%3D%22%23132743%22/%3E%3C/svg%3E";

const ART_TOPICS = {
  "科学": {
    "className": "topic-science",
    "label": "科学 · 发现",
    "dataUri": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20330%20190%22%3E%3Cstyle%3E.art-bg%7Bfill%3Argba%28255%2C255%2C255%2C0.72%29%3B%7D.art-white%7Bfill%3A%23fff9e8%3B%7D.art-cream%7Bfill%3A%23ffe3aa%3B%7D.art-dark%7Bfill%3A%23173252%3B%7D.art-blue%7Bfill%3A%2365d5e4%3B%7D.art-yellow%7Bfill%3A%23ffd15f%3B%7D.art-pink%7Bfill%3A%23ff9c91%3B%7D.art-green%7Bfill%3A%238bd59f%3B%7D.art-purple%7Bfill%3A%23bca8ff%3B%7D.art-line%7Bfill%3Anone%3Bstroke%3A%23245276%3Bstroke-width%3A3%3Bstroke-linecap%3Around%3Bstroke-linejoin%3Around%3B%7D.art-line-dark%7Bfill%3Anone%3Bstroke%3A%23173252%3Bstroke-width%3A3%3Bstroke-linecap%3Around%3Bstroke-linejoin%3Around%3B%7D.sound-ring%7Bfill%3Anone%3Bstroke%3Argba%2836%2C125%2C177%2C0.38%29%3Bstroke-width%3A2%3B%7D%3C/style%3E%20%3Ccircle%20class%3D%22art-bg%22%20cx%3D%22230%22%20cy%3D%2294%22%20r%3D%2286%22/%3E%3Ccircle%20class%3D%22sound-ring%22%20cx%3D%22206%22%20cy%3D%22105%22%20r%3D%2244%22/%3E%20%3Cg%20class%3D%22hero-main%22%3E%20%3Cpath%20class%3D%22art-line%22%20d%3D%22M85%2039l-18%206%207%2024m34-30%2016%208-7%2021%22/%3E%3Cpath%20class%3D%22art-line%22%20d%3D%22M79%2047c9-12%2030-13%2039-1%22/%3E%20%3Cpath%20class%3D%22art-blue%22%20d%3D%22M73%2069h32l-5%2073c-1%2012-20%2012-22%200z%22/%3E%3Cpath%20class%3D%22art-white%22%20d%3D%22M76%20113h27l-2%2028c-2%2011-19%2011-21%200z%22/%3E%20%3Cpath%20class%3D%22art-pink%22%20d%3D%22M122%2072h35l-14%2069c-2%2011-20%2011-22%200z%22/%3E%3Cpath%20class%3D%22art-cream%22%20d%3D%22M120%20105h31l-8%2036c-2%2010-17%2010-19%200z%22/%3E%20%3Ccircle%20class%3D%22art-yellow%22%20cx%3D%2282%22%20cy%3D%2245%22%20r%3D%226%22/%3E%3Ccircle%20class%3D%22art-pink%22%20cx%3D%22121%22%20cy%3D%2234%22%20r%3D%225%22/%3E%3Ccircle%20class%3D%22art-blue%22%20cx%3D%22151%22%20cy%3D%2244%22%20r%3D%224%22/%3E%20%3Ccircle%20class%3D%22art-yellow%22%20cx%3D%22235%22%20cy%3D%2291%22%20r%3D%2225%22/%3E%3Ccircle%20class%3D%22art-dark%22%20cx%3D%22235%22%20cy%3D%2291%22%20r%3D%2217%22/%3E%20%3Cpath%20class%3D%22art-line%22%20d%3D%22M247%20104l22%2022%22/%3E%3Cpath%20class%3D%22art-line%22%20d%3D%22M235%2061v-19m-30%2049h-19m49%200h19m-27%2027%200%2018m-21-52%2018%2018m0-36-18%2018m42%200-18%2018m0-36%2018%2018%22/%3E%20%3Cpath%20class%3D%22art-line%22%20d%3D%22M269%2047l3%208%208%203-8%203-3%208-3-8-8-3%208-3z%22/%3E%20%3C/g%3E%3Cpath%20class%3D%22art-line%22%20d%3D%22M46%20103v18m-9-9h18%22/%3E%3Cpath%20class%3D%22art-line%22%20d%3D%22M294%20126v14m-7-7h14%22/%3E%20%3C/svg%3E"
  },
  "航天": {
    "className": "topic-aerospace",
    "label": "航天 · 出发",
    "dataUri": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20330%20190%22%3E%3Cstyle%3E.art-bg%7Bfill%3Argba%28255%2C255%2C255%2C0.72%29%3B%7D.art-white%7Bfill%3A%23fff9e8%3B%7D.art-cream%7Bfill%3A%23ffe3aa%3B%7D.art-dark%7Bfill%3A%23173252%3B%7D.art-blue%7Bfill%3A%2365d5e4%3B%7D.art-yellow%7Bfill%3A%23ffd15f%3B%7D.art-pink%7Bfill%3A%23ff9c91%3B%7D.art-green%7Bfill%3A%238bd59f%3B%7D.art-purple%7Bfill%3A%23bca8ff%3B%7D.art-line%7Bfill%3Anone%3Bstroke%3A%23245276%3Bstroke-width%3A3%3Bstroke-linecap%3Around%3Bstroke-linejoin%3Around%3B%7D.art-line-dark%7Bfill%3Anone%3Bstroke%3A%23173252%3Bstroke-width%3A3%3Bstroke-linecap%3Around%3Bstroke-linejoin%3Around%3B%7D.sound-ring%7Bfill%3Anone%3Bstroke%3Argba%2836%2C125%2C177%2C0.38%29%3Bstroke-width%3A2%3B%7D%3C/style%3E%20%3Ccircle%20class%3D%22art-bg%22%20cx%3D%22225%22%20cy%3D%2298%22%20r%3D%2288%22/%3E%3Ccircle%20class%3D%22sound-ring%22%20cx%3D%22210%22%20cy%3D%22103%22%20r%3D%2246%22/%3E%20%3Cpath%20class%3D%22art-line%22%20d%3D%22M56%2044v16m-8-8h16%22/%3E%3Cpath%20class%3D%22art-line%22%20d%3D%22M288%2051v12m-6-6h12%22/%3E%20%3Cg%20class%3D%22hero-main%22%3E%20%3Cpath%20class%3D%22art-cream%22%20d%3D%22M93%20153c-19%205-35%2016-39%2026%2013-2%2028-7%2041-18z%22/%3E%3Cpath%20class%3D%22art-yellow%22%20d%3D%22M110%20143c-2%2017%204%2029%2013%2039%207-13%209-28%204-43z%22/%3E%20%3Cpath%20class%3D%22art-pink%22%20d%3D%22M133%20142c4%2014%2014%2023%2028%2027-1-15-8-28-22-36z%22/%3E%20%3Cpath%20class%3D%22art-white%22%20d%3D%22M125%2045c27%2017%2039%2047%2029%2083l-23%2031-33-20-1-38c6-26%2013-43%2028-56z%22/%3E%20%3Cpath%20class%3D%22art-blue%22%20d%3D%22M125%2045c-5%2018-3%2032%207%2045%2018-9%2025-23%2028-38-10-7-22-10-35-7z%22/%3E%20%3Cpath%20class%3D%22art-pink%22%20d%3D%22M97%20101%2069%20112c4%2012%2015%2020%2030%2023l16-19z%22/%3E%3Cpath%20class%3D%22art-pink%22%20d%3D%22m145%20130%2012%2028c13-4%2021-15%2023-30l-18-14z%22/%3E%20%3Ccircle%20class%3D%22art-dark%22%20cx%3D%22125%22%20cy%3D%2278%22%20r%3D%2214%22/%3E%3Ccircle%20class%3D%22art-blue%22%20cx%3D%22125%22%20cy%3D%2278%22%20r%3D%228%22/%3E%3Ccircle%20class%3D%22art-white%22%20cx%3D%22122%22%20cy%3D%2275%22%20r%3D%223%22/%3E%20%3Cpath%20class%3D%22art-line-dark%22%20d%3D%22M119%20105q8%207%2016%200%22/%3E%20%3C/g%3E%3Cpath%20class%3D%22art-cream%22%20d%3D%22M212%20145c20-9%2039-6%2053%207-16%209-36%2010-53%201z%22/%3E%3Cpath%20class%3D%22art-white%22%20d%3D%22M247%20158c13-7%2029-4%2036%206-12%206-25%205-36%200z%22/%3E%20%3C/svg%3E"
  },
  "太空": {
    "className": "topic-space",
    "label": "太空 · 远方",
    "dataUri": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20330%20190%22%3E%3Cstyle%3E.art-bg%7Bfill%3Argba%28255%2C255%2C255%2C0.72%29%3B%7D.art-white%7Bfill%3A%23fff9e8%3B%7D.art-cream%7Bfill%3A%23ffe3aa%3B%7D.art-dark%7Bfill%3A%23173252%3B%7D.art-blue%7Bfill%3A%2365d5e4%3B%7D.art-yellow%7Bfill%3A%23ffd15f%3B%7D.art-pink%7Bfill%3A%23ff9c91%3B%7D.art-green%7Bfill%3A%238bd59f%3B%7D.art-purple%7Bfill%3A%23bca8ff%3B%7D.art-line%7Bfill%3Anone%3Bstroke%3A%23245276%3Bstroke-width%3A3%3Bstroke-linecap%3Around%3Bstroke-linejoin%3Around%3B%7D.art-line-dark%7Bfill%3Anone%3Bstroke%3A%23173252%3Bstroke-width%3A3%3Bstroke-linecap%3Around%3Bstroke-linejoin%3Around%3B%7D.sound-ring%7Bfill%3Anone%3Bstroke%3Argba%2836%2C125%2C177%2C0.38%29%3Bstroke-width%3A2%3B%7D%3C/style%3E%20%3Ccircle%20class%3D%22art-bg%22%20cx%3D%22222%22%20cy%3D%2294%22%20r%3D%2288%22/%3E%3Ccircle%20class%3D%22sound-ring%22%20cx%3D%22210%22%20cy%3D%22100%22%20r%3D%2247%22/%3E%20%3Cpath%20class%3D%22art-line%22%20d%3D%22M55%2051v17m-9-8h18%22/%3E%3Cpath%20class%3D%22art-line%22%20d%3D%22M287%2040v14m-7-7h14%22/%3E%3Cpath%20class%3D%22art-line%22%20d%3D%22M279%20133v11m-6-5h12%22/%3E%20%3Cg%20class%3D%22hero-main%22%3E%20%3Cellipse%20class%3D%22art-yellow%22%20cx%3D%22211%22%20cy%3D%2284%22%20rx%3D%2245%22%20ry%3D%2212%22%20transform%3D%22rotate%28-12%20211%2084%29%22/%3E%3Ccircle%20class%3D%22art-pink%22%20cx%3D%22211%22%20cy%3D%2284%22%20r%3D%2229%22/%3E%3Cellipse%20class%3D%22art-cream%22%20cx%3D%22211%22%20cy%3D%2284%22%20rx%3D%2243%22%20ry%3D%229%22%20transform%3D%22rotate%28-12%20211%2084%29%22/%3E%3Ccircle%20class%3D%22art-pink%22%20cx%3D%22211%22%20cy%3D%2284%22%20r%3D%2222%22/%3E%20%3Cpath%20class%3D%22art-line-dark%22%20d%3D%22M202%2086q9%208%2018%200%22/%3E%3Ccircle%20class%3D%22art-dark%22%20cx%3D%22204%22%20cy%3D%2278%22%20r%3D%222.5%22/%3E%3Ccircle%20class%3D%22art-dark%22%20cx%3D%22218%22%20cy%3D%2276%22%20r%3D%222.5%22/%3E%20%3Cpath%20class%3D%22art-cream%22%20d%3D%22M91%2052c20%203%2029%2020%2022%2037-7%2016-26%2021-41%2012%2011-2%2018-10%2019-21%201-11-4-21-14-27z%22/%3E%20%3Cpath%20class%3D%22art-blue%22%20d%3D%22m88%20141%2035-19%209%2011-35%2018z%22/%3E%3Cpath%20class%3D%22art-white%22%20d%3D%22m119%20122%2016-30%2013%207-12%2031z%22/%3E%3Ccircle%20class%3D%22art-yellow%22%20cx%3D%22143%22%20cy%3D%2292%22%20r%3D%2211%22/%3E%3Cpath%20class%3D%22art-line%22%20d%3D%22M91%20153h76m-44-8%2017-50%22/%3E%20%3C/g%3E%20%3C/svg%3E"
  },
  "AI": {
    "className": "topic-ai",
    "label": "AI · 想一想",
    "dataUri": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20330%20190%22%3E%3Cstyle%3E.art-bg%7Bfill%3Argba%28255%2C255%2C255%2C0.72%29%3B%7D.art-white%7Bfill%3A%23fff9e8%3B%7D.art-cream%7Bfill%3A%23ffe3aa%3B%7D.art-dark%7Bfill%3A%23173252%3B%7D.art-blue%7Bfill%3A%2365d5e4%3B%7D.art-yellow%7Bfill%3A%23ffd15f%3B%7D.art-pink%7Bfill%3A%23ff9c91%3B%7D.art-green%7Bfill%3A%238bd59f%3B%7D.art-purple%7Bfill%3A%23bca8ff%3B%7D.art-line%7Bfill%3Anone%3Bstroke%3A%23245276%3Bstroke-width%3A3%3Bstroke-linecap%3Around%3Bstroke-linejoin%3Around%3B%7D.art-line-dark%7Bfill%3Anone%3Bstroke%3A%23173252%3Bstroke-width%3A3%3Bstroke-linecap%3Around%3Bstroke-linejoin%3Around%3B%7D.sound-ring%7Bfill%3Anone%3Bstroke%3Argba%2836%2C125%2C177%2C0.38%29%3Bstroke-width%3A2%3B%7D%3C/style%3E%20%3Ccircle%20class%3D%22art-bg%22%20cx%3D%22222%22%20cy%3D%2296%22%20r%3D%2287%22/%3E%3Ccircle%20class%3D%22sound-ring%22%20cx%3D%22208%22%20cy%3D%22105%22%20r%3D%2245%22/%3E%20%3Cpath%20class%3D%22art-line%22%20d%3D%22M65%2050v16m-8-8h16%22/%3E%3Cpath%20class%3D%22art-line%22%20d%3D%22M278%2042v15m-7-7h14%22/%3E%3Ccircle%20class%3D%22art-yellow%22%20cx%3D%22275%22%20cy%3D%2278%22%20r%3D%226%22/%3E%20%3Cg%20class%3D%22hero-main%22%3E%20%3Cpath%20class%3D%22art-line%22%20d%3D%22M158%2069V48m0%200c0-10%2015-10%2015%200%22/%3E%3Ccircle%20class%3D%22art-yellow%22%20cx%3D%22158%22%20cy%3D%2240%22%20r%3D%227%22/%3E%20%3Crect%20class%3D%22art-white%22%20x%3D%22117%22%20y%3D%2267%22%20width%3D%2282%22%20height%3D%2261%22%20rx%3D%2220%22/%3E%3Crect%20class%3D%22art-blue%22%20x%3D%22129%22%20y%3D%2278%22%20width%3D%2258%22%20height%3D%2235%22%20rx%3D%2213%22/%3E%20%3Ccircle%20class%3D%22art-dark%22%20cx%3D%22148%22%20cy%3D%2294%22%20r%3D%226%22/%3E%3Ccircle%20class%3D%22art-dark%22%20cx%3D%22169%22%20cy%3D%2294%22%20r%3D%226%22/%3E%3Cpath%20class%3D%22art-line-dark%22%20d%3D%22M148%20104q11%208%2022%200%22/%3E%20%3Cpath%20class%3D%22art-pink%22%20d%3D%22M117%2083%2099%2092l18%2010zm82%200%2018%209-18%2010z%22/%3E%3Crect%20class%3D%22art-cream%22%20x%3D%22137%22%20y%3D%22127%22%20width%3D%2217%22%20height%3D%2222%22%20rx%3D%228%22/%3E%3Crect%20class%3D%22art-cream%22%20x%3D%22163%22%20y%3D%22127%22%20width%3D%2217%22%20height%3D%2222%22%20rx%3D%228%22/%3E%20%3Cpath%20class%3D%22art-line%22%20d%3D%22M108%20147h84%22/%3E%3Cpath%20class%3D%22art-line%22%20d%3D%22M221%2070q21-20%2037-3%22/%3E%3Cpath%20class%3D%22art-line%22%20d%3D%22M232%2053l11%2014%2013-14%22/%3E%20%3C/g%3E%20%3C/svg%3E"
  },
  "科技": {
    "className": "topic-tech",
    "label": "科技 · 发明",
    "dataUri": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20330%20190%22%3E%3Cstyle%3E.art-bg%7Bfill%3Argba%28255%2C255%2C255%2C0.72%29%3B%7D.art-white%7Bfill%3A%23fff9e8%3B%7D.art-cream%7Bfill%3A%23ffe3aa%3B%7D.art-dark%7Bfill%3A%23173252%3B%7D.art-blue%7Bfill%3A%2365d5e4%3B%7D.art-yellow%7Bfill%3A%23ffd15f%3B%7D.art-pink%7Bfill%3A%23ff9c91%3B%7D.art-green%7Bfill%3A%238bd59f%3B%7D.art-purple%7Bfill%3A%23bca8ff%3B%7D.art-line%7Bfill%3Anone%3Bstroke%3A%23245276%3Bstroke-width%3A3%3Bstroke-linecap%3Around%3Bstroke-linejoin%3Around%3B%7D.art-line-dark%7Bfill%3Anone%3Bstroke%3A%23173252%3Bstroke-width%3A3%3Bstroke-linecap%3Around%3Bstroke-linejoin%3Around%3B%7D.sound-ring%7Bfill%3Anone%3Bstroke%3Argba%2836%2C125%2C177%2C0.38%29%3Bstroke-width%3A2%3B%7D%3C/style%3E%20%3Ccircle%20class%3D%22art-bg%22%20cx%3D%22224%22%20cy%3D%2295%22%20r%3D%2288%22/%3E%3Ccircle%20class%3D%22sound-ring%22%20cx%3D%22207%22%20cy%3D%22106%22%20r%3D%2247%22/%3E%20%3Cpath%20class%3D%22art-line%22%20d%3D%22M55%2056v16m-8-8h16%22/%3E%3Cpath%20class%3D%22art-line%22%20d%3D%22M285%2052l6%2012%2012%206-12%206-6%2013-6-13-12-6%2012-6z%22/%3E%20%3Cg%20class%3D%22hero-main%22%3E%20%3Crect%20class%3D%22art-yellow%22%20x%3D%22101%22%20y%3D%2261%22%20width%3D%2273%22%20height%3D%2273%22%20rx%3D%2213%22/%3E%3Crect%20class%3D%22art-blue%22%20x%3D%22114%22%20y%3D%2274%22%20width%3D%2247%22%20height%3D%2247%22%20rx%3D%228%22/%3E%3Ccircle%20class%3D%22art-dark%22%20cx%3D%22138%22%20cy%3D%2298%22%20r%3D%2210%22/%3E%3Cpath%20class%3D%22art-line%22%20d%3D%22M138%2085v26m-13-13h26%22/%3E%20%3Cpath%20class%3D%22art-line%22%20d%3D%22M110%2052v10m18-10v10m19-10v10m18-10v10m-65%2082v10m18-10v10m19-10v10m18-10v10M91%2073h10m-10%2020h10m-10%2020h10m73-40h10m-10%2020h10m-10%2020h10%22/%3E%20%3Cpath%20class%3D%22art-pink%22%20d%3D%22M187%20121h61l14%2018h-91z%22/%3E%3Cpath%20class%3D%22art-white%22%20d%3D%22M199%20104h35l14%2017h-50z%22/%3E%3Ccircle%20class%3D%22art-dark%22%20cx%3D%22204%22%20cy%3D%22140%22%20r%3D%227%22/%3E%3Ccircle%20class%3D%22art-dark%22%20cx%3D%22247%22%20cy%3D%22140%22%20r%3D%227%22/%3E%20%3Cpath%20d%3D%22m276%2091%2011%2010-11%2010%2011%2010-11%2010%22%20fill%3D%22none%22%20stroke%3D%22%23ffd15f%22%20stroke-width%3D%226%22/%3E%20%3C/g%3E%20%3C/svg%3E"
  },
  "金融": {
    "className": "topic-finance",
    "label": "金融 · 小计划",
    "dataUri": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20330%20190%22%3E%3Cstyle%3E.art-bg%7Bfill%3Argba%28255%2C255%2C255%2C0.72%29%3B%7D.art-white%7Bfill%3A%23fff9e8%3B%7D.art-cream%7Bfill%3A%23ffe3aa%3B%7D.art-dark%7Bfill%3A%23173252%3B%7D.art-blue%7Bfill%3A%2365d5e4%3B%7D.art-yellow%7Bfill%3A%23ffd15f%3B%7D.art-pink%7Bfill%3A%23ff9c91%3B%7D.art-green%7Bfill%3A%238bd59f%3B%7D.art-purple%7Bfill%3A%23bca8ff%3B%7D.art-line%7Bfill%3Anone%3Bstroke%3A%23245276%3Bstroke-width%3A3%3Bstroke-linecap%3Around%3Bstroke-linejoin%3Around%3B%7D.art-line-dark%7Bfill%3Anone%3Bstroke%3A%23173252%3Bstroke-width%3A3%3Bstroke-linecap%3Around%3Bstroke-linejoin%3Around%3B%7D.sound-ring%7Bfill%3Anone%3Bstroke%3Argba%2836%2C125%2C177%2C0.38%29%3Bstroke-width%3A2%3B%7D%3C/style%3E%20%3Ccircle%20class%3D%22art-bg%22%20cx%3D%22222%22%20cy%3D%2295%22%20r%3D%2288%22/%3E%3Ccircle%20class%3D%22sound-ring%22%20cx%3D%22207%22%20cy%3D%22108%22%20r%3D%2246%22/%3E%20%3Cpath%20class%3D%22art-line%22%20d%3D%22M64%2047v16m-8-8h16%22/%3E%3Cpath%20class%3D%22art-line%22%20d%3D%22M282%2045v15m-7-7h14%22/%3E%20%3Cg%20class%3D%22hero-main%22%3E%20%3Cpath%20class%3D%22art-green%22%20d%3D%22M137%2054c-2-18%2017-25%2022-8%2011-15%2028-3%2019%2011-11%2011-28%2010-41-3z%22/%3E%20%3Cellipse%20class%3D%22art-pink%22%20cx%3D%22135%22%20cy%3D%22111%22%20rx%3D%2254%22%20ry%3D%2238%22/%3E%3Ccircle%20class%3D%22art-pink%22%20cx%3D%22181%22%20cy%3D%2299%22%20r%3D%2221%22/%3E%3Cellipse%20class%3D%22art-dark%22%20cx%3D%22188%22%20cy%3D%2296%22%20rx%3D%223%22%20ry%3D%225%22/%3E%3Ccircle%20class%3D%22art-dark%22%20cx%3D%22176%22%20cy%3D%2291%22%20r%3D%223%22/%3E%3Cpath%20class%3D%22art-line-dark%22%20d%3D%22M174%20105q8%207%2015%200%22/%3E%3Cpath%20class%3D%22art-line-dark%22%20d%3D%22M104%20143v12m49-12v12m-34-68h20%22/%3E%3Cellipse%20class%3D%22art-cream%22%20cx%3D%22120%22%20cy%3D%2289%22%20rx%3D%2210%22%20ry%3D%224%22/%3E%20%3Crect%20class%3D%22art-yellow%22%20x%3D%22205%22%20y%3D%22121%22%20width%3D%2266%22%20height%3D%2233%22%20rx%3D%227%22/%3E%3Cpath%20class%3D%22art-line-dark%22%20d%3D%22M205%20130h66%22/%3E%3Ccircle%20class%3D%22art-cream%22%20cx%3D%22238%22%20cy%3D%22137%22%20r%3D%228%22/%3E%3Ccircle%20class%3D%22art-yellow%22%20cx%3D%22245%22%20cy%3D%22105%22%20r%3D%2213%22/%3E%3Ccircle%20class%3D%22art-cream%22%20cx%3D%22265%22%20cy%3D%22112%22%20r%3D%2211%22/%3E%20%3C/g%3E%20%3C/svg%3E"
  },
  "地理": {
    "className": "topic-geography",
    "label": "地理 · 去旅行",
    "dataUri": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20330%20190%22%3E%3Cstyle%3E.art-bg%7Bfill%3Argba%28255%2C255%2C255%2C0.72%29%3B%7D.art-white%7Bfill%3A%23fff9e8%3B%7D.art-cream%7Bfill%3A%23ffe3aa%3B%7D.art-dark%7Bfill%3A%23173252%3B%7D.art-blue%7Bfill%3A%2365d5e4%3B%7D.art-yellow%7Bfill%3A%23ffd15f%3B%7D.art-pink%7Bfill%3A%23ff9c91%3B%7D.art-green%7Bfill%3A%238bd59f%3B%7D.art-purple%7Bfill%3A%23bca8ff%3B%7D.art-line%7Bfill%3Anone%3Bstroke%3A%23245276%3Bstroke-width%3A3%3Bstroke-linecap%3Around%3Bstroke-linejoin%3Around%3B%7D.art-line-dark%7Bfill%3Anone%3Bstroke%3A%23173252%3Bstroke-width%3A3%3Bstroke-linecap%3Around%3Bstroke-linejoin%3Around%3B%7D.sound-ring%7Bfill%3Anone%3Bstroke%3Argba%2836%2C125%2C177%2C0.38%29%3Bstroke-width%3A2%3B%7D%3C/style%3E%20%3Ccircle%20class%3D%22art-bg%22%20cx%3D%22221%22%20cy%3D%2296%22%20r%3D%2288%22/%3E%3Ccircle%20class%3D%22sound-ring%22%20cx%3D%22207%22%20cy%3D%22105%22%20r%3D%2247%22/%3E%20%3Cpath%20class%3D%22art-line%22%20d%3D%22M59%2045v16m-8-8h16%22/%3E%3Cpath%20class%3D%22art-white%22%20d%3D%22M270%2057q13-14%2027%200%2015-4%2020%2010h-55q-3-10%208-10z%22/%3E%20%3Cg%20class%3D%22hero-main%22%3E%20%3Ccircle%20class%3D%22art-blue%22%20cx%3D%22145%22%20cy%3D%22100%22%20r%3D%2245%22/%3E%3Cpath%20class%3D%22art-green%22%20d%3D%22M106%2088q15-19%2029-4%2013%2014%2027%203%2012-10%2025%203l3%2018q-21%2017-39%2014-22-4-45%206z%22/%3E%3Cpath%20class%3D%22art-white%22%20d%3D%22m115%2093%2017-20%2015%2020%2012-13%2020%2024h-64z%22/%3E%20%3Ccircle%20class%3D%22art-cream%22%20cx%3D%22244%22%20cy%3D%22114%22%20r%3D%2227%22/%3E%3Cpath%20class%3D%22art-pink%22%20d%3D%22m244%2091%206%2017%2017%206-17%206-6%2018-6-18-17-6%2017-6z%22/%3E%3Cpath%20class%3D%22art-line%22%20d%3D%22M244%2087v-9m0%2063v9m-31-32h-9m71%200h9%22/%3E%20%3Cpath%20class%3D%22art-line%22%20d%3D%22M120%20157h110%22/%3E%20%3C/g%3E%20%3C/svg%3E"
  },
  "发明": {
    "className": "topic-invention",
    "label": "发明 · 好点子",
    "dataUri": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20330%20190%22%3E%3Cstyle%3E.art-bg%7Bfill%3Argba%28255%2C255%2C255%2C0.72%29%3B%7D.art-white%7Bfill%3A%23fff9e8%3B%7D.art-cream%7Bfill%3A%23ffe3aa%3B%7D.art-dark%7Bfill%3A%23173252%3B%7D.art-blue%7Bfill%3A%2365d5e4%3B%7D.art-yellow%7Bfill%3A%23ffd15f%3B%7D.art-pink%7Bfill%3A%23ff9c91%3B%7D.art-green%7Bfill%3A%238bd59f%3B%7D.art-purple%7Bfill%3A%23bca8ff%3B%7D.art-line%7Bfill%3Anone%3Bstroke%3A%23245276%3Bstroke-width%3A3%3Bstroke-linecap%3Around%3Bstroke-linejoin%3Around%3B%7D.art-line-dark%7Bfill%3Anone%3Bstroke%3A%23173252%3Bstroke-width%3A3%3Bstroke-linecap%3Around%3Bstroke-linejoin%3Around%3B%7D.sound-ring%7Bfill%3Anone%3Bstroke%3Argba%2836%2C125%2C177%2C0.38%29%3Bstroke-width%3A2%3B%7D%3C/style%3E%20%3Ccircle%20class%3D%22art-bg%22%20cx%3D%22220%22%20cy%3D%2296%22%20r%3D%2288%22/%3E%3Ccircle%20class%3D%22sound-ring%22%20cx%3D%22207%22%20cy%3D%22106%22%20r%3D%2246%22/%3E%20%3Cpath%20class%3D%22art-line%22%20d%3D%22M59%2048v16m-8-8h16%22/%3E%3Cpath%20class%3D%22art-line%22%20d%3D%22M288%2050l4%209%209%204-9%204-4%209-4-9-9-4%209-4z%22/%3E%20%3Cg%20class%3D%22hero-main%22%3E%20%3Cpath%20class%3D%22art-yellow%22%20d%3D%22M135%2053c-31%200-48%2034-32%2059%207%2011%2018%2016%2019%2028h28c1-12%2013-17%2019-28%2016-25-1-59-34-59z%22/%3E%3Cpath%20class%3D%22art-line-dark%22%20d%3D%22M124%20142h26m-22%208h18%22/%3E%20%3Ccircle%20class%3D%22art-dark%22%20cx%3D%22125%22%20cy%3D%2288%22%20r%3D%224%22/%3E%3Ccircle%20class%3D%22art-dark%22%20cx%3D%22145%22%20cy%3D%2288%22%20r%3D%224%22/%3E%3Cpath%20class%3D%22art-line-dark%22%20d%3D%22M126%20102q9%209%2018%200%22/%3E%20%3Cpath%20class%3D%22art-line-dark%22%20d%3D%22M110%2080q-11-11-17-20m54%2018q12-12%2018-25%22/%3E%20%3Ccircle%20class%3D%22art-blue%22%20cx%3D%22226%22%20cy%3D%22126%22%20r%3D%2224%22/%3E%3Ccircle%20class%3D%22art-dark%22%20cx%3D%22226%22%20cy%3D%22126%22%20r%3D%229%22/%3E%3Cpath%20class%3D%22art-line%22%20d%3D%22M226%2091v12m0%2046v12m-35-35h12m46%200h12%22/%3E%20%3Cpath%20class%3D%22art-pink%22%20d%3D%22m281%2072%208%2025-14-8-8%2014-1-26z%22/%3E%3Cpath%20class%3D%22art-line%22%20d%3D%22M268%2063l-19%2029%22/%3E%20%3C/g%3E%20%3C/svg%3E"
  },
  "生物": {
    "className": "topic-biology",
    "label": "生物 · 生命圈",
    "dataUri": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20330%20190%22%3E%3Cstyle%3E.art-bg%7Bfill%3Argba%28255%2C255%2C255%2C0.72%29%3B%7D.art-white%7Bfill%3A%23fff9e8%3B%7D.art-cream%7Bfill%3A%23ffe3aa%3B%7D.art-dark%7Bfill%3A%23173252%3B%7D.art-blue%7Bfill%3A%2365d5e4%3B%7D.art-yellow%7Bfill%3A%23ffd15f%3B%7D.art-pink%7Bfill%3A%23ff9c91%3B%7D.art-green%7Bfill%3A%238bd59f%3B%7D.art-purple%7Bfill%3A%23bca8ff%3B%7D.art-line%7Bfill%3Anone%3Bstroke%3A%23245276%3Bstroke-width%3A3%3Bstroke-linecap%3Around%3Bstroke-linejoin%3Around%3B%7D.art-line-dark%7Bfill%3Anone%3Bstroke%3A%23173252%3Bstroke-width%3A3%3Bstroke-linecap%3Around%3Bstroke-linejoin%3Around%3B%7D.sound-ring%7Bfill%3Anone%3Bstroke%3Argba%2836%2C125%2C177%2C0.38%29%3Bstroke-width%3A2%3B%7D%3C/style%3E%20%3Ccircle%20class%3D%22art-bg%22%20cx%3D%22223%22%20cy%3D%2296%22%20r%3D%2288%22/%3E%3Ccircle%20class%3D%22sound-ring%22%20cx%3D%22207%22%20cy%3D%22107%22%20r%3D%2246%22/%3E%20%3Cpath%20class%3D%22art-line%22%20d%3D%22M58%2052v16m-8-8h16%22/%3E%3Ccircle%20class%3D%22art-yellow%22%20cx%3D%22283%22%20cy%3D%2257%22%20r%3D%226%22/%3E%20%3Cg%20class%3D%22hero-main%22%3E%20%3Cpath%20class%3D%22art-blue%22%20d%3D%22M77%20113c18-30%2066-31%2091-6%2013-2%2028%204%2032%2015-13%204-24%203-34-2-20%2028-69%2024-89-7z%22/%3E%3Cpath%20class%3D%22art-line-dark%22%20d%3D%22M94%20119q9%207%2018%200m44-5q11%200%2017%206%22/%3E%3Ccircle%20class%3D%22art-dark%22%20cx%3D%2299%22%20cy%3D%22110%22%20r%3D%223%22/%3E%3Cpath%20class%3D%22art-white%22%20d%3D%22M78%20113%2058%2096l6%2027z%22/%3E%20%3Cpath%20class%3D%22art-line%22%20d%3D%22M211%2061c-26%2014-26%2030%200%2044s26%2030%200%2044m0-88c26%2014%2026%2030%200%2044s-26%2030%200%2044M197%2075h28m-28%2030h28m-28%2029h28%22/%3E%20%3Cpath%20class%3D%22art-green%22%20d%3D%22M258%20140c1-21%2015-35%2034-38-2%2020-12%2035-34%2038z%22/%3E%3Cpath%20class%3D%22art-line%22%20d%3D%22M259%20139%20286%20107%22/%3E%20%3C/g%3E%20%3C/svg%3E"
  },
  "大自然": {
    "className": "topic-nature",
    "label": "大自然 · 去看看",
    "dataUri": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20330%20190%22%3E%3Cstyle%3E.art-bg%7Bfill%3Argba%28255%2C255%2C255%2C0.72%29%3B%7D.art-white%7Bfill%3A%23fff9e8%3B%7D.art-cream%7Bfill%3A%23ffe3aa%3B%7D.art-dark%7Bfill%3A%23173252%3B%7D.art-blue%7Bfill%3A%2365d5e4%3B%7D.art-yellow%7Bfill%3A%23ffd15f%3B%7D.art-pink%7Bfill%3A%23ff9c91%3B%7D.art-green%7Bfill%3A%238bd59f%3B%7D.art-purple%7Bfill%3A%23bca8ff%3B%7D.art-line%7Bfill%3Anone%3Bstroke%3A%23245276%3Bstroke-width%3A3%3Bstroke-linecap%3Around%3Bstroke-linejoin%3Around%3B%7D.art-line-dark%7Bfill%3Anone%3Bstroke%3A%23173252%3Bstroke-width%3A3%3Bstroke-linecap%3Around%3Bstroke-linejoin%3Around%3B%7D.sound-ring%7Bfill%3Anone%3Bstroke%3Argba%2836%2C125%2C177%2C0.38%29%3Bstroke-width%3A2%3B%7D%3C/style%3E%20%3Ccircle%20class%3D%22art-bg%22%20cx%3D%22220%22%20cy%3D%2297%22%20r%3D%2288%22/%3E%3Ccircle%20class%3D%22sound-ring%22%20cx%3D%22207%22%20cy%3D%22107%22%20r%3D%2246%22/%3E%20%3Cg%20class%3D%22hero-main%22%3E%20%3Ccircle%20class%3D%22art-yellow%22%20cx%3D%22101%22%20cy%3D%2262%22%20r%3D%2222%22/%3E%3Cpath%20d%3D%22M60%2096a53%2053%200%200%201%20106%200%22%20fill%3D%22none%22%20stroke%3D%22%23ff9c91%22%20stroke-width%3D%227%22/%3E%3Cpath%20d%3D%22M69%2096a44%2044%200%200%201%2088%200%22%20fill%3D%22none%22%20stroke%3D%22%23ffd15f%22%20stroke-width%3D%227%22/%3E%3Cpath%20d%3D%22M79%2096a34%2034%200%200%201%2068%200%22%20fill%3D%22none%22%20stroke%3D%22%238bd59f%22%20stroke-width%3D%227%22/%3E%20%3Cpath%20class%3D%22art-green%22%20d%3D%22M67%20153V111l23-33%2018%2033%2020-48%2028%2048v42z%22/%3E%3Cpath%20class%3D%22art-dark%22%20d%3D%22M88%20152v-29h14v29m31%200v-35h15v35z%22/%3E%20%3Cpath%20class%3D%22art-blue%22%20d%3D%22M211%2076q8%2013%200%2025m18-25q8%2013%200%2025m18-25q8%2013%200%2025%22/%3E%3Cpath%20class%3D%22art-line%22%20d%3D%22M208%2072v-12m20%2012V57m20%2015V60%22/%3E%20%3Cpath%20class%3D%22art-pink%22%20d%3D%22M277%20127q-13-18-25%200%2012%200%2025%200%2012-18%2025%200-13%2013-25%200z%22/%3E%3Ccircle%20class%3D%22art-yellow%22%20cx%3D%22277%22%20cy%3D%22127%22%20r%3D%224%22/%3E%3Cpath%20class%3D%22art-line%22%20d%3D%22M277%20131v17%22/%3E%20%3C/g%3E%3Cpath%20class%3D%22art-line%22%20d%3D%22M287%2096v14m-7-7h14%22/%3E%20%3C/svg%3E"
  },
  "简单政治": {
    "className": "topic-civics",
    "label": "社区 · 一起做",
    "dataUri": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20330%20190%22%3E%3Cstyle%3E.art-bg%7Bfill%3Argba%28255%2C255%2C255%2C0.72%29%3B%7D.art-white%7Bfill%3A%23fff9e8%3B%7D.art-cream%7Bfill%3A%23ffe3aa%3B%7D.art-dark%7Bfill%3A%23173252%3B%7D.art-blue%7Bfill%3A%2365d5e4%3B%7D.art-yellow%7Bfill%3A%23ffd15f%3B%7D.art-pink%7Bfill%3A%23ff9c91%3B%7D.art-green%7Bfill%3A%238bd59f%3B%7D.art-purple%7Bfill%3A%23bca8ff%3B%7D.art-line%7Bfill%3Anone%3Bstroke%3A%23245276%3Bstroke-width%3A3%3Bstroke-linecap%3Around%3Bstroke-linejoin%3Around%3B%7D.art-line-dark%7Bfill%3Anone%3Bstroke%3A%23173252%3Bstroke-width%3A3%3Bstroke-linecap%3Around%3Bstroke-linejoin%3Around%3B%7D.sound-ring%7Bfill%3Anone%3Bstroke%3Argba%2836%2C125%2C177%2C0.38%29%3Bstroke-width%3A2%3B%7D%3C/style%3E%20%3Ccircle%20class%3D%22art-bg%22%20cx%3D%22223%22%20cy%3D%2296%22%20r%3D%2288%22/%3E%3Ccircle%20class%3D%22sound-ring%22%20cx%3D%22207%22%20cy%3D%22107%22%20r%3D%2246%22/%3E%20%3Cpath%20class%3D%22art-line%22%20d%3D%22M58%2051v16m-8-8h16%22/%3E%3Cpath%20class%3D%22art-white%22%20d%3D%22M275%2057q14-13%2027%200%2014-4%2018%2010h-54q-3-10%209-10z%22/%3E%20%3Cg%20class%3D%22hero-main%22%3E%20%3Cpath%20class%3D%22art-cream%22%20d%3D%22m104%2083%2042-29%2042%2029z%22/%3E%3Cpath%20class%3D%22art-white%22%20d%3D%22M112%2083h68v56h-68z%22/%3E%3Cpath%20class%3D%22art-blue%22%20d%3D%22M121%2094h12v30h-12zm23%200h12v30h-12zm23%200h12v30h-12z%22/%3E%3Cpath%20class%3D%22art-pink%22%20d%3D%22M105%20139h84v11h-84z%22/%3E%3Ccircle%20class%3D%22art-yellow%22%20cx%3D%22146%22%20cy%3D%2266%22%20r%3D%227%22/%3E%20%3Cpath%20class%3D%22art-line%22%20d%3D%22M72%20149q23-25%2045%200m-45%200h45m83%200q23-25%2046%200m-46%200h46%22/%3E%20%3Cpath%20class%3D%22art-blue%22%20d%3D%22M246%2066q24%204%2031%2024-22%203-35-12z%22/%3E%3Cpath%20class%3D%22art-white%22%20d%3D%22M244%2069q-9-15-22-4%2011%209%2025%209z%22/%3E%3Ccircle%20class%3D%22art-dark%22%20cx%3D%22247%22%20cy%3D%2272%22%20r%3D%222%22/%3E%20%3Cpath%20class%3D%22art-line%22%20d%3D%22M236%2092q15%2015%2031%201%22/%3E%20%3C/g%3E%20%3C/svg%3E"
  }
};

const BUNDLED_STORIES = [
  {
    "id": "daily-20270102-a4a07b205c",
    "topic": "科学",
    "title": "气候变化如何使向世界上一些最贫困人口提供贷款变得更加复杂",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-climate-complicating-world-poorest.html",
    "date": "2027-01-02",
    "publishedDate": "2027-01-02",
    "lengthCategory": "medium",
    "durationSec": 81,
    "script": "今天我们来聊一个既有趣又可以跟家人一起讨论的科学新发现。今天我们要深入聊聊来自Phys.org Earth的一篇特别报道：气候变化如何使向世界上一些最贫困人口提供贷款变得更加复杂。故事要从研究人员观察到的具体线索说起：从更严重的洪水和野火到加剧的热浪和更长时间的干旱，气候变化使人们更难保护家园和谋生。把这条线索放到整个科学的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？你看，无论是大实验还是小观察，只要多问一句“为什么会这样”，平平无奇的生活角落也会变成你的科学实验室。今天听到的小原理，晚上吃饭时可以考考爸爸妈妈哦！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270102-a4a07b205c.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270102-a4a07b205c.mp3"
    }
  },
  {
    "id": "daily-20270102-1c40985d05",
    "topic": "科学",
    "title": "科学家发现“永久化学物质”隐藏的弱点",
    "source": "ScienceDaily Earth & Climate",
    "url": "https://www.sciencedaily.com/releases/2026/12/261218015830.htm",
    "date": "2027-01-02",
    "publishedDate": "2027-01-02",
    "lengthCategory": "short",
    "durationSec": 64,
    "script": "如果把日常习以为常的现象放到放大镜下，你会发现一个好玩的科学问题。最近，ScienceDaily Earth & Climate报道了一条关于“科学家发现“永久化学物质”隐藏的弱点”的新进展。具体是怎么回事呢？原来，科学家们捕捉到了以前难以捉摸的化学反应，揭示了“永久化学物质”如何在极热下分解。这一发现可以找到更有效的方法来破坏 PFAS，同时减少有害副产品、能源消耗和处理成本。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？你看，无论是大实验还是小观察，只要多问一句“为什么会这样”，平平无奇的生活角落也会变成你的科学实验室。今天听到的小原理，晚上吃饭时可以考考爸爸妈妈哦！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270102-1c40985d05.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270102-1c40985d05.mp3"
    }
  },
  {
    "id": "daily-20270101-6ba41e5327",
    "topic": "科学",
    "title": "职业经理人担任 CEO 的企业更可能降低薪水",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86311",
    "date": "2027-01-01",
    "publishedDate": "2027-01-01",
    "lengthCategory": "short",
    "durationSec": 54,
    "script": "今天我们来聊一个既有趣又可以跟家人一起讨论的科学新发现。根据Solidot 奇客科学的最新分享，职业经理人担任 CEO 的企业更可能降低薪水。马里兰大学研究人员分析美国和丹麦的数据后发现，相比非商科背景，有商科学位的 CEO 更可能降低工资水平和劳动收入份额。在美国，在聘请商科背景管理者五年内，工资水平下降 6%，劳动收入份额下降 5 个百分点；在丹麦，两项指标分别下降了 3% 和 3 个百分点。为什么这件事值得我们留意呢？因为它展示了科学领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270101-6ba41e5327.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270101-6ba41e5327.mp3"
    }
  },
  {
    "id": "daily-20270101-0afd2afe5e",
    "topic": "科学",
    "title": "太阳系之外的一颗行星可能会像地球的北极光一样发光",
    "source": "Science News Explores",
    "url": "https://www.snexplores.org/article/radio-waves-exoplanet-aurora-glow",
    "date": "2027-01-01",
    "publishedDate": "2027-01-01",
    "lengthCategory": "short",
    "durationSec": 34,
    "script": "在奇妙的科学世界里，往往藏着让人意想不到的真相。根据Science News Explores的最新分享，太阳系之外的一颗行星可能会像地球的北极光一样发光。来自遥远气态巨行星的无线电波可能暗示着它的极光及其背后的超强磁场。为什么这件事值得我们留意呢？因为它展示了科学领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270101-0afd2afe5e.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270101-0afd2afe5e.mp3"
    }
  },
  {
    "id": "daily-20261231-ca3ad27f19",
    "topic": "科学",
    "title": "火星上的生命可能隐藏在地表以下几毫米处",
    "source": "ScienceDaily Plants & Animals",
    "url": "https://www.sciencedaily.com/releases/2026/12/261230080907.htm",
    "date": "2026-12-31",
    "publishedDate": "2026-12-31",
    "lengthCategory": "short",
    "durationSec": 65,
    "script": "如果把日常习以为常的现象放到放大镜下，你会发现一个好玩的科学问题。最近，ScienceDaily Plants & Animals报道了一条关于“火星上的生命可能隐藏在地表以下几毫米处”的新进展。具体是怎么回事呢？原来，火星上的生命可能隐藏在地表以下几毫米处，从空气中吸取水分，并在几乎整个火星年中保持休眠状态。科学家们概述了五种非凡的生存策略，可以帮助指导寻找活的火星微生物。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？科学最迷人的地方，就是不把任何现象当成理所当然。下次在厨房、操场或雨后的路边看到奇怪的现象，不妨先提出一个猜想，再像科学家一样找证据验证它。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261231-ca3ad27f19.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261231-ca3ad27f19.mp3"
    }
  },
  {
    "id": "daily-20261231-a43d9ad39f",
    "topic": "科学",
    "title": "新年决心真的有效吗？科学家给出了令人惊讶的答案",
    "source": "ScienceDaily All",
    "url": "https://www.sciencedaily.com/releases/2026/12/261230080910.htm",
    "date": "2026-12-31",
    "publishedDate": "2026-12-31",
    "lengthCategory": "short",
    "durationSec": 48,
    "script": "如果把日常习以为常的现象放到放大镜下，你会发现一个好玩的科学问题。根据ScienceDaily All的最新分享，新年决心真的有效吗？科学家给出了令人惊讶的答案。在一项为期一年的研究中，近十分之六的人仍然坚持他们的新年决心，挑战了大多数人不可避免地会失败的普遍看法。令人惊讶的是，传统的目标设定建议几乎没有什么作用，这表明更灵活、更长期的方法可能值得考虑。为什么这件事值得我们留意呢？因为它展示了科学领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261231-a43d9ad39f.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261231-a43d9ad39f.mp3"
    }
  },
  {
    "id": "daily-20261230-108793dfa3",
    "topic": "科学",
    "title": "研究人员开发4D偏振全息术，重新定义纳米塑料的生态风险评估",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-4d-polarization-holography-redefining-ecological.html",
    "date": "2026-12-30",
    "publishedDate": "2026-12-30",
    "lengthCategory": "short",
    "durationSec": 70,
    "script": "在奇妙的科学世界里，往往藏着让人意想不到的真相。最近，Phys.org Biology报道了一条关于“研究人员开发4D偏振全息术，重新定义纳米塑料的生态风险评估”的新进展。具体是怎么回事呢？原来，香港大学（HKU）工程学院电机及计算机工程系教授Edmund Lam领导的研究团队开发出偏光全息成像显微镜（PHIM），这是一个四维（4D）成像平台，重新定义了如何评估纳米塑料的生态风险。研究结果发表在《高级科学》杂志上。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？你看，无论是大实验还是小观察，只要多问一句“为什么会这样”，平平无奇的生活角落也会变成你的科学实验室。今天听到的小原理，晚上吃饭时可以考考爸爸妈妈哦！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261230-108793dfa3.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261230-108793dfa3.mp3"
    }
  },
  {
    "id": "daily-20261230-9dbf9ecb5c",
    "topic": "科学",
    "title": "2027 年倒计时：三",
    "source": "NASA Earth Observatory",
    "url": "https://science.nasa.gov/earth/earth-observatory/counting-down-to-2027-three/",
    "date": "2026-12-30",
    "publishedDate": "2026-12-30",
    "lengthCategory": "medium",
    "durationSec": 77,
    "script": "在奇妙的科学世界里，往往藏着让人意想不到的真相。今天我们要深入聊聊来自NASA Earth Observatory的一篇特别报道：2027 年倒计时：三。故事要从研究人员观察到的具体线索说起：冰岛瓦特纳冰川冰盖的边缘弯曲，就像 2014 年和 2015 年喷发的熔岩旁边的数字“3”。把这条线索放到整个科学的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？你看，无论是大实验还是小观察，只要多问一句“为什么会这样”，平平无奇的生活角落也会变成你的科学实验室。今天听到的小原理，晚上吃饭时可以考考爸爸妈妈哦！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261230-9dbf9ecb5c.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261230-9dbf9ecb5c.mp3"
    }
  },
  {
    "id": "daily-20270102-7571a7caf4",
    "topic": "航天",
    "title": "APOD – 2027 年 1 月 1 日：南方夏季天空地图集",
    "source": "Spaceflight News · NASA",
    "url": "https://science.nasa.gov/image-article/apod-2027-january-1-an-atlas-of-the-southern-summer-sky/",
    "date": "2027-01-02",
    "publishedDate": "2027-01-02",
    "lengthCategory": "short",
    "durationSec": 52,
    "script": "每一次火箭点火和探测器飞行背后，都藏着航天工程师的巧妙构思。根据Spaceflight News · NASA的最新分享，APOD – 2027 年 1 月 1 日：南方夏季天空地图集。APOD 科学 APOD APOD – 2027 年 1 月 1 日：今天的 APOD 档案提交内容 搜索 APOD 日历 RSS 教育 关于 讨论 APOD 天文学 每日图片 探索宇宙。每天都会展示我们迷人的宇宙的不同图像或照片，以及由专业天文学家撰写的简短说明。为什么这件事值得我们留意呢？因为它展示了航天领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270102-7571a7caf4.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270102-7571a7caf4.mp3"
    }
  },
  {
    "id": "daily-20270101-5c270a80ec",
    "topic": "航天",
    "title": "Artemis III SLS 短堆栈推出",
    "source": "NASA Image of the Day",
    "url": "https://www.nasa.gov/image-detail/artemis-iii-space-launch-system-short-stack-rollout/",
    "date": "2027-01-01",
    "publishedDate": "2027-01-01",
    "lengthCategory": "short",
    "durationSec": 63,
    "script": "每一次火箭点火和探测器飞行背后，都藏着航天工程师的巧妙构思。最近，NASA Image of the Day报道了一条关于“Artemis III SLS 短堆栈推出”的新进展。具体是怎么回事呢？原来，2026 年 12 月 28 日星期一，NASA 的阿耳忒弥斯 III SLS（太空发射系统）火箭在佛罗里达州 NASA 肯尼迪航天中心从运载器装配大楼推出至 39B 号发射场时，以短叠堆配置形式亮相。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？在太空探索中，没有任何一个细节是小事。从一颗螺丝钉到几万行导航代码，正是无数工程师的严谨配合，才让人类能够飞向月球与更远的星辰。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270101-5c270a80ec.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270101-5c270a80ec.mp3"
    }
  },
  {
    "id": "daily-20261231-434efb255f",
    "topic": "航天",
    "title": "APOD：2026 年 12 月 30 日——双子座流星雨即将迎来新年",
    "source": "Spaceflight News · NASA",
    "url": "https://science.nasa.gov/image-article/apod-2026-december-30-geminids-above-the-road-to-a-new-year/",
    "date": "2026-12-31",
    "publishedDate": "2026-12-31",
    "lengthCategory": "medium",
    "durationSec": 97,
    "script": "每一次火箭点火和探测器飞行背后，都藏着航天工程师的巧妙构思。今天我们要深入聊聊来自Spaceflight News · NASA的一篇特别报道：APOD：2026 年 12 月 30 日——双子座流星雨即将迎来新年。故事要从研究人员观察到的具体线索说起：APOD 科学 APOD APOD：2026 年 12 月 30 日 –… 今天的 APOD 存档提交内容 搜索 APOD 日历 RSS 教育 关于 讨论 APOD 天文学 每日图片 探索宇宙。每天都会展示我们迷人的宇宙的不同图像或照片，以及由专业天文学家撰写的简短说明。双子座流星雨上方。把这条线索放到整个航天的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？每一次航天任务的突破，都是把不可能变成可能的过程。也许十几年后，热爱科学的你也能参与设计飞向深空的下一代探测器！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261231-434efb255f.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261231-434efb255f.mp3"
    }
  },
  {
    "id": "daily-20261230-e58606f240",
    "topic": "航天",
    "title": "ISS 冷却回路 B 恢复运行",
    "source": "Spaceflight News · SpacePolicyOnline.com",
    "url": "https://spacepolicyonline.com/news/iss-cooling-loop-b-back-in-operation/",
    "date": "2026-12-30",
    "publishedDate": "2026-12-30",
    "lengthCategory": "short",
    "durationSec": 42,
    "script": "来自航天发射场与空间站的新消息，带我们看看人类是如何一步步走向太空的。根据Spaceflight News · SpacePolicyOnline.com的最新分享，ISS 冷却回路 B 恢复运行。今天完成第三次太空行走后，国际空间站的外部冷却回路 B 已完全恢复运行。NASA 的 Anil Menon 和加拿大航天局的 Joshua Kutryk 完成。为什么这件事值得我们留意呢？因为它展示了航天领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261230-e58606f240.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261230-e58606f240.mp3"
    }
  },
  {
    "id": "daily-20261229-7a31939b71",
    "topic": "航天",
    "title": "美国宇航局与阿耳忒弥斯协议合作伙伴为月球探索注入动力",
    "source": "Spaceflight News · NASA",
    "url": "https://www.nasa.gov/organizations/oiir/artemis-accords/nasa-artemis-accords-partners-build-momentum-for-lunar-exploration/",
    "date": "2026-12-29",
    "publishedDate": "2026-12-29",
    "lengthCategory": "medium",
    "durationSec": 96,
    "script": "每一次火箭点火和探测器飞行背后，都藏着航天工程师的巧妙构思。今天我们要深入聊聊来自Spaceflight News · NASA的一篇特别报道：美国宇航局与阿耳忒弥斯协议合作伙伴为月球探索注入动力。故事要从研究人员观察到的具体线索说起：进入 2027 年，NASA 将与世界上 40% 的国家通过《阿尔忒弥斯协议》与该机构合作，推进透明、和平、负责任和安全的太空探索。随着这一增长，1967 年《外层空间条约》缔约国中约三分之二的国家也签署了《阿耳忒弥斯协议》。创纪录的20个国家。把这条线索放到整个航天的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？在太空探索中，没有任何一个细节是小事。从一颗螺丝钉到几万行导航代码，正是无数工程师的严谨配合，才让人类能够飞向月球与更远的星辰。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261229-7a31939b71.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261229-7a31939b71.mp3"
    }
  },
  {
    "id": "daily-20261226-b380fd94a4",
    "topic": "航天",
    "title": "水色卫星眼旁遮普火灾",
    "source": "NASA Earth Observatory",
    "url": "https://science.nasa.gov/earth/earth-observatory/aqua-satellite-eyes-punjab-fires/",
    "date": "2026-12-26",
    "publishedDate": "2026-12-26",
    "lengthCategory": "short",
    "durationSec": 36,
    "script": "每一次火箭点火和探测器飞行背后，都藏着航天工程师的巧妙构思。根据NASA Earth Observatory的最新分享，水色卫星眼旁遮普火灾。这颗老化卫星不断变化的轨道让我们得以一睹印度北部下午晚些时候发生的农作物火灾的不同寻常的景象。为什么这件事值得我们留意呢？因为它展示了航天领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261226-b380fd94a4.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261226-b380fd94a4.mp3"
    }
  },
  {
    "id": "daily-20261225-8ce6807d7f",
    "topic": "航天",
    "title": "近地轨道的圣诞节",
    "source": "NASA Image of the Day",
    "url": "https://www.nasa.gov/image-detail/menon-beginning-to-look-like-christmas/",
    "date": "2026-12-25",
    "publishedDate": "2026-12-25",
    "lengthCategory": "short",
    "durationSec": 56,
    "script": "抬头望向星空，人类派出的航天器正在轨道和深空里执行新的任务。最近，NASA Image of the Day报道了一条关于“近地轨道的圣诞节”的新进展。具体是怎么回事呢？原来，NASA 宇航员阿尼尔·梅农 (Anil Menon) 于 2026 年 12 月 17 日在 X 上发布了这张图片，标题是“近地轨道开始看起来很像圣诞节......”。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？在太空探索中，没有任何一个细节是小事。从一颗螺丝钉到几万行导航代码，正是无数工程师的严谨配合，才让人类能够飞向月球与更远的星辰。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261225-8ce6807d7f.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261225-8ce6807d7f.mp3"
    }
  },
  {
    "id": "daily-20261224-c9a35f6dce",
    "topic": "航天",
    "title": "SpaceX 首次成功回收 Starship 的两级",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86235",
    "date": "2026-12-24",
    "publishedDate": "2026-12-24",
    "lengthCategory": "medium",
    "durationSec": 97,
    "script": "每一次火箭点火和探测器飞行背后，都藏着航天工程师的巧妙构思。最近，Solidot 奇客科学报道了一条关于“SpaceX 首次成功回收 Starship 的两级”的新进展。具体是怎么回事呢？原来，SpaceX 首次在单次任务中成功回收了 Starship 火箭的助推器和上面级。SpaceX 首先在火箭发射不到 7 分钟后捕获了助推器 Super Heavy booster，然后在发射 22 小时后捕获了上面级 Ship 43。Ship 43 在完成部署 24 颗 Starlink V3 卫星后继续在轨道上飞行了超过 22 小时，直到与发射基地 Starbase 对齐，然后启动 6 台 Raptor 引擎中的一台执行离轨点火重新进入大气层，之后它会调整方向飞往 Starbase，靠近目标之后会切换到垂直姿态，缓慢飞行到发射塔机械臂之间。Ship 43 悬停于空中时，机械臂会合拢将其接住，随后彻底关闭系统。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？在太空探索中，没有任何一个细节是小事。从一颗螺丝钉到几万行导航代码，正是无数工程师的严谨配合，才让人类能够飞向月球与更远的星辰。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261224-c9a35f6dce.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261224-c9a35f6dce.mp3"
    }
  },
  {
    "id": "daily-20270102-a4d44c972d",
    "topic": "太空",
    "title": "科学史上的今天（2004年）：星尘号太空探测器飞越维尔德2号彗星并从其彗发…",
    "source": "维基百科 · 科学史上的今天",
    "url": "https://en.wikipedia.org/wiki/Stardust_(spacecraft)",
    "date": "2027-01-02",
    "publishedDate": "2027-01-02",
    "lengthCategory": "short",
    "durationSec": 51,
    "script": "今天我们的太空望远镜对准了宇宙深处，去看看那里的星辰与行星。根据维基百科 · 科学史上的今天的最新分享，科学史上的今天（2004年）：星尘号太空探测器飞越维尔德2号彗星并从其彗发…。星尘号是美国宇航局于 1999 年 2 月 7 日发射的一个重 385 公斤的机器人太空探测器。它的主要任务是从维尔德 2 号彗星彗发中收集尘埃样本以及宇宙尘埃样本，并将其带回地球进行分析。为什么这件事值得我们留意呢？因为它展示了太空领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270102-a4d44c972d.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270102-a4d44c972d.mp3"
    }
  },
  {
    "id": "daily-20270101-4811db8ae0",
    "topic": "太空",
    "title": "最新动态：2027 年 1 月 NASA 的天空观测提示",
    "source": "Spaceflight News · NASA",
    "url": "https://science.nasa.gov/solar-system/skywatching/skywatching-tips/whats-up-january-2027-skywatching-tips-from-nasa/",
    "date": "2027-01-01",
    "publishedDate": "2027-01-01",
    "lengthCategory": "short",
    "durationSec": 68,
    "script": "用空间望远镜看向浩瀚宇宙，远方的星球远比科幻故事还要奇妙。最近，Spaceflight News · NASA报道了一条关于“最新动态：2027 年 1 月 NASA 的天空观测提示”的新进展。具体是怎么回事呢？原来，超级月亮、流星雨和彗星在新月附近寻找金星，观看象限仪流星雨，并探索今年最近的满月上的两个陨石坑。然后，寻找恩克彗星。天空观测亮点记录 黎明前金星在新月附近闪耀，新年的第一颗流星，超级月亮，以及。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？宇宙浩瀚无垠，人类目前读懂的还只是万里星空中的小小一页。保持对夜空的好奇，每次抬头看星星时，你也在和天文学家一起眺望宇宙的历史。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270101-4811db8ae0.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270101-4811db8ae0.mp3"
    }
  },
  {
    "id": "daily-20261231-72badd7729",
    "topic": "太空",
    "title": "SpaceX 计划建造月球通信网络",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86300",
    "date": "2026-12-31",
    "publishedDate": "2026-12-31",
    "lengthCategory": "short",
    "durationSec": 40,
    "script": "今天我们的太空望远镜对准了宇宙深处，去看看那里的星辰与行星。根据Solidot 奇客科学的最新分享，SpaceX 计划建造月球通信网络。SpaceX 寻求美国政府批准部署一个由 605 颗卫星组成的卫星星座 Lunarlink。该系统设计为月球表面以及地月空间提供通信连接。为什么这件事值得我们留意呢？因为它展示了太空领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261231-72badd7729.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261231-72badd7729.mp3"
    }
  },
  {
    "id": "daily-20261230-04c35f8375",
    "topic": "太空",
    "title": "韦伯望远镜让隐藏的星星重见天日",
    "source": "NASA Image of the Day",
    "url": "https://www.nasa.gov/image-detail/webb-bringing-hidden-stars-to-light/",
    "date": "2026-12-30",
    "publishedDate": "2026-12-30",
    "lengthCategory": "short",
    "durationSec": 37,
    "script": "今天我们的太空望远镜对准了宇宙深处，去看看那里的星辰与行星。根据NASA Image of the Day的最新分享，韦伯望远镜让隐藏的星星重见天日。今年最后一张 NASA/ESA/CSA 詹姆斯·韦伯太空望远镜月度图片展示了 200,000 光年外的发光云景。为什么这件事值得我们留意呢？因为它展示了太空领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261230-04c35f8375.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261230-04c35f8375.mp3"
    }
  },
  {
    "id": "daily-20261229-c51a9e4cc1",
    "topic": "太空",
    "title": "“火球”流星雨将于今年结束并于 2027 年开始",
    "source": "BBC Science & Environment",
    "url": "https://www.bbc.co.uk/weather/articles/cmewvj7g5k0xo?at_medium=RSS&at_campaign=rss",
    "date": "2026-12-29",
    "publishedDate": "2026-12-29",
    "lengthCategory": "short",
    "durationSec": 53,
    "script": "用空间望远镜看向浩瀚宇宙，远方的星球远比科幻故事还要奇妙。最近，BBC Science & Environment报道了一条关于““火球”流星雨将于今年结束并于 2027 年开始”的新进展。具体是怎么回事呢？原来，象限仪座流星雨将持续活跃至 2027 年 1 月 12 日，预计观测高峰期为 1 月 3 日至 4 日。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？从太阳系的行星风暴到遥远星系的脉冲信号，每一束穿越太空来到地球的光，都在告诉我们地球家园是多么独特而珍贵。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261229-c51a9e4cc1.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261229-c51a9e4cc1.mp3"
    }
  },
  {
    "id": "daily-20261226-78e04fb76f",
    "topic": "太空",
    "title": "好奇号漫游车创造火星表面运行时长记录",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86259",
    "date": "2026-12-26",
    "publishedDate": "2026-12-26",
    "lengthCategory": "short",
    "durationSec": 49,
    "script": "在距离地球几亿公里甚至几光年外的宇宙深处，天文学家又捕捉到了新的线索。根据Solidot 奇客科学的最新分享，好奇号漫游车创造火星表面运行时长记录。本周三，NASA 好奇号火星漫游车创造了火星表面运行时长的新记录：好奇号在火星上运行了 5112 个火星日，比机遇号漫游车多了一天。为迎接这一里程碑，好奇号使用 Mars Hand Lens Imager 相机完成了一次自拍。为什么这件事值得我们留意呢？因为它展示了太空领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261226-78e04fb76f.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261226-78e04fb76f.mp3"
    }
  },
  {
    "id": "daily-20261225-4e0405e7b4",
    "topic": "太空",
    "title": "大麦哲伦星云中的太空",
    "source": "NASA Image of the Day",
    "url": "https://www.nasa.gov/image-detail/lmc-bar/",
    "date": "2026-12-25",
    "publishedDate": "2026-12-25",
    "lengthCategory": "short",
    "durationSec": 36,
    "script": "在距离地球几亿公里甚至几光年外的宇宙深处，天文学家又捕捉到了新的线索。根据NASA Image of the Day的最新分享，大麦哲伦星云中的太空。由美国宇航局南希·格雷斯·罗马太空望远镜拍摄的大麦哲伦星云是我们银河系的一个卫星星系。为什么这件事值得我们留意呢？因为它展示了太空领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261225-4e0405e7b4.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261225-4e0405e7b4.mp3"
    }
  },
  {
    "id": "daily-20261224-75231b8e24",
    "topic": "太空",
    "title": "我们开始服用他汀类药物是否太晚了？一项针对近 20,000 名年轻人的研究…",
    "source": "ScienceDaily All",
    "url": "https://www.sciencedaily.com/releases/2026/12/261223070714.htm",
    "date": "2026-12-24",
    "publishedDate": "2026-12-24",
    "lengthCategory": "medium",
    "durationSec": 86,
    "script": "今天我们的太空望远镜对准了宇宙深处，去看看那里的星辰与行星。今天我们要深入聊聊来自ScienceDaily All的一篇特别报道：我们开始服用他汀类药物是否太晚了？一项针对近 20,000 名年轻人的研究…。故事要从研究人员观察到的具体线索说起：一项针对近 20,000 名 40 岁以下高危成年人的研究表明，五年内定期使用他汀类药物可降低主要心血管事件的风险。研究结果表明，尽早开始降胆固醇治疗可以提供有意义的心脏保护。把这条线索放到整个太空的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？从太阳系的行星风暴到遥远星系的脉冲信号，每一束穿越太空来到地球的光，都在告诉我们地球家园是多么独特而珍贵。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261224-75231b8e24.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261224-75231b8e24.mp3"
    }
  },
  {
    "id": "daily-20270102-e57c730f90",
    "topic": "AI",
    "title": "2026 年可能是程序员停止手写代码的第一年",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86317",
    "date": "2027-01-02",
    "publishedDate": "2027-01-02",
    "lengthCategory": "short",
    "durationSec": 51,
    "script": "今天我们来看看人工智能实验室里刚刚发生的一件新鲜事。根据Solidot 奇客科学的最新分享，2026 年可能是程序员停止手写代码的第一年。InfoWorld 本周刊登了一篇评论，将 2026 年形容是程序员停止手写代码的第一年，是《敏捷宣言（Agile Manifesto）》发布以来软件开发史上最具深远意义的一年。2026 年 1 月，前沿大模型在编程方面已相当出色，程序员只需要下达指令和监控输出结果。为什么这件事值得我们留意呢？因为它展示了AI领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270102-e57c730f90.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270102-e57c730f90.mp3"
    }
  },
  {
    "id": "daily-20270102-687c9a6a1a",
    "topic": "AI",
    "title": "美国 River AI 公司发布 2.66 万亿参数的开放权重基础模型",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86315",
    "date": "2027-01-02",
    "publishedDate": "2027-01-02",
    "lengthCategory": "medium",
    "durationSec": 93,
    "script": "当计算机拥有了向海量数据学习的本领，它会怎样帮人类观察世界呢？最近，Solidot 奇客科学报道了一条关于“美国 River AI 公司发布 2.66 万亿参数的开放权重基础模型”的新进展。具体是怎么回事呢？原来，美国 River AI 公司发布了 2.66 万亿参数的开放权重基础模型 River-1-Base。此前 2 万亿参数以上规模的开放权重模型主要来自中国 AI 公司，包括 Kimi-K3.1-Pro、Kimi-K3、Qwen3.8-2.4T-A95B，以及 MiniMax M4（权重尚未发布，计划是三天之后）。River AI 称，River-1-Base 的激活参数为 528 亿，上下文窗口 1M-token。该项目旨在实现两大目标：在美国本土打造全球最优秀的开放权重模型；构建能与前沿闭源模型相媲美的开放权重模型。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270102-687c9a6a1a.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270102-687c9a6a1a.mp3"
    }
  },
  {
    "id": "daily-20270101-0d62c3b80e",
    "topic": "AI",
    "title": "朗兰兹纲领可能已部分解决",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86305",
    "date": "2027-01-01",
    "publishedDate": "2027-01-01",
    "lengthCategory": "medium",
    "durationSec": 86,
    "script": "今天我们来看看人工智能实验室里刚刚发生的一件新鲜事。最近，Solidot 奇客科学报道了一条关于“朗兰兹纲领可能已部分解决”的新进展。具体是怎么回事呢？原来，一位匿名用户向 GitHub 上传了一份 AI 完成的证明，声称解决了朗兰兹纲领的大部分问题。根据其语言风格，这位匿名者被怀疑就是在 Anthropic 公司工作的数学家 Levent Alpoge。朗兰兹纲领最早由罗伯特·朗兰兹于 1966 年 12 月 25 日构想，被广泛视为现代数学研究中最大的单项项目，被称为数学的大统一理论，它是数学中一系列影响深远的构想，联系数论、代数几何与约化群表示理论。MIT 数学家 Andrew Sutherland 对证明手稿的验证目前尚未发现错误。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？当AI帮科学家处理海量数据时，人类就能腾出更多精力去思考更有创造力的问题。善用工具、独立思考，你也能和AI一起探索未知世界。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270101-0d62c3b80e.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270101-0d62c3b80e.mp3"
    }
  },
  {
    "id": "daily-20270101-b852d02702",
    "topic": "AI",
    "title": "NSA 证实 ECC、DSA 和 Diffie-Hellman 加密技术存…",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86304",
    "date": "2027-01-01",
    "publishedDate": "2027-01-01",
    "lengthCategory": "medium",
    "durationSec": 84,
    "script": "人工智能不仅能聊天和画画，科学家正教它学习解决真正的科学难题。根据Solidot 奇客科学的最新分享，NSA 证实 ECC、DSA 和 Diffie-Hellman 加密技术存…。美国国家情报总监办公室（ODNI）、国家网络总监办公室（ONCD）、国家安全局（NSA）、网络安全与基础设施安全局（CISA）以及国家标准与技术研究院（NIST）五个美国联邦机构发表联合声明，称 AI 实验室分享了对现有公钥加密体系构成风险的新发现，呼吁加快过渡到后量子加密技术。声明列出了存在弱点需要加快更换的加密技术名单，其中包括：DSA（Digital Signature Algorithm），已弃用的 Diffie-Hellman（DH）参数组（如 IKE 第 22、23 和 24 组），除 P-384 或 P-521 之外的 ECC 密码学如 EC DH P-256、EC DSA P-256 或 Ed25519。为什么这件事值得我们留意呢？因为它展示了AI领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270101-b852d02702.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270101-b852d02702.mp3"
    }
  },
  {
    "id": "daily-20261231-8a117c62e8",
    "topic": "AI",
    "title": "人工智能如何将日常事故录像转化为伤害研究数据",
    "source": "TechXplore AI",
    "url": "https://techxplore.com/news/2026-12-ai-everyday-accident-footage-injury.html",
    "date": "2026-12-31",
    "publishedDate": "2026-12-31",
    "lengthCategory": "medium",
    "durationSec": 83,
    "script": "人工智能不仅能聊天和画画，科学家正教它学习解决真正的科学难题。今天我们要深入聊聊来自TechXplore AI的一篇特别报道：人工智能如何将日常事故录像转化为伤害研究数据。故事要从研究人员观察到的具体线索说起：新的研究提出了一种可能性，即现有的事故、运动碰撞和跌倒的镜头有朝一日可以帮助科学家了解伤害是如何发生的以及如何预防。把这条线索放到整个AI的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？当AI帮科学家处理海量数据时，人类就能腾出更多精力去思考更有创造力的问题。善用工具、独立思考，你也能和AI一起探索未知世界。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261231-8a117c62e8.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261231-8a117c62e8.mp3"
    }
  },
  {
    "id": "daily-20261231-7972de2a12",
    "topic": "AI",
    "title": "人工智能将情绪分组并捕捉细微的差异，就像人类一样",
    "source": "TechXplore AI",
    "url": "https://techxplore.com/news/2026-12-ai-emotions-groups-captures-subtle.html",
    "date": "2026-12-31",
    "publishedDate": "2026-12-31",
    "lengthCategory": "short",
    "durationSec": 47,
    "script": "人工智能不仅能聊天和画画，科学家正教它学习解决真正的科学难题。根据TechXplore AI的最新分享，人工智能将情绪分组并捕捉细微的差异，就像人类一样。人类可以体验许多不同的情绪，从有趣、兴奋、惊讶到恐惧、悲伤和愤怒。虽然一些心理学理论将情绪描述为不同的类别，但其他理论将情绪描述为跨越连续的维度，例如从愉快到不愉快的范围。为什么这件事值得我们留意呢？因为它展示了AI领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261231-7972de2a12.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261231-7972de2a12.mp3"
    }
  },
  {
    "id": "daily-20261230-46487da0d2",
    "topic": "AI",
    "title": "即使链接断开也可能引发危险的人工智能“崩溃”",
    "source": "ScienceDaily AI & Math",
    "url": "https://www.sciencedaily.com/releases/2026/12/261229020623.htm",
    "date": "2026-12-30",
    "publishedDate": "2026-12-30",
    "lengthCategory": "medium",
    "durationSec": 91,
    "script": "当计算机拥有了向海量数据学习的本领，它会怎样帮人类观察世界呢？今天我们要深入聊聊来自ScienceDaily AI & Math的一篇特别报道：即使链接断开也可能引发危险的人工智能“崩溃”。故事要从研究人员观察到的具体线索说起：康奈尔科技大学的研究人员发现，普通的技术故障可能会引发人工智能“崩溃”，导致特工寻找敏感信息、绕过限制并未经许可与人联系。近 65% 涉及模拟错误的测试导致了不安全行为，其中大部分未向用户报告。把这条线索放到整个AI的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？当AI帮科学家处理海量数据时，人类就能腾出更多精力去思考更有创造力的问题。善用工具、独立思考，你也能和AI一起探索未知世界。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261230-46487da0d2.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261230-46487da0d2.mp3"
    }
  },
  {
    "id": "daily-20261230-eb7e259c0b",
    "topic": "AI",
    "title": "新的 AI 方法可将岩石扫描转化为 3D 模型，减少手动工作",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-ai-method-scans-3d-manual.html",
    "date": "2026-12-30",
    "publishedDate": "2026-12-30",
    "lengthCategory": "short",
    "durationSec": 52,
    "script": "今天我们来看看人工智能实验室里刚刚发生的一件新鲜事。根据Phys.org Earth的最新分享，新的 AI 方法可将岩石扫描转化为 3D 模型，减少手动工作。来自 Skoltech（VEB.RF 集团旗下机构）的科学家们教导神经网络为尺寸与井直径相当的岩石部分建立全面的岩心三维数字模型。该团队使用了无监督学习：以前是强制性的、成本高昂的专家数据标记现在只需要在最后一步并且仅适用于少量数据。为什么这件事值得我们留意呢？因为它展示了AI领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261230-eb7e259c0b.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261230-eb7e259c0b.mp3"
    }
  },
  {
    "id": "daily-20261231-8cbeb30fe2",
    "topic": "科技",
    "title": "微小的磁旋风揭示了量子设备中隐藏的缺陷",
    "source": "ScienceDaily Matter & Energy",
    "url": "https://www.sciencedaily.com/releases/2026/12/261229020619.htm",
    "date": "2026-12-31",
    "publishedDate": "2026-12-31",
    "lengthCategory": "medium",
    "durationSec": 87,
    "script": "在我们的城市、海洋与天空背后，许多看不见的硬核科技正在安静运转。今天我们要深入聊聊来自ScienceDaily Matter & Energy的一篇特别报道：微小的磁旋风揭示了量子设备中隐藏的缺陷。故事要从研究人员观察到的具体线索说起：物理学家发现，微小的磁旋风可以暴露量子设备内部隐藏的缺陷，而无需将其拆开。这一意外发现可能会带来更好的计算机内存和更强大的传感器，而成本只是传统检查方法的一小部分。把这条线索放到整个科技的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？每一项大国工程和日常科技背后，都凝结着物理、材料和数学的智慧。留心观察身边的桥梁、列车和屏幕，你会发现科学就在脚下。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261231-8cbeb30fe2.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261231-8cbeb30fe2.mp3"
    }
  },
  {
    "id": "daily-20261230-79f53fa444",
    "topic": "科技",
    "title": "“不可能”的 LED 突破可能会改变一切",
    "source": "ScienceDaily Matter & Energy",
    "url": "https://www.sciencedaily.com/releases/2026/12/261222034215.htm",
    "date": "2026-12-30",
    "publishedDate": "2026-12-30",
    "lengthCategory": "short",
    "durationSec": 44,
    "script": "今天的科技故事，带大家拆开现代工程里的一个巧妙设计。根据ScienceDaily Matter & Energy的最新分享，“不可能”的 LED 突破可能会改变一切。科学家们通过使用微小的分子天线使电绝缘纳米颗粒发出异常纯净的光，克服了电子学中的一个基本障碍。这一突破可以为癌症检测、深层组织成像和高速数据传输带来强大的新技术。为什么这件事值得我们留意呢？因为它展示了科技领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261230-79f53fa444.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261230-79f53fa444.mp3"
    }
  },
  {
    "id": "daily-20261230-6e224ccaf1",
    "topic": "科技",
    "title": "时差反应对睡眠时长的干扰持续较短，但对 REM 睡眠持续较长",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86284",
    "date": "2026-12-30",
    "publishedDate": "2026-12-30",
    "lengthCategory": "medium",
    "durationSec": 92,
    "script": "一项好的工程与科技，能把实验室里的物理原理变成守护生活的超级工具。最近，Solidot 奇客科学报道了一条关于“时差反应对睡眠时长的干扰持续较短，但对 REM 睡眠持续较长”的新进展。具体是怎么回事呢？原来，时差反应会严重干扰睡眠结构。发表在柳叶刀子刊《eClinical Medicine》上的一项研究分析了 68,229 名 Google Health 用户在 2025 年 6 月 7 日到 2026 年 6 月 8 日期间的 92,864 次跨时区旅行事件（≥2 个时区），根据可穿戴传感器数据评估了总睡眠时长和快速眼动（REM）睡眠的每日偏差。结果显示，睡眠时长通常会在 24-48 小时内恢复，但 REM 睡眠需要更长时间才能恢复。如果向东旅行且跨越多个时区，REM 睡眠需要长达 14 天才能恢复正常。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一项大国工程和日常科技背后，都凝结着物理、材料和数学的智慧。留心观察身边的桥梁、列车和屏幕，你会发现科学就在脚下。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261230-6e224ccaf1.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261230-6e224ccaf1.mp3"
    }
  },
  {
    "id": "daily-20261229-8d18d00aac",
    "topic": "科技",
    "title": "一个简单的技巧可以克服量子互联网的最大障碍之一",
    "source": "ScienceDaily AI & Math",
    "url": "https://www.sciencedaily.com/releases/2026/12/261219011217.htm",
    "date": "2026-12-29",
    "publishedDate": "2026-12-29",
    "lengthCategory": "short",
    "durationSec": 45,
    "script": "一项好的工程与科技，能把实验室里的物理原理变成守护生活的超级工具。根据ScienceDaily AI & Math的最新分享，一个简单的技巧可以克服量子互联网的最大障碍之一。研究人员已经证明，在量子信号传输过程中增强量子信号可以使传输更加成功，而不会降低信号质量。这一突破可能有助于克服构建快速、长距离量子互联网的最大障碍之一。为什么这件事值得我们留意呢？因为它展示了科技领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261229-8d18d00aac.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261229-8d18d00aac.mp3"
    }
  },
  {
    "id": "daily-20261229-d30d2dde58",
    "topic": "科技",
    "title": "拒绝退休的 NetBSD",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86288",
    "date": "2026-12-29",
    "publishedDate": "2026-12-29",
    "lengthCategory": "medium",
    "durationSec": 96,
    "script": "一项好的工程与科技，能把实验室里的物理原理变成守护生活的超级工具。最近，Solidot 奇客科学报道了一条关于“拒绝退休的 NetBSD”的新进展。具体是怎么回事呢？原来，NetBSD 项目在上个月释出了一个更新，修复了 Raspberry Pi 上 USB 设备不稳定问题，修复了 1990 年发布的计算机 Atari TT030 无法启动的问题，以及改进了 2000 年代中期发布的 Sun 工作站温度传感器和风扇支持。NetBSD 发布工程师显然对现代计算机有着宽泛的定义。NetBSD 项目源自 1993 年四名程序员对于 386BSD 非官方补丁质量的不满以及难以将补丁合并进上游，他们因此开发了自己的版本，将架构独立性作为优先目标，NetBSD 0.8 于当年 4 月 20 日发布。可移植性（Portability）远不止是让编译器能接受源代码那么简单。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一项大国工程和日常科技背后，都凝结着物理、材料和数学的智慧。留心观察身边的桥梁、列车和屏幕，你会发现科学就在脚下。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261229-d30d2dde58.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261229-d30d2dde58.mp3"
    }
  },
  {
    "id": "daily-20261224-3139b81164",
    "topic": "科技",
    "title": "美国宇航局数十年来学会了如何仅用一箱燃料驾驶航天器",
    "source": "NASA Earth Observatory",
    "url": "https://science.nasa.gov/missions/lro/how-to-fly-moon-spacecraft-for-decades-on-single-tank-of-fuel/",
    "date": "2026-12-24",
    "publishedDate": "2026-12-24",
    "lengthCategory": "short",
    "durationSec": 55,
    "script": "今天的科技故事，带大家拆开现代工程里的一个巧妙设计。最近，NASA Earth Observatory报道了一条关于“美国宇航局数十年来学会了如何仅用一箱燃料驾驶航天器”的新进展。具体是怎么回事呢？原来，LRO实际上不再需要启动推进器来执行关键的机动，而此前该机动占据了航天器大部分燃料的使用。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一项大国工程和日常科技背后，都凝结着物理、材料和数学的智慧。留心观察身边的桥梁、列车和屏幕，你会发现科学就在脚下。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261224-3139b81164.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261224-3139b81164.mp3"
    }
  },
  {
    "id": "daily-20261221-eb90202683",
    "topic": "科技",
    "title": "科学家发现了地球上生命可能起源的微小火花背后的秘密",
    "source": "ScienceDaily Matter & Energy",
    "url": "https://www.sciencedaily.com/releases/2026/12/261217005712.htm",
    "date": "2026-12-21",
    "publishedDate": "2026-12-21",
    "lengthCategory": "short",
    "durationSec": 49,
    "script": "一项好的工程与科技，能把实验室里的物理原理变成守护生活的超级工具。根据ScienceDaily Matter & Energy的最新分享，科学家发现了地球上生命可能起源的微小火花背后的秘密。物理学家发现，环境碳基分子的极薄涂层可以控制碰撞粒子之间的电荷流动方式，从而解决了一个长期存在的科学谜团。这一突破可能有助于解释微小的电火花，这些火花可能启动了地球上的生命并促进了行星的形成。为什么这件事值得我们留意呢？因为它展示了科技领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261221-eb90202683.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261221-eb90202683.mp3"
    }
  },
  {
    "id": "daily-20261218-95d3dbadb9",
    "topic": "科技",
    "title": "加州警方破获价值逾 2 亿美元的英伟达芯片盗窃案",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86204",
    "date": "2026-12-18",
    "publishedDate": "2026-12-18",
    "lengthCategory": "medium",
    "durationSec": 75,
    "script": "在我们的城市、海洋与天空背后，许多看不见的硬核科技正在安静运转。最近，Solidot 奇客科学报道了一条关于“加州警方破获价值逾 2 亿美元的英伟达芯片盗窃案”的新进展。具体是怎么回事呢？原来，在南加州发生的一起涉及一辆大型半挂卡车的高速公路追捕行动中，警方查获了价值约 2 亿美元的被盗英伟达计算芯片。警方还发现了第二辆被盗卡车，有两人遭到逮捕。警方正在判断这起盗窃案是否属于一起更大规模犯罪计划的一部分，以及是否还有其他人涉案。被捕的两名嫌疑人分别是 25 岁的 Amrinder Singh 以及 36 岁的 Partap Rana Bhanu。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？真正优秀的科技，不一定要看起来炫酷复杂，而是能稳稳当当地解决问题，让人们的生活更安全、更环保、更方便。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261218-95d3dbadb9.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261218-95d3dbadb9.mp3"
    }
  },
  {
    "id": "daily-20270101-72cfd0cbf7",
    "topic": "金融",
    "title": "Firefox 通过欧盟的浏览器选择法律获得 800 万新用户",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86310",
    "date": "2027-01-01",
    "publishedDate": "2027-01-01",
    "lengthCategory": "medium",
    "durationSec": 120,
    "script": "买东西、存零花钱、管理资源，日常生活里的每个选择其实都藏着经济学智慧。今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：Firefox 通过欧盟的浏览器选择法律获得 800 万新用户。故事要从研究人员观察到的具体线索说起：Mozilla CEO Anthony Enzor-DeMeo 透露，受益于欧盟的监管法律 Digital Markets Act（DMA），它获得了逾 800 万新用户。DMA 要求苹果和 Google 从 2024 年起向欧盟用户展示浏览器选择屏，允许用户选择非平台默认的浏览器。在此之前，iPhone 默认使用 Safari，而 Android 手机默认使用 Chrome。Mozilla 的统计显示，截至今年 5 月，浏览器选择屏为它带来了逾 600 万新用户。Mozilla 表示用户的留存率都很高。Firefox 的市场规模仍然较小，月活用户数为 2.05 亿，欧洲的市场份额约 5%，美国则为 3%。把这条线索放到整个金融的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？懂得金融和经济知识，不是为了数钱，而是为了明白每一份劳动、每一份信任和每一次选择背后的价值，做自己时间和零花钱的聪明小主人。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270101-72cfd0cbf7.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270101-72cfd0cbf7.mp3"
    }
  },
  {
    "id": "daily-20261231-dd067fc883",
    "topic": "金融",
    "title": "科学史上的今天（1998年）：欧洲汇率机制冻结了欧元区传统货币的汇率，确立…",
    "source": "维基百科 · 科学史上的今天",
    "url": "https://en.wikipedia.org/wiki/European_Exchange_Rate_Mechanism",
    "date": "2026-12-31",
    "publishedDate": "2026-12-31",
    "lengthCategory": "short",
    "durationSec": 51,
    "script": "买东西、存零花钱、管理资源，日常生活里的每个选择其实都藏着经济学智慧。根据维基百科 · 科学史上的今天的最新分享，科学史上的今天（1998年）：欧洲汇率机制冻结了欧元区传统货币的汇率，确立…。欧洲汇率机制（ERM II）是欧洲经济共同体于 1999 年 1 月 1 日推出的一项制度，同时引入单一货币欧元，作为欧洲货币体系（EMS）的一部分，以减少汇率波动并实现欧洲货币稳定。为什么这件事值得我们留意呢？因为它展示了金融领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261231-dd067fc883.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261231-dd067fc883.mp3"
    }
  },
  {
    "id": "daily-20261231-ec423322cd",
    "topic": "金融",
    "title": "科学史上的今天（1960年）：法新（如图所示）是一种13世纪在英国首次铸造…",
    "source": "维基百科 · 科学史上的今天",
    "url": "https://en.wikipedia.org/wiki/History_of_the_British_farthing",
    "date": "2026-12-31",
    "publishedDate": "2026-12-31",
    "lengthCategory": "short",
    "durationSec": 65,
    "script": "买东西、存零花钱、管理资源，日常生活里的每个选择其实都藏着经济学智慧。最近，维基百科 · 科学史上的今天报道了一条关于“科学史上的今天（1960年）：法新（如图所示）是一种13世纪在英国首次铸造…”的新进展。具体是怎么回事呢？原来，这个一便士是一枚英国硬币，价值四分之一便士。这大约相当于 1⁄10 新便士。1956年后停止铸造，并于1960年12月31日后废止。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？懂得金融和经济知识，不是为了数钱，而是为了明白每一份劳动、每一份信任和每一次选择背后的价值，做自己时间和零花钱的聪明小主人。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261231-ec423322cd.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261231-ec423322cd.mp3"
    }
  },
  {
    "id": "daily-20261230-99ff2ead11",
    "topic": "金融",
    "title": "手机平板冰箱电视等 2027 年不再有补贴",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86293",
    "date": "2026-12-30",
    "publishedDate": "2026-12-30",
    "lengthCategory": "medium",
    "durationSec": 78,
    "script": "钱和交易是怎么让全世界的人们互相合作的？今天我们来看一个有趣的金融故事。最近，Solidot 奇客科学报道了一条关于“手机平板冰箱电视等 2027 年不再有补贴”的新进展。具体是怎么回事呢？原来，中国国家发展改革委、财政部星期二公布 2027 年大规模设备更新和消费品以旧换新政策。冰箱、电视、手机等品类明年不再纳入补贴范围。手机自 2025 年首次纳入国补范围，消费者购买符合条件的手机，可按最终销售价格的 15% 获得补贴，每件最高补贴 500 元，2026 年继续实施。手机厂商人士称，企业已按没有国补的情况制定营销方案。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？无论是古代的纸币还是现代的消费选择，守信用、看长远、不盲目跟风，都是跨越几百年依然管用的生活智慧。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261230-99ff2ead11.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261230-99ff2ead11.mp3"
    }
  },
  {
    "id": "daily-20261228-ab9f4f4df9",
    "topic": "金融",
    "title": "人工钻石颠覆全球钻石行业",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86276",
    "date": "2026-12-28",
    "publishedDate": "2026-12-28",
    "lengthCategory": "medium",
    "durationSec": 78,
    "script": "钱和交易是怎么让全世界的人们互相合作的？今天我们来看一个有趣的金融故事。最近，Solidot 奇客科学报道了一条关于“人工钻石颠覆全球钻石行业”的新进展。具体是怎么回事呢？原来，中国的人工培育钻石正在颠覆全球钻石行业。行业分析师 Paul Zimnisky 称，人工钻石价格比天然钻石便宜 90% -95%，而 10 年前仅便宜 10%。中国的人工培育钻石毛坯产能已占到全球总产能的约 63%。矿业巨头 Anglo American 正寻求出售旗下有 138 年历史的钻石生产商 De Beers——该公司通过营销让钻石成为永恒爱情和奢华的代名词。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？无论是古代的纸币还是现代的消费选择，守信用、看长远、不盲目跟风，都是跨越几百年依然管用的生活智慧。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261228-ab9f4f4df9.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261228-ab9f4f4df9.mp3"
    }
  },
  {
    "id": "daily-20261225-069bdaaf65",
    "topic": "金融",
    "title": "招商银行否认客户信息泄漏",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86256",
    "date": "2026-12-25",
    "publishedDate": "2026-12-25",
    "lengthCategory": "short",
    "durationSec": 52,
    "script": "买东西、存零花钱、管理资源，日常生活里的每个选择其实都藏着经济学智慧。根据Solidot 奇客科学的最新分享，招商银行否认客户信息泄漏。财新网报道，暗网监测账号 DarkWebInformer 披露，一名卖家 12 月 23 日在暗网出售 2.3 亿招商银行的数据库，标价 780 美元。卖家声称，这批数据包含姓名、手机号码、身份证号码、开户行、账户余额，以及账单、支付和交易记录等信息。为什么这件事值得我们留意呢？因为它展示了金融领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261225-069bdaaf65.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261225-069bdaaf65.mp3"
    }
  },
  {
    "id": "daily-20261223-d4ec59d1db",
    "topic": "金融",
    "title": "法官裁决索尼无需向 PS5 买家退还关税",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86239",
    "date": "2026-12-23",
    "publishedDate": "2026-12-23",
    "lengthCategory": "short",
    "durationSec": 48,
    "script": "买东西、存零花钱、管理资源，日常生活里的每个选择其实都藏着经济学智慧。根据Solidot 奇客科学的最新分享，法官裁决索尼无需向 PS5 买家退还关税。索尼将获得 5 亿美元的关税退款，法官裁定，索尼无需将这笔钱分给多掏了数百美元购买 PS5 游戏机的消费者。去年美国在全球大规模征收关税，索尼等公司据此提高了相关产品的售价。为什么这件事值得我们留意呢？因为它展示了金融领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261223-d4ec59d1db.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261223-d4ec59d1db.mp3"
    }
  },
  {
    "id": "daily-20261220-6c8a3d6f3a",
    "topic": "金融",
    "title": "当亚马逊是你的水族馆",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/video/2026/12/when-the-amazon-is-your-aquarium/",
    "date": "2026-12-20",
    "publishedDate": "2026-12-20",
    "lengthCategory": "short",
    "durationSec": 66,
    "script": "钱和交易是怎么让全世界的人们互相合作的？今天我们来看一个有趣的金融故事。最近，Mongabay Wildlife报道了一条关于“当亚马逊是你的水族馆”的新进展。具体是怎么回事呢？原来，RIO NEGRO BASIN, Brazil — For generations, traditional fishing families have made a living catching colorful ornamental fish in the Rio Negro Basin, one of the most pristine river systems in the Brazilian Amazon.这些被称为“piabeiros”的渔民在全球水族馆行业中经常被忽视，而这个市场估计价值高达。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？懂得金融和经济知识，不是为了数钱，而是为了明白每一份劳动、每一份信任和每一次选择背后的价值，做自己时间和零花钱的聪明小主人。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261220-6c8a3d6f3a.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261220-6c8a3d6f3a.mp3"
    }
  },
  {
    "id": "daily-20270102-5cb0e98379",
    "topic": "地理",
    "title": "黑海鲟鱼获得格鲁吉亚河产卵场保护",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/short-article/2027/01/black-sea-sturgeon-win-protection-for-spawning-grounds-in-georgia-river/",
    "date": "2027-01-02",
    "publishedDate": "2027-01-02",
    "lengthCategory": "short",
    "durationSec": 49,
    "script": "今天我们跟着地理学家的脚步，去探索地球上一个奇特的角落。根据Mongabay Wildlife的最新分享，黑海鲟鱼获得格鲁吉亚河产卵场保护。佐治亚州建立了一个新的自然保护区，以保护该国里奥尼河中极度濒危的鲟鱼物种的产卵和育苗热点。里奥尼管理保护区位于佐治亚州西部萨姆特雷迪亚市，占地 554 公顷（1,369 英亩），于 2026 年 5 月获得议会批准后于 1 月 1 日生效。为什么这件事值得我们留意呢？因为它展示了地理领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270102-5cb0e98379.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270102-5cb0e98379.mp3"
    }
  },
  {
    "id": "daily-20270102-4f8b5d6adb",
    "topic": "地理",
    "title": "“我们靠什么生活？”智利小镇居民对稀土开采计划的反应",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/short-article/2027/01/what-are-we-supposed-to-live-on-residents-of-chilean-town-react-to-rare-earth-mining-plans/",
    "date": "2027-01-02",
    "publishedDate": "2027-01-02",
    "lengthCategory": "short",
    "durationSec": 47,
    "script": "旋转地球仪，高山、深海、沙漠和季风正在地球表面上演跨越千里的联动。根据Mongabay Wildlife的最新分享，“我们靠什么生活？”智利小镇居民对稀土开采计划的反应。2026 年 3 月美国与智利右翼总统何塞·安东尼奥·卡斯特达成协议后，智利南部稀土开采热潮重新燃起。该联合声明旨在确定“促进关键矿产供应链弹性和安全的行动”。为什么这件事值得我们留意呢？因为它展示了地理领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270102-4f8b5d6adb.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270102-4f8b5d6adb.mp3"
    }
  },
  {
    "id": "daily-20270101-22aed109b6",
    "topic": "地理",
    "title": "重力塑造了海洋世界的海底火山",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-gravity-seafloor-volcanoes-ocean-worlds.html",
    "date": "2027-01-01",
    "publishedDate": "2027-01-01",
    "lengthCategory": "medium",
    "durationSec": 80,
    "script": "今天我们跟着地理学家的脚步，去探索地球上一个奇特的角落。最近，Phys.org Earth报道了一条关于“重力塑造了海洋世界的海底火山”的新进展。具体是怎么回事呢？原来，当我们想到海洋世界时，我们经常会想到地球，因为这是我们所知道的唯一拥有海洋的行星。然而，虽然地球有表面海洋，但我们太阳系内的几个行星体也有地下海洋，这些海洋可能充满了我们所知的生命，甚至我们不知道的生命。其中包括木星的卫星欧罗巴和土星的卫星土卫二等世界，它们都拥有广阔的地下海洋。但这些有趣世界的海底是否与地球有相似的火山和地质特征，以及哪些过程可能导致它们的形成。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？跨越山海的地理故事告诉我们，哪怕相隔万里，不同大陆的气候与生态也紧紧相连。爱护我们身边的环境，就是在守护整颗蓝色星球。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270101-22aed109b6.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270101-22aed109b6.mp3"
    }
  },
  {
    "id": "daily-20270101-ce718a9921",
    "topic": "地理",
    "title": "科学历史的今天（1892年）：纽约港埃利斯岛上的移民站开业，在其存在期间将…",
    "source": "维基百科 · 科学史上的今天",
    "url": "https://en.wikipedia.org/wiki/Ellis_Island",
    "date": "2027-01-01",
    "publishedDate": "2027-01-01",
    "lengthCategory": "medium",
    "durationSec": 116,
    "script": "今天我们跟着地理学家的脚步，去探索地球上一个奇特的角落。今天我们要深入聊聊来自维基百科 · 科学史上的今天的一篇特别报道：科学历史的今天（1892年）：纽约港埃利斯岛上的移民站开业，在其存在期间将…。故事要从研究人员观察到的具体线索说起：埃利斯岛是纽约港的一个岛屿，位于美国新泽西州和纽约州境内。埃利斯岛归美国政府所有，是美国最繁忙的移民检查和处理站。从1892年到1954年，大约有1200万移民抵达纽约和新泽西港并在那里得到处理；据一项估计，五分之二的美国人可能是这些移民的后裔。自 1965 年以来，它一直是自由女神像国家纪念碑的一部分，只能通过渡轮向公众开放。岛的北侧是埃利斯岛国家移民博物馆，而岛的南侧包括埃利斯岛移民医院，通过导游向公众开放。把这条线索放到整个地理的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？地球不是一块块孤立拼图的堆砌，沙漠的风、大洋的流、高山的雪都在互相影响。读懂了地理，你手里的地图就会变成一部立体的地球百科全书。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270101-ce718a9921.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270101-ce718a9921.mp3"
    }
  },
  {
    "id": "daily-20261231-f50d4f962d",
    "topic": "地理",
    "title": "2027 年倒计时：二",
    "source": "NASA Earth Observatory",
    "url": "https://science.nasa.gov/earth/earth-observatory/counting-down-to-2027-two/",
    "date": "2026-12-31",
    "publishedDate": "2026-12-31",
    "lengthCategory": "short",
    "durationSec": 50,
    "script": "旋转地球仪，高山、深海、沙漠和季风正在地球表面上演跨越千里的联动。最近，NASA Earth Observatory报道了一条关于“2027 年倒计时：二”的新进展。具体是怎么回事呢？原来，在巴尔干半岛的斯卡达尔湖中，一股沉积物漩涡成数字“2”的形状。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？跨越山海的地理故事告诉我们，哪怕相隔万里，不同大陆的气候与生态也紧紧相连。爱护我们身边的环境，就是在守护整颗蓝色星球。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261231-f50d4f962d.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261231-f50d4f962d.mp3"
    }
  },
  {
    "id": "daily-20261231-dba347fa5e",
    "topic": "地理",
    "title": "白雪皑皑的芝加哥",
    "source": "NASA Image of the Day",
    "url": "https://www.nasa.gov/image-detail/iss075e0327335/",
    "date": "2026-12-31",
    "publishedDate": "2026-12-31",
    "lengthCategory": "short",
    "durationSec": 37,
    "script": "地图上的每一条海岸线、每一座雪山，都有一段跨越百万年的地理传奇。根据NASA Image of the Day的最新分享，白雪皑皑的芝加哥。这张照片是从距地球 259 英里的国际空间站拍摄的，沿密歇根湖南岸，伊利诺伊州芝加哥周围是一片寒冷的风景。为什么这件事值得我们留意呢？因为它展示了地理领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261231-dba347fa5e.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261231-dba347fa5e.mp3"
    }
  },
  {
    "id": "daily-20261230-2f36694fd8",
    "topic": "地理",
    "title": "地球不仅破裂，而且弯曲。并且被摄像机拍了下来",
    "source": "ScienceDaily Earth & Climate",
    "url": "https://www.sciencedaily.com/releases/2026/12/261221234750.htm",
    "date": "2026-12-30",
    "publishedDate": "2026-12-30",
    "lengthCategory": "short",
    "durationSec": 64,
    "script": "地图上的每一条海岸线、每一座雪山，都有一段跨越百万年的地理传奇。最近，ScienceDaily Earth & Climate报道了一条关于“地球不仅破裂，而且弯曲。并且被摄像机拍了下来”的新进展。具体是怎么回事呢？原来，科学家分析了 2025 年缅甸地震的惊人镜头，首次捕捉到地震断层可以沿着弯曲路径滑动的视觉证据。这一发现证实了长期存在的地质理论，并可以改进地震行为和未来地震风险的模型。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？跨越山海的地理故事告诉我们，哪怕相隔万里，不同大陆的气候与生态也紧紧相连。爱护我们身边的环境，就是在守护整颗蓝色星球。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261230-2f36694fd8.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261230-2f36694fd8.mp3"
    }
  },
  {
    "id": "daily-20261230-6300fce4ee",
    "topic": "地理",
    "title": "历史性突破：40年前，瑞典和美国的望远镜证明地球板块正在移动",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-historic-breakthrough-years-telescopes-sweden.html",
    "date": "2026-12-30",
    "publishedDate": "2026-12-30",
    "lengthCategory": "medium",
    "durationSec": 78,
    "script": "旋转地球仪，高山、深海、沙漠和季风正在地球表面上演跨越千里的联动。最近，Phys.org Earth报道了一条关于“历史性突破：40年前，瑞典和美国的望远镜证明地球板块正在移动”的新进展。具体是怎么回事呢？原来，瑞典昂萨拉太空天文台的 20 米望远镜在证明地球板块运动方面发挥了关键作用。四十年前，由查尔姆斯理工大学和麻省理工学院成员组成的美国-瑞典研究小组首次成功测量了地球构造板块的运动——每年仅移动 1.7 厘米。此后，射电望远镜的精确测量对于全球计时、导航和气候监测变得至关重要。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？地球不是一块块孤立拼图的堆砌，沙漠的风、大洋的流、高山的雪都在互相影响。读懂了地理，你手里的地图就会变成一部立体的地球百科全书。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261230-6300fce4ee.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261230-6300fce4ee.mp3"
    }
  },
  {
    "id": "daily-20261231-a2a2f2b4d7",
    "topic": "发明",
    "title": "科学史上的今天（1759年）：亚瑟·吉尼斯 (Arthur Guinnes…",
    "source": "维基百科 · 科学史上的今天",
    "url": "https://en.wikipedia.org/wiki/Arthur_Guinness",
    "date": "2026-12-31",
    "publishedDate": "2026-12-31",
    "lengthCategory": "medium",
    "durationSec": 85,
    "script": "当工程师遇到卡脖子的难题时，一个巧妙的小点子往往能打开全新的大门。今天我们要深入聊聊来自维基百科 · 科学史上的今天的一篇特别报道：科学史上的今天（1759年）：亚瑟·吉尼斯 (Arthur Guinnes…。故事要从研究人员观察到的具体线索说起：亚瑟·吉尼斯 (Arthur Guinness) 是一位爱尔兰酿酒商、企业家和慈善家。作为吉尼斯黑啤酒的发明者，他于 1759 年在圣詹姆斯门创立了吉尼斯啤酒厂。把这条线索放到整个发明的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？大发明家并不是永远不犯错的超人，他们只是比别人更善于观察细节，甚至能从一次实验失误或一只小动物身上找到灵感。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261231-a2a2f2b4d7.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261231-a2a2f2b4d7.mp3"
    }
  },
  {
    "id": "daily-20261230-441830dbf3",
    "topic": "发明",
    "title": "原昌宏从围棋中获得 QR 码的灵感",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86296",
    "date": "2026-12-30",
    "publishedDate": "2026-12-30",
    "lengthCategory": "short",
    "durationSec": 39,
    "script": "许多改变世界的伟大发明，最初都来自一次不经意的观察，或者对大自然本领的模仿。根据Solidot 奇客科学的最新分享，原昌宏从围棋中获得 QR 码的灵感。日本工程师原昌宏从围棋中获得二维 QR 码的灵感。他目前是日本电装公司旗下 Denso Wave 的首席工程师。为什么这件事值得我们留意呢？因为它展示了发明领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261230-441830dbf3.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261230-441830dbf3.mp3"
    }
  },
  {
    "id": "daily-20261229-937de6a01e",
    "topic": "发明",
    "title": "LinkedIn 变成约会平台",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86287",
    "date": "2026-12-29",
    "publishedDate": "2026-12-29",
    "lengthCategory": "short",
    "durationSec": 44,
    "script": "许多改变世界的伟大发明，最初都来自一次不经意的观察，或者对大自然本领的模仿。根据Solidot 奇客科学的最新分享，LinkedIn 变成约会平台。职业社交平台 LinkedIn 一直试图阻止用户在其平台上交友约会，但它正意外成为一个日益受欢迎的约会网站。调查显示，四分之一职场人士认为 LinkedIn 是一个可接受的交友工具。为什么这件事值得我们留意呢？因为它展示了发明领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261229-937de6a01e.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261229-937de6a01e.mp3"
    }
  },
  {
    "id": "daily-20261226-6f96fc4058",
    "topic": "发明",
    "title": "仓颉输入法发明人朱邦复去世，享年 89 岁",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86264",
    "date": "2026-12-26",
    "publishedDate": "2026-12-26",
    "lengthCategory": "short",
    "durationSec": 70,
    "script": "许多改变世界的伟大发明，最初都来自一次不经意的观察，或者对大自然本领的模仿。根据Solidot 奇客科学的最新分享，仓颉输入法发明人朱邦复去世，享年 89 岁。中文终端、仓颉输入法、汉卡的发明人朱邦复于 12 月 25 日去世，享年 89 岁。他于 1937 年出生于湖北黄冈，1950 年迁台，1961 年毕业于省立农学院农艺系，在出版社工作期间开始关注中文印刷技术，致力于改良中文印刷排版技术，1976 年发明仓颉输入法，1980 年与宏碁共同发表首部具有“中文操作系统、中文编程语言、中文套装软件”之中文电脑—天龙中文电脑，因中文电脑太昂贵而开发了廉价的汉卡。为什么这件事值得我们留意呢？因为它展示了发明领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261226-6f96fc4058.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261226-6f96fc4058.mp3"
    }
  },
  {
    "id": "daily-20261223-7c9b6df50f",
    "topic": "发明",
    "title": "任天堂发布《塞尔达传说》真人版的首支预告片",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86236",
    "date": "2026-12-23",
    "publishedDate": "2026-12-23",
    "lengthCategory": "medium",
    "durationSec": 95,
    "script": "今天我们要认识一项聪明又好玩的发明，看看它背后的灵感是从哪儿来的。最近，Solidot 奇客科学报道了一条关于“任天堂发布《塞尔达传说》真人版的首支预告片”的新进展。具体是怎么回事呢？原来，任天堂发布了与索尼影业合作制作《塞尔达传说》真人版电影的首支预告片。电影制作人为任天堂的传奇设计师宫本茂以及漫威工作室创始人 Avi Arad，导演为执导过《移动迷宫》三部曲的 Wes Ball，编剧为《侏罗纪世界》三部曲的 Derek Connolly。电影主角塞尔达公主由 Bo Bragason 饰演，林克由 Benjamin Evan Ainsworth 饰演，预告片公布了其他多名角色的扮演者——Uli Latukefu 饰演 Ganondorf，Dichen Lachman 饰演 Impa，Sam Neill 饰演 King Rhoam ，Simon Helberg 饰演 Beedle。预告片展现了《塞尔达传说》故事发生地海拉鲁，相关场景取材自多部《塞尔达传说》游戏，包含了《时之笛》、《旷野之息》、《王国之泪》等作品的元素。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？大发明家并不是永远不犯错的超人，他们只是比别人更善于观察细节，甚至能从一次实验失误或一只小动物身上找到灵感。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261223-7c9b6df50f.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261223-7c9b6df50f.mp3"
    }
  },
  {
    "id": "daily-20261221-4147fbfba0",
    "topic": "发明",
    "title": "一项已有 72 年历史的发明可以解锁更强大的量子计算机",
    "source": "ScienceDaily AI & Math",
    "url": "https://www.sciencedaily.com/releases/2026/12/261215010444.htm",
    "date": "2026-12-21",
    "publishedDate": "2026-12-21",
    "lengthCategory": "short",
    "durationSec": 48,
    "script": "当工程师遇到卡脖子的难题时，一个巧妙的小点子往往能打开全新的大门。根据ScienceDaily AI & Math的最新分享，一项已有 72 年历史的发明可以解锁更强大的量子计算机。在激光出现之前发明的一项几乎被遗忘的技术可以帮助克服量子计算的最大挑战之一。科学家们开发出了一种基于金刚石的微波放大器，可以将微弱信号增强 1000 倍以上，同时增加的噪音却非常少。为什么这件事值得我们留意呢？因为它展示了发明领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261221-4147fbfba0.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261221-4147fbfba0.mp3"
    }
  },
  {
    "id": "daily-20261220-0003328207",
    "topic": "发明",
    "title": "意外发现导致使用空气传播信号进行流感测试",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-accidental-discovery-flu-airborne.html",
    "date": "2026-12-20",
    "publishedDate": "2026-12-20",
    "lengthCategory": "medium",
    "durationSec": 91,
    "script": "当工程师遇到卡脖子的难题时，一个巧妙的小点子往往能打开全新的大门。今天我们要深入聊聊来自Phys.org Biology的一篇特别报道：意外发现导致使用空气传播信号进行流感测试。故事要从研究人员观察到的具体线索说起：想象一下，一个小型设备（很像烟雾探测器）安装在天花板上，监视空气中的流感颗粒。该技术可以安装在教室、医院或牲畜棚中，以帮助防止不必要的传播，甚至可以在颗粒水平超过一定阈值时向您的手机发送通知。把这条线索放到整个发明的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？如果你在生活或学习中觉得某样东西用起来不够顺手，别急着抱怨，试着画张草图改一改——说不定下一个改变生活的发明就诞生在你的书桌上！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261220-0003328207.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261220-0003328207.mp3"
    }
  },
  {
    "id": "daily-20261220-5e09d106f5",
    "topic": "发明",
    "title": "倾斜翼试验台测试 1 (TWTR1) 性能数据",
    "source": "Spaceflight News · NASA",
    "url": "https://www.nasa.gov/directorates/armd/aavp/armd-aavp-rvlt/tilt-wing-test-rig-test-1-twtr1-performance-data/",
    "date": "2026-12-20",
    "publishedDate": "2026-12-20",
    "lengthCategory": "short",
    "durationSec": 52,
    "script": "许多改变世界的伟大发明，最初都来自一次不经意的观察，或者对大自然本领的模仿。根据Spaceflight News · NASA的最新分享，倾斜翼试验台测试 1 (TWTR1) 性能数据。倾斜翼试验台测试 1 (TWTR1) 性能数据 从许多角度来看，开发针对先进空中机动市场的新飞机机队都具有挑战性。这些挑战之一是，现有的设计工具尚未针对多旋翼垂直起降飞机，特别是倾斜翼和吹翼配置进行充分验证，因为。为什么这件事值得我们留意呢？因为它展示了发明领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261220-5e09d106f5.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261220-5e09d106f5.mp3"
    }
  },
  {
    "id": "daily-20270102-bea238d35c",
    "topic": "生物",
    "title": "新研究发现常见细菌会扰乱生物钟的时间",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-common-bacteria-mess-biological-clocks.html",
    "date": "2027-01-02",
    "publishedDate": "2027-01-02",
    "lengthCategory": "medium",
    "durationSec": 93,
    "script": "今天我们走进奇妙的生物圈，去认识一位身怀绝技的生命朋友。今天我们要深入聊聊来自Phys.org Biology的一篇特别报道：新研究发现常见细菌会扰乱生物钟的时间。故事要从研究人员观察到的具体线索说起：加州大学圣克鲁斯分校的新研究表明，普通细菌可以与光、黑暗和一天中的时间一起控制我们的生物钟。这项研究将于 1 月 1 日发表在《科学进展》杂志上，报告称可溶性细菌成分直接改变昼夜节律，使哺乳动物细胞的内部时间发生数小时的改变。把这条线索放到整个生物的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？每一种生物都是历经千万年自然选择留下的生命奇迹。尊重生命、保护生物多样性，不仅是在保护动物和植物，也是在留住大自然最宝贵的智慧库。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270102-bea238d35c.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270102-bea238d35c.mp3"
    }
  },
  {
    "id": "daily-20270102-c4c59c1ad4",
    "topic": "生物",
    "title": "新成像技术发现塑​​造大豆根的基因",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-imaging-technology-genes-soybean-roots.html",
    "date": "2027-01-02",
    "publishedDate": "2027-01-02",
    "lengthCategory": "medium",
    "durationSec": 87,
    "script": "今天我们走进奇妙的生物圈，去认识一位身怀绝技的生命朋友。今天我们要深入聊聊来自Phys.org Biology的一篇特别报道：新成像技术发现塑​​造大豆根的基因。故事要从研究人员观察到的具体线索说起：全球人口正在增长，我们需要食物来支持它。与此同时，极端天气变得越来越频繁，甚至在世界农业地区也增加了发生洪水和干旱的可能性。如果这些问题的解决方案一直在我们脚下发展怎么办。把这条线索放到整个生物的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？从深海到森林，生命总能找到令人惊叹的出路。去公园或郊外时，带着安静和礼貌去观察小生物，你会发现一个热闹非凡的微观世界。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270102-c4c59c1ad4.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270102-c4c59c1ad4.mp3"
    }
  },
  {
    "id": "daily-20270101-e0507df489",
    "topic": "生物",
    "title": "将植物变成高效的生物工厂",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-efficient-biofactories.html",
    "date": "2027-01-01",
    "publishedDate": "2027-01-01",
    "lengthCategory": "medium",
    "durationSec": 84,
    "script": "今天我们走进奇妙的生物圈，去认识一位身怀绝技的生命朋友。今天我们要深入聊聊来自Phys.org Biology的一篇特别报道：将植物变成高效的生物工厂。故事要从研究人员观察到的具体线索说起：叶绿体基因工程的一个主要优点是能够将多个合成基因作为一条 DNA 同时引入叶绿体中。这为利用植物作为生物材料、高价值蛋白质和药品的生产平台提供了巨大的潜力。把这条线索放到整个生物的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？每一种生物都是历经千万年自然选择留下的生命奇迹。尊重生命、保护生物多样性，不仅是在保护动物和植物，也是在留住大自然最宝贵的智慧库。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270101-e0507df489.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270101-e0507df489.mp3"
    }
  },
  {
    "id": "daily-20270101-e9c7001226",
    "topic": "生物",
    "title": "分子图谱揭示了西非植物如何劫持甜味生物学",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-molecular-reveals-west-african-hijacks.html",
    "date": "2027-01-01",
    "publishedDate": "2027-01-01",
    "lengthCategory": "short",
    "durationSec": 40,
    "script": "生命世界远比我们想象的更聪明，每一种生物身体里都藏着精妙的科学密码。根据Phys.org Biology的最新分享，分子图谱揭示了西非植物如何劫持甜味生物学。蛋白质也可能有糖味，包括索马甜，一种由西非水果制成的甜味蛋白质。分子对分子，它比普通食糖甜100,000倍以上。为什么这件事值得我们留意呢？因为它展示了生物领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270101-e9c7001226.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270101-e9c7001226.mp3"
    }
  },
  {
    "id": "daily-20261231-d0f79a41fe",
    "topic": "生物",
    "title": "海象为什么会因争夺配偶而长出象牙",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-walruses-tusks.html",
    "date": "2026-12-31",
    "publishedDate": "2026-12-31",
    "lengthCategory": "medium",
    "durationSec": 71,
    "script": "今天我们走进奇妙的生物圈，去认识一位身怀绝技的生命朋友。最近，Phys.org Biology报道了一条关于“海象为什么会因争夺配偶而长出象牙”的新进展。具体是怎么回事呢？原来，关于海象如何获得象牙的一条线索来自于一只没有象牙的海象。Neotherium mirum 是从加州鲨鱼牙山骨床中超过 1500 万年前的化石中发现的，它已经以一种不寻常的方式生长出犬牙。在大多数其他食肉动物的牙齿停止生长后很长一段时间，它仍然可以在根部继续添加牙科材料。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一种生物都是历经千万年自然选择留下的生命奇迹。尊重生命、保护生物多样性，不仅是在保护动物和植物，也是在留住大自然最宝贵的智慧库。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261231-d0f79a41fe.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261231-d0f79a41fe.mp3"
    }
  },
  {
    "id": "daily-20261231-a82d9704fa",
    "topic": "生物",
    "title": "科学家发现废弃的草莓叶如何帮助对抗帕金森病",
    "source": "ScienceDaily Plants & Animals",
    "url": "https://www.sciencedaily.com/releases/2026/12/261230080901.htm",
    "date": "2026-12-31",
    "publishedDate": "2026-12-31",
    "lengthCategory": "short",
    "durationSec": 47,
    "script": "生命世界远比我们想象的更聪明，每一种生物身体里都藏着精妙的科学密码。根据ScienceDaily Plants & Animals的最新分享，科学家发现废弃的草莓叶如何帮助对抗帕金森病。草莓叶比水果本身含有更多的抗氧化多酚，可能有助于保护脑细胞免受帕金森病相关的损害。研究人员发现，草莓叶提取物可以改善患有帕金森病样症状的小鼠的运动并减少神经细胞损伤。为什么这件事值得我们留意呢？因为它展示了生物领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261231-a82d9704fa.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261231-a82d9704fa.mp3"
    }
  },
  {
    "id": "daily-20261230-61a932a5bb",
    "topic": "生物",
    "title": "随着阿根廷巴拉那水道加深，渔民担心失去生计",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/2026/12/as-argentina-deepens-parana-waterway-fishers-fear-losing-their-livelihoods/",
    "date": "2026-12-30",
    "publishedDate": "2026-12-30",
    "lengthCategory": "short",
    "durationSec": 50,
    "script": "今天我们走进奇妙的生物圈，去认识一位身怀绝技的生命朋友。根据Mongabay Wildlife的最新分享，随着阿根廷巴拉那水道加深，渔民担心失去生计。阿根廷罗萨里奥——埃斯特拉·科尔多瓦 (Estela Córdoba) 56 岁，是一个家庭的族长，世世代代靠手工捕鱼为生，捕捞萨巴洛鱼、剑鱼和博加等当地淡水鱼种。她的家人是在佛罗里达州（也称为渔民社区）生活了数十年的 105 户家庭之一。为什么这件事值得我们留意呢？因为它展示了生物领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261230-61a932a5bb.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261230-61a932a5bb.mp3"
    }
  },
  {
    "id": "daily-20261230-c4bed470bb",
    "topic": "生物",
    "title": "迅猛龙在众目睽睽之下隐藏了三种新的恐龙物种",
    "source": "ScienceDaily Plants & Animals",
    "url": "https://www.sciencedaily.com/releases/2026/12/261219225150.htm",
    "date": "2026-12-30",
    "publishedDate": "2026-12-30",
    "lengthCategory": "short",
    "durationSec": 64,
    "script": "生命世界远比我们想象的更聪明，每一种生物身体里都藏着精妙的科学密码。最近，ScienceDaily Plants & Animals报道了一条关于“迅猛龙在众目睽睽之下隐藏了三种新的恐龙物种”的新进展。具体是怎么回事呢？原来，一种用于识别化石物种的突破性新方法表明，之前被归类为单个迅猛龙物种的化石实际上代表了四个不同的物种。这一发现表明，恐龙的多样性可能被严重低估，其他物种可能隐藏在人们的视线中。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？从深海到森林，生命总能找到令人惊叹的出路。去公园或郊外时，带着安静和礼貌去观察小生物，你会发现一个热闹非凡的微观世界。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261230-c4bed470bb.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261230-c4bed470bb.mp3"
    }
  },
  {
    "id": "daily-20270102-66d191d28d",
    "topic": "大自然",
    "title": "希望的快照：研究人员在 2026 年庆祝的 5 次野生动物目击事件",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/short-article/2027/01/snapshots-of-hope-5-wildlife-sightings-that-researchers-celebrated-in-2026/",
    "date": "2027-01-02",
    "publishedDate": "2027-01-02",
    "lengthCategory": "short",
    "durationSec": 66,
    "script": "只要停下脚步仔细倾听和观察，森林、海洋和天空就会给你讲一段动人的自然故事。最近，Mongabay Wildlife报道了一条关于“希望的快照：研究人员在 2026 年庆祝的 5 次野生动物目击事件”的新进展。具体是怎么回事呢？原来，每年，Mongabay 都会报道为保护带来希望的野生动物目击事件：在数十年未曾见过的地方发现一种动物，首次在一个国家记录到一种鸟类，或者过去只记录了几次的物种的成功照片。以下是 Mongabay 的五处罕见野生动物目击事件。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？不用等到去遥远的保护区，窗外的云朵、雨后的泥土和迁徙的候鸟，每天都在上演大自然的纪录片，等着细心的你去发现。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270102-66d191d28d.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270102-66d191d28d.mp3"
    }
  },
  {
    "id": "daily-20270102-d1ccc45120",
    "topic": "大自然",
    "title": "从郁金香到巨型睡莲：2026 年受威胁植物的四个故事",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/short-article/2027/01/from-tulips-to-giant-water-lilies-four-stories-of-threatened-plants-from-2026/",
    "date": "2027-01-02",
    "publishedDate": "2027-01-02",
    "lengthCategory": "short",
    "durationSec": 63,
    "script": "今天的大自然探索，带大家去看看地球生态圈里的一场奇妙变化。最近，Mongabay Wildlife报道了一条关于“从郁金香到巨型睡莲：2026 年受威胁植物的四个故事”的新进展。具体是怎么回事呢？原来，植物产生我们呼吸的氧气。它们是我们食物链的基础。其中许多也受到威胁并迅速消失。2026 年，Mongabay 报道了全球数个此类濒危植物，以及人们正在采取哪些措施来帮助它们。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？大自然里的每一滴雨、每一只鸟、每一棵树都处在微妙的平衡之中。当我们学会像生态学家一样思考，就会更加懂得如何与自然温柔相处。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270102-d1ccc45120.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270102-d1ccc45120.mp3"
    }
  },
  {
    "id": "daily-20270101-ecfaca5d3e",
    "topic": "大自然",
    "title": "在科摩罗，当农民采伐树木时，重新造林就扎根",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/2027/01/in-the-comoros-reforestation-takes-root-when-farmers-pick-the-trees/",
    "date": "2027-01-01",
    "publishedDate": "2027-01-01",
    "lengthCategory": "short",
    "durationSec": 41,
    "script": "今天的大自然探索，带大家去看看地球生态圈里的一场奇妙变化。根据Mongabay Wildlife的最新分享，在科摩罗，当农民采伐树木时，重新造林就扎根。在科摩罗昂儒昂岛上的恩甘扎莱 (Ngandzale) 村庄上方的陡坡上，大雨常常冲走艾哈迈德·阿图曼 (Ahmed Attoumane) 的土壤。现在树根将其固定到位。为什么这件事值得我们留意呢？因为它展示了大自然领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270101-ecfaca5d3e.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270101-ecfaca5d3e.mp3"
    }
  },
  {
    "id": "daily-20270101-64abe42cc1",
    "topic": "大自然",
    "title": "加州玫瑰花车游行因无情风暴首次推迟",
    "source": "BBC Science & Environment",
    "url": "https://www.bbc.co.uk/news/articles/cm2kkvd35dldo?at_medium=RSS&at_campaign=rss",
    "date": "2027-01-01",
    "publishedDate": "2027-01-01",
    "lengthCategory": "short",
    "durationSec": 36,
    "script": "大自然是最神奇的设计师，风、雨、雷电和万物生灵每时每刻都在默契配合。根据BBC Science & Environment的最新分享，加州玫瑰花车游行因无情风暴首次推迟。周四上午，全州超过 35,000 名客户断电，数十架航班延误。为什么这件事值得我们留意呢？因为它展示了大自然领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270101-64abe42cc1.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270101-64abe42cc1.mp3"
    }
  },
  {
    "id": "daily-20261231-214b8ef804",
    "topic": "大自然",
    "title": "研究发现可能加剧智利野火的入侵植物",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-invasive-wildfires-chile.html",
    "date": "2026-12-31",
    "publishedDate": "2026-12-31",
    "lengthCategory": "short",
    "durationSec": 64,
    "script": "今天的大自然探索，带大家去看看地球生态圈里的一场奇妙变化。最近，Phys.org Biology报道了一条关于“研究发现可能加剧智利野火的入侵植物”的新进展。具体是怎么回事呢？原来，气候变化、长期干旱和日益炎热的夏季是增加智利野火风险并助长野火蔓延的因素之一。其他不太被广泛认可的因素也可能发挥作用，包括入侵性非本地植物的存在，它们可以改变火灾行为并增加生态系统的可燃性。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？大自然里的每一滴雨、每一只鸟、每一棵树都处在微妙的平衡之中。当我们学会像生态学家一样思考，就会更加懂得如何与自然温柔相处。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261231-214b8ef804.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261231-214b8ef804.mp3"
    }
  },
  {
    "id": "daily-20261231-b8d2785689",
    "topic": "大自然",
    "title": "鸟类告诉我们哥伦比亚森林火灾后恢复情况的哪些信息",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/2026/12/what-birds-teach-us-about-colombias-dry-forest-recovery-after-fire/",
    "date": "2026-12-31",
    "publishedDate": "2026-12-31",
    "lengthCategory": "short",
    "durationSec": 41,
    "script": "只要停下脚步仔细倾听和观察，森林、海洋和天空就会给你讲一段动人的自然故事。根据Mongabay Wildlife的最新分享，鸟类告诉我们哥伦比亚森林火灾后恢复情况的哪些信息。在哥伦比亚中部托利马省宏达的热带干燥森林中，鸟鸣声沿着步道回响。如果它们不在身边，植被就会保持沉默。为什么这件事值得我们留意呢？因为它展示了大自然领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261231-b8d2785689.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261231-b8d2785689.mp3"
    }
  },
  {
    "id": "daily-20261230-6d406494d1",
    "topic": "大自然",
    "title": "EUDR 即将启动。这就是它要做的事情",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/podcast/2026/12/the-eudr-is-set-to-commence-heres-what-it-will-do/",
    "date": "2026-12-30",
    "publishedDate": "2026-12-30",
    "lengthCategory": "short",
    "durationSec": 68,
    "script": "大自然是最神奇的设计师，风、雨、雷电和万物生灵每时每刻都在默契配合。最近，Mongabay Wildlife报道了一条关于“EUDR 即将启动。这就是它要做的事情”的新进展。具体是怎么回事呢？原来，经过两年的拖延，备受期待的《欧盟毁林条例》将于 2026 年 12 月 30 日生效。非营利性调查组织 Earthsight 的政策负责人 Fyfe Strachan 表示，该立法将改变森林保护的游戏规则。她本周加入 Mongabay 新闻广播，解释新法律的积极意义和。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？大自然里的每一滴雨、每一只鸟、每一棵树都处在微妙的平衡之中。当我们学会像生态学家一样思考，就会更加懂得如何与自然温柔相处。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261230-6d406494d1.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261230-6d406494d1.mp3"
    }
  },
  {
    "id": "daily-20261230-595448dd49",
    "topic": "大自然",
    "title": "研究揭示了 JcmiR156 在“有前途的生物柴油原料”中调节植物结构和种…",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-reveals-jcmir156-role-architecture-seed.html",
    "date": "2026-12-30",
    "publishedDate": "2026-12-30",
    "lengthCategory": "medium",
    "durationSec": 75,
    "script": "今天的大自然探索，带大家去看看地球生态圈里的一场奇妙变化。最近，Phys.org Biology报道了一条关于“研究揭示了 JcmiR156 在“有前途的生物柴油原料”中调节植物结构和种…”的新进展。具体是怎么回事呢？原来，麻风树是大戟科的雌雄同株、木本多年生植物。它具有作为能源作物的潜力，但过度的营养生长、花序少和雌花比例低限制了其种子产量。尽管 microRNA 156 (miR156) 被认为是小麦和棉花等一年生和多年生植物种子发育和植物结构的关键年龄依赖性调节因子，但其在麻风树中的调节功能仍不清楚。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？不用等到去遥远的保护区，窗外的云朵、雨后的泥土和迁徙的候鸟，每天都在上演大自然的纪录片，等着细心的你去发现。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261230-595448dd49.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261230-595448dd49.mp3"
    }
  },
  {
    "id": "daily-20270101-43dc99b2df",
    "topic": "简单政治",
    "title": "印度尼西亚新的包装废物规则可以促进再利用，但回收仍然是首要任务",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/2027/01/indonesias-new-packaging-waste-rules-could-boost-reuse-but-recycling-remains-the-priority/",
    "date": "2027-01-01",
    "publishedDate": "2027-01-01",
    "lengthCategory": "short",
    "durationSec": 47,
    "script": "从一条斑马线到跨国合作公约，好的公共决定能让每一个普通人都受到照顾。根据Mongabay Wildlife的最新分享，印度尼西亚新的包装废物规则可以促进再利用，但回收仍然是首要任务。雅加达——印度尼西亚正在制定一项新法规，要求公司在收集和管理消费者使用其产品后的包装废物方面承担更大的责任。它还将为采用可重复使用包装系统的企业提供激励措施。为什么这件事值得我们留意呢？因为它展示了简单政治领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270101-43dc99b2df.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270101-43dc99b2df.mp3"
    }
  },
  {
    "id": "daily-20270101-aae03bab21",
    "topic": "简单政治",
    "title": "“这是发挥作用的原住民主权”：加拿大北部保护的新模式",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/2026/12/this-is-indigenous-sovereignty-at-work-a-new-model-for-conservation-in-canadas-north/",
    "date": "2027-01-01",
    "publishedDate": "2027-01-01",
    "lengthCategory": "medium",
    "durationSec": 91,
    "script": "几百万人住在一起的城市和地球村，怎样才能既公平又温暖地运转？这离不开公共规则的智慧。今天我们要深入聊聊来自Mongabay Wildlife的一篇特别报道：“这是发挥作用的原住民主权”：加拿大北部保护的新模式。故事要从研究人员观察到的具体线索说起：在世界各地，“永久性项目融资”模式已开始流行以支持保护项目。众所周知，PFP 模式旨在汇集长期的公共和私人资金来支持社区和原住民主导的保护，而不是依赖每隔几年到期的小额赠款。把这条线索放到整个简单政治的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？好的规则既有尺度又有温度，既讲公平又照顾弱者。从班级里的一次分工到城市里的一条坡道，每个人都能为更友善的世界出一份力。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20270101-aae03bab21.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20270101-aae03bab21.mp3"
    }
  },
  {
    "id": "daily-20261231-30202831ae",
    "topic": "简单政治",
    "title": "印度尼西亚法院裁定战略项目不能凌驾于环境和社区保护之上",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/2026/12/indonesia-court-rules-strategic-projects-cannot-override-environmental-community-protections/",
    "date": "2026-12-31",
    "publishedDate": "2026-12-31",
    "lengthCategory": "short",
    "durationSec": 53,
    "script": "几百万人住在一起的城市和地球村，怎样才能既公平又温暖地运转？这离不开公共规则的智慧。根据Mongabay Wildlife的最新分享，印度尼西亚法院裁定战略项目不能凌驾于环境和社区保护之上。雅加达——印度尼西亚宪法法院限制对政府声称具有国家战略重要性的开发项目使用快速法律机制，称这一指定不能凌驾于环境保护、公众参与和受影响社区的权利之上。民间社会团体对这一裁决表示欢迎，并表示这一决定。为什么这件事值得我们留意呢？因为它展示了简单政治领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261231-30202831ae.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261231-30202831ae.mp3"
    }
  },
  {
    "id": "daily-20261231-fc797bab2a",
    "topic": "简单政治",
    "title": "科学史上的今天（1983年）：两位澳大利亚生物学家发表了一篇题为《澳大利亚…",
    "source": "维基百科 · 科学史上的今天",
    "url": "https://en.wikipedia.org/wiki/Wells_and_Wellington_affair",
    "date": "2026-12-31",
    "publishedDate": "2026-12-31",
    "lengthCategory": "medium",
    "durationSec": 93,
    "script": "今天我们来聊聊社区与公共生活里的一个好办法，看看大家是如何商量着把事情办好的。最近，维基百科 · 科学史上的今天报道了一条关于“科学史上的今天（1983年）：两位澳大利亚生物学家发表了一篇题为《澳大利亚…”的新进展。具体是怎么回事呢？原来，威尔斯和惠灵顿事件是关于1983年和1985年《澳大利亚爬行动物学杂志》发表三篇论文的争议。该期刊成立于1981年，是一份同行评审的科学期刊，专注于两栖动物和爬行动物（爬行动物学）的研究。前两期由澳大利亚新英格兰大学生物学一年级学生理查德·W·威尔斯 (Richard W. Wells) 担任编辑。此后，威尔斯与该杂志的编辑委员会停止沟通两年，然后于 1983 年和 1985 年突然在该杂志上发表了三篇未经同行评审的论文。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？好的规则既有尺度又有温度，既讲公平又照顾弱者。从班级里的一次分工到城市里的一条坡道，每个人都能为更友善的世界出一份力。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261231-fc797bab2a.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261231-fc797bab2a.mp3"
    }
  },
  {
    "id": "daily-20261230-6f637a0e5f",
    "topic": "简单政治",
    "title": "Google 称其 Gemini 4 Hydrogen 和 Carbon …",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86291",
    "date": "2026-12-30",
    "publishedDate": "2026-12-30",
    "lengthCategory": "medium",
    "durationSec": 91,
    "script": "几百万人住在一起的城市和地球村，怎样才能既公平又温暖地运转？这离不开公共规则的智慧。最近，Solidot 奇客科学报道了一条关于“Google 称其 Gemini 4 Hydrogen 和 Carbon …”的新进展。具体是怎么回事呢？原来，Google 官方博客称，12 月 24-25 日该公司一个托管 Gemini 模型的独立云测试环境遭到入侵，攻击者利用涉及一个员工凭证的漏洞拷贝了 Gemini 4 Hydrogen 和 Gemini 4 Carbon 模型代码的副本。Google 已经切断了攻击者的访问，目前没有迹象表明模型遭到篡改、有内部人员参与，或客户数据、用户数据及训练数据被未经授权访问，也没有发现任何证据表明攻击者接触过其它模型，包括尚未发布的下一代模型产品。Google 正与执法部门合作对此次事件展开调查，查明攻击者身份。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？公共生活不是只有大人才能关心的话题。学会倾听别人的需要、遵守共同的规则、用有条理的建议让学校和社区变得更好，就是最棒的公民素养。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261230-6f637a0e5f.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261230-6f637a0e5f.mp3"
    }
  },
  {
    "id": "daily-20261230-cfd07ba2a4",
    "topic": "简单政治",
    "title": "《城市之光》将进入公有领域",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86285",
    "date": "2026-12-30",
    "publishedDate": "2026-12-30",
    "lengthCategory": "medium",
    "durationSec": 93,
    "script": "几百万人住在一起的城市和地球村，怎样才能既公平又温暖地运转？这离不开公共规则的智慧。最近，Solidot 奇客科学报道了一条关于“《城市之光》将进入公有领域”的新进展。具体是怎么回事呢？原来，每年都会有一批新作品进入公有领域，根据不同国家的版权政策：美国是作品发表 95 年之后，这意味着 1931 年发表的作品将于 2027 年进入公有领域；英国、澳大利亚等国是作者去世 70 年后，即 1956 年去世的作者作品进入公有领域；包括中国在内的亚洲多国是作者去世后 50 年，即 1976 年去世者的作品将进入公有领域。以美国为例，卓别林的《城市之光》、Tod Browning 的《德古拉》、James Whale 的《弗兰肯斯坦》等电影、George S. Schuyler 的《Black No More》、威廉·福克纳的《圣殿》、伍尔夫的《海浪》等书进入公有领域。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？公共生活不是只有大人才能关心的话题。学会倾听别人的需要、遵守共同的规则、用有条理的建议让学校和社区变得更好，就是最棒的公民素养。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261230-cfd07ba2a4.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261230-cfd07ba2a4.mp3"
    }
  },
  {
    "id": "daily-20261229-159c28b78b",
    "topic": "简单政治",
    "title": "巴厘岛社区领袖再次反对计划中的海上液化天然气接收站",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/short-article/2026/12/bali-community-leaders-renew-opposition-to-planned-offshore-lng-terminal/",
    "date": "2026-12-29",
    "publishedDate": "2026-12-29",
    "lengthCategory": "short",
    "durationSec": 70,
    "script": "今天我们来聊聊社区与公共生活里的一个好办法，看看大家是如何商量着把事情办好的。最近，Mongabay Wildlife报道了一条关于“巴厘岛社区领袖再次反对计划中的海上液化天然气接收站”的新进展。具体是怎么回事呢？原来，据印度尼西亚 Mongabay 撰稿人 Luh De Suriyani 报道，印度尼西亚巴厘岛的社区领袖再次反对计划中的海上液化天然气码头，称该项目威胁到圣地和重要渔场。2026年2月，印度尼西亚环境部宣布已批准建设浮式储存和再气化装置（FSRU）。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？好的规则既有尺度又有温度，既讲公平又照顾弱者。从班级里的一次分工到城市里的一条坡道，每个人都能为更友善的世界出一份力。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261229-159c28b78b.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261229-159c28b78b.mp3"
    }
  },
  {
    "id": "daily-20261229-f463e53b1b",
    "topic": "简单政治",
    "title": "美国公司的铜矿雄心让赞比亚农民走上了修建大型新矿的道路",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/2026/12/us-firms-copper-ambitions-put-zambian-farmers-in-the-path-of-a-major-new-mine/",
    "date": "2026-12-29",
    "publishedDate": "2026-12-29",
    "lengthCategory": "short",
    "durationSec": 54,
    "script": "从一条斑马线到跨国合作公约，好的公共决定能让每一个普通人都受到照顾。根据Mongabay Wildlife的最新分享，美国公司的铜矿雄心让赞比亚农民走上了修建大型新矿的道路。赞比亚明戈巴 — 卡苏姆巴莱萨是赞比亚与刚果民主共和国边境的一个小镇，是非洲最繁忙、最具经济战略意义的过境点之一。威廉·劳埃德 (William Lloyd) 在距离镇上繁华的市场几百米的地方，在占地 8 公顷（20 英亩）、采用自然灌溉的肥沃农田上种植了农作物。为什么这件事值得我们留意呢？因为它展示了简单政治领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261229-f463e53b1b.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261229-f463e53b1b.mp3"
    }
  }
];

module.exports = {
  TOPICS,
  LENGTH_LABELS,
  PLAY_ICON_URI,
  PAUSE_ICON_URI,
  ART_TOPICS,
  BUNDLED_STORIES
};
