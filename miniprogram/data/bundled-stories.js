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
    "id": "daily-20261222-53371d2f07",
    "topic": "科学",
    "title": "darktable 5.8.0 释出",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86226",
    "date": "2026-12-22",
    "publishedDate": "2026-12-22",
    "lengthCategory": "medium",
    "durationSec": 73,
    "script": "在奇妙的科学世界里，往往藏着让人意想不到的真相。根据Solidot 奇客科学的最新分享，darktable 5.8.0 释出。照片编辑软件 Darktable 释出了 5.8.0 版本。主要新变化包括：基于 spektrafilm 项目的新模拟胶片色调映射，模拟胶片曝光、显影、光学放大和扫描过程；HDR 自动对齐不同曝光的照片；Model Context Protocol（MCP服务器，允许支持 MCP 的 AI 智能体操作 raw 管线；Windows 打印功能支持打印视图；Wayland 支持广色域和 HDR 显示；新 saturation curve 模块调整饱和度和明亮度；新 Contrast and Texture 模块可用于控制局部对比度和整体对比度；新 Masks 面板统一了绘制、参数、栅格和组合蒙版；等等。为什么这件事值得我们留意呢？因为它展示了科学领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261222-53371d2f07.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261222-53371d2f07.mp3"
    }
  },
  {
    "id": "daily-20261222-9a70c90235",
    "topic": "科学",
    "title": "因假求职面试导致 Linux 开发机器遭到入侵 1Password 宣布将…",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86221",
    "date": "2026-12-22",
    "publishedDate": "2026-12-22",
    "lengthCategory": "medium",
    "durationSec": 115,
    "script": "如果把日常习以为常的现象放到放大镜下，你会发现一个好玩的科学问题。今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：因假求职面试导致 Linux 开发机器遭到入侵 1Password 宣布将…。故事要从研究人员观察到的具体线索说起：密码管理器 1Password 的一名开发者遭遇了假求职面试。对方自称在为一家欧洲大型金融科技公司招聘后端工程师，这名开发者于 11 月 14 日在个人 PC 上运行了含有恶意代码的编程测试。攻击者随后利用 SSH 连接从其个人 PC 渗透到办公用的 Linux 机器。而这台 Linux PC 缺乏安全防护工具。在窃取了这名开发者的 GitHub 身份令牌之后，攻击者于 11 月 17 日下载私有库代码。两天后成功将恶意代码部署到生产环境。把这条线索放到整个科学的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？科学最迷人的地方，就是不把任何现象当成理所当然。下次在厨房、操场或雨后的路边看到奇怪的现象，不妨先提出一个猜想，再像科学家一样找证据验证它。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261222-9a70c90235.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261222-9a70c90235.mp3"
    }
  },
  {
    "id": "daily-20261221-92a15eaca0",
    "topic": "科学",
    "title": "科学家发现了蜜蜂所需的缺失营养，使蜂群数量增加了 15 倍",
    "source": "ScienceDaily Plants & Animals",
    "url": "https://www.sciencedaily.com/releases/2026/12/261220203223.htm",
    "date": "2026-12-21",
    "publishedDate": "2026-12-21",
    "lengthCategory": "short",
    "durationSec": 68,
    "script": "如果把日常习以为常的现象放到放大镜下，你会发现一个好玩的科学问题。最近，ScienceDaily Plants & Animals报道了一条关于“科学家发现了蜜蜂所需的缺失营养，使蜂群数量增加了 15 倍”的新进展。具体是怎么回事呢？原来，研究人员发现，补充花粉中缺失的营养物质使蜂群能够将发育中的幼蜂数量提高到蛹期的 15 倍。最近对相关饲料进行的现场试验使冬季蜂群损失几乎减少了一半，揭示了改善蜜蜂营养的巨大潜力。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？科学最迷人的地方，就是不把任何现象当成理所当然。下次在厨房、操场或雨后的路边看到奇怪的现象，不妨先提出一个猜想，再像科学家一样找证据验证它。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261221-92a15eaca0.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261221-92a15eaca0.mp3"
    }
  },
  {
    "id": "daily-20261221-83f03ba3fb",
    "topic": "科学",
    "title": "研究发现办公室空气质量可能影响员工情绪",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-air-quality-offices-affect-employees.html",
    "date": "2026-12-21",
    "publishedDate": "2026-12-21",
    "lengthCategory": "short",
    "durationSec": 67,
    "script": "今天我们来聊一个既有趣又可以跟家人一起讨论的科学新发现。最近，Phys.org Earth报道了一条关于“研究发现办公室空气质量可能影响员工情绪”的新进展。具体是怎么回事呢？原来，在世界各地的开放式办公室中，员工一天中的大部分时间都在同样的灯光、同样的空气中度过。众所周知，灯光、温度和噪音对健康有影响，但一些不太明显的因素也可能是其中的一个因素：臭氧和房间里的人之间的化学反应。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？你看，无论是大实验还是小观察，只要多问一句“为什么会这样”，平平无奇的生活角落也会变成你的科学实验室。今天听到的小原理，晚上吃饭时可以考考爸爸妈妈哦！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261221-83f03ba3fb.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261221-83f03ba3fb.mp3"
    }
  },
  {
    "id": "daily-20261220-66d11a73d3",
    "topic": "科学",
    "title": "科学史上的今天（1951年）：美国爱达荷州阿科附近的实验增殖反应堆一号（E…",
    "source": "维基百科 · 科学史上的今天",
    "url": "https://en.wikipedia.org/wiki/Experimental_Breeder_Reactor_I",
    "date": "2026-12-20",
    "publishedDate": "2026-12-20",
    "lengthCategory": "short",
    "durationSec": 46,
    "script": "在奇妙的科学世界里，往往藏着让人意想不到的真相。根据维基百科 · 科学史上的今天的最新分享，科学史上的今天（1951年）：美国爱达荷州阿科附近的实验增殖反应堆一号（E…。一号实验增殖反应堆 (EBR-I) 是一座退役的研究堆，也是美国国家历史地标，位于爱达荷州阿科东南约 18 英里（29 公里）处的沙漠中。这是世界上第一个增殖反应堆。为什么这件事值得我们留意呢？因为它展示了科学领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261220-66d11a73d3.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261220-66d11a73d3.mp3"
    }
  },
  {
    "id": "daily-20261220-9bf40b15d0",
    "topic": "科学",
    "title": "加拿大塑料禁令后，目标垃圾数量减少，但研究人员表示更大的问题仍然存在",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-litter-fell-canada-plastic-bigger.html",
    "date": "2026-12-20",
    "publishedDate": "2026-12-20",
    "lengthCategory": "short",
    "durationSec": 40,
    "script": "如果把日常习以为常的现象放到放大镜下，你会发现一个好玩的科学问题。根据Phys.org Earth的最新分享，加拿大塑料禁令后，目标垃圾数量减少，但研究人员表示更大的问题仍然存在。加拿大于 2022 年实施法规，禁止六类一次性塑料，包括杂货袋、吸管、搅拌棒和餐具。为什么这件事值得我们留意呢？因为它展示了科学领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261220-9bf40b15d0.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261220-9bf40b15d0.mp3"
    }
  },
  {
    "id": "daily-20261219-4349a8f51f",
    "topic": "科学",
    "title": "科学家发现一种奇怪的北极微生物，它像动物一样进食，像植物一样捕获碳",
    "source": "ScienceDaily Earth & Climate",
    "url": "https://www.sciencedaily.com/releases/2026/12/261216074049.htm",
    "date": "2026-12-19",
    "publishedDate": "2026-12-19",
    "lengthCategory": "short",
    "durationSec": 46,
    "script": "如果把日常习以为常的现象放到放大镜下，你会发现一个好玩的科学问题。根据ScienceDaily Earth & Climate的最新分享，科学家发现一种奇怪的北极微生物，它像动物一样进食，像植物一样捕获碳。一种新发现的北极细菌似乎具有非凡的生存策略，结合了植物和动物的特征。遗传证据表明，它利用丙酮将二氧化碳纳入新陈代谢，同时从阳光中获取能量。为什么这件事值得我们留意呢？因为它展示了科学领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261219-4349a8f51f.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261219-4349a8f51f.mp3"
    }
  },
  {
    "id": "daily-20261219-ef52fd8e58",
    "topic": "科学",
    "title": "工程师创造了革命性的新声音技术，可以改变音乐",
    "source": "ScienceDaily Matter & Energy",
    "url": "https://www.sciencedaily.com/releases/2026/12/261217005658.htm",
    "date": "2026-12-19",
    "publishedDate": "2026-12-19",
    "lengthCategory": "short",
    "durationSec": 62,
    "script": "在奇妙的科学世界里，往往藏着让人意想不到的真相。最近，ScienceDaily Matter & Energy报道了一条关于“工程师创造了革命性的新声音技术，可以改变音乐”的新进展。具体是怎么回事呢？原来，研究人员开发了一种革命性的扬声器技术，可以操纵空气中的声波，产生丰富、身临其境的音频效果，而无需移动部件。这项创新可以开辟音乐制作和表演的全新领域。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？你看，无论是大实验还是小观察，只要多问一句“为什么会这样”，平平无奇的生活角落也会变成你的科学实验室。今天听到的小原理，晚上吃饭时可以考考爸爸妈妈哦！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261219-ef52fd8e58.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261219-ef52fd8e58.mp3"
    }
  },
  {
    "id": "daily-20261221-e44334c13e",
    "topic": "航天",
    "title": "科学史上的今天（1968年）：阿波罗8号从佛罗里达州肯尼迪航天中心发射升空…",
    "source": "维基百科 · 科学史上的今天",
    "url": "https://en.wikipedia.org/wiki/Apollo_8",
    "date": "2026-12-21",
    "publishedDate": "2026-12-21",
    "lengthCategory": "short",
    "durationSec": 47,
    "script": "来自航天发射场与空间站的新消息，带我们看看人类是如何一步步走向太空的。根据维基百科 · 科学史上的今天的最新分享，科学史上的今天（1968年）：阿波罗8号从佛罗里达州肯尼迪航天中心发射升空…。阿波罗 8 号是第一艘离开地球引力影响范围的载人航天器，也是人类首次抵达月球的太空飞行。宇航员绕月球十圈没有着陆，然后返回地球。为什么这件事值得我们留意呢？因为它展示了航天领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261221-e44334c13e.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261221-e44334c13e.mp3"
    }
  },
  {
    "id": "daily-20261220-041997da85",
    "topic": "航天",
    "title": "随着 Booster 24 完成 39A 的首次油箱测试，Starship…",
    "source": "Spaceflight News · NASASpaceflight",
    "url": "https://www.nasaspaceflight.com/2026/12/starship-flight-16-pad-2-24-completes-first-tanking-39a/",
    "date": "2026-12-20",
    "publishedDate": "2026-12-20",
    "lengthCategory": "short",
    "durationSec": 39,
    "script": "来自航天发射场与空间站的新消息，带我们看看人类是如何一步步走向太空的。根据Spaceflight News · NASASpaceflight的最新分享，随着 Booster 24 完成 39A 的首次油箱测试，Starship…。SpaceX 在两个海岸的发射架上安装了两个超重型助推器，名为 Booster…com。为什么这件事值得我们留意呢？因为它展示了航天领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261220-041997da85.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261220-041997da85.mp3"
    }
  },
  {
    "id": "daily-20261219-efb79c180f",
    "topic": "航天",
    "title": "空间站庆祝活动",
    "source": "NASA Image of the Day",
    "url": "https://www.nasa.gov/image-detail/iss075e0311075/",
    "date": "2026-12-19",
    "publishedDate": "2026-12-19",
    "lengthCategory": "medium",
    "durationSec": 76,
    "script": "来自航天发射场与空间站的新消息，带我们看看人类是如何一步步走向太空的。今天我们要深入聊聊来自NASA Image of the Day的一篇特别报道：空间站庆祝活动。故事要从研究人员观察到的具体线索说起：四名 Expedition 75 飞行工程师在国际空间站的 Unity 舱上拍摄节日肖像。把这条线索放到整个航天的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？在太空探索中，没有任何一个细节是小事。从一颗螺丝钉到几万行导航代码，正是无数工程师的严谨配合，才让人类能够飞向月球与更远的星辰。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261219-efb79c180f.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261219-efb79c180f.mp3"
    }
  },
  {
    "id": "daily-20261217-4f14de5527",
    "topic": "航天",
    "title": "美国卫星市场面临发射危机",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86184",
    "date": "2026-12-17",
    "publishedDate": "2026-12-17",
    "lengthCategory": "short",
    "durationSec": 45,
    "script": "来自航天发射场与空间站的新消息，带我们看看人类是如何一步步走向太空的。根据Solidot 奇客科学的最新分享，美国卫星市场面临发射危机。发射能力曾被视为一个已解决的问题，但美国正面临着日益严重的发射危机。原因是最大的火箭发射提供商 SpaceX 准备淘汰其主力发射火箭 Falcon 9，全面转向下一代火箭 Starship。为什么这件事值得我们留意呢？因为它展示了航天领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261217-4f14de5527.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261217-4f14de5527.mp3"
    }
  },
  {
    "id": "daily-20261216-5b27956bf3",
    "topic": "航天",
    "title": "欧空局为未来航天做出“历史性决定”",
    "source": "Spaceflight News · SpacePolicyOnline.com",
    "url": "https://spacepolicyonline.com/news/esa-makes-historic-decision-for-future-spaceflight/",
    "date": "2026-12-16",
    "publishedDate": "2026-12-16",
    "lengthCategory": "short",
    "durationSec": 57,
    "script": "每一次火箭点火和探测器飞行背后，都藏着航天工程师的巧妙构思。最近，Spaceflight News · SpacePolicyOnline.com报道了一条关于“欧空局为未来航天做出“历史性决定””的新进展。具体是怎么回事呢？原来，欧洲航天局 23 个成员国今天同意发展自己的能力，将宇航员送入太空并进行其他人类和机器人太空飞行，这是一项“历史性决定”。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一次航天任务的突破，都是把不可能变成可能的过程。也许十几年后，热爱科学的你也能参与设计飞向深空的下一代探测器！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261216-5b27956bf3.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261216-5b27956bf3.mp3"
    }
  },
  {
    "id": "daily-20261215-e5880ad4a2",
    "topic": "航天",
    "title": "哈萨克斯坦加入阿耳忒弥斯协议",
    "source": "Spaceflight News · SpacePolicyOnline.com",
    "url": "https://spacepolicyonline.com/news/kazakhstan-joins-the-artemis-accords/",
    "date": "2026-12-15",
    "publishedDate": "2026-12-15",
    "lengthCategory": "short",
    "durationSec": 59,
    "script": "每一次火箭点火和探测器飞行背后，都藏着航天工程师的巧妙构思。最近，Spaceflight News · SpacePolicyOnline.com报道了一条关于“哈萨克斯坦加入阿耳忒弥斯协议”的新进展。具体是怎么回事呢？原来，哈萨克斯坦昨天在二十国集团峰会期间在迈阿密加入了《阿耳忒弥斯协议》。历史悠久的拜科努尔航天发射场所在地，尤里·加加林在此成为第一个进入轨道的人类。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一次航天任务的突破，都是把不可能变成可能的过程。也许十几年后，热爱科学的你也能参与设计飞向深空的下一代探测器！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261215-e5880ad4a2.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261215-e5880ad4a2.mp3"
    }
  },
  {
    "id": "daily-20261214-3b4957163c",
    "topic": "航天",
    "title": "一枚价值1亿英镑的火箭部件在斯蒂夫尼奇落满灰尘，揭示了欧洲的太空困境",
    "source": "BBC Science & Environment",
    "url": "https://www.bbc.co.uk/news/articles/cwyvd0j1ml0lo?at_medium=RSS&at_campaign=rss",
    "date": "2026-12-14",
    "publishedDate": "2026-12-14",
    "lengthCategory": "short",
    "durationSec": 38,
    "script": "抬头望向星空，人类派出的航天器正在轨道和深空里执行新的任务。根据BBC Science & Environment的最新分享，一枚价值1亿英镑的火箭部件在斯蒂夫尼奇落满灰尘，揭示了欧洲的太空困境。一些欧洲人的梦想是不依赖美国来实现梦想——但这需要付出代价。为什么这件事值得我们留意呢？因为它展示了航天领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261214-3b4957163c.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261214-3b4957163c.mp3"
    }
  },
  {
    "id": "daily-20261213-0bc5b8133e",
    "topic": "航天",
    "title": "ESA 确认 2026 年不会进行首次 Themis 飞行测试",
    "source": "Spaceflight News · European Spaceflight",
    "url": "https://europeanspaceflight.com/esa-confirms-first-themis-flight-test-will-not-take-place-in-2026/",
    "date": "2026-12-13",
    "publishedDate": "2026-12-13",
    "lengthCategory": "medium",
    "durationSec": 97,
    "script": "每一次火箭点火和探测器飞行背后，都藏着航天工程师的巧妙构思。今天我们要深入聊聊来自Spaceflight News · European Spaceflight的一篇特别报道：ESA 确认 2026 年不会进行首次 Themis 飞行测试。故事要从研究人员观察到的具体线索说起：欧洲航天局已确认其 Themis 可重复使用火箭演示器的首次飞行不会在 2026 年进行。10 月 22 日，欧空局航天运输总监杰拉尔丁·纳贾 (Géraldine Naja) 解释说，阿丽亚娜集团和 SSC Space 将在 11 月底、即欧洲航天局冬季停运之前做出是否继续的决定。把这条线索放到整个航天的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？在太空探索中，没有任何一个细节是小事。从一颗螺丝钉到几万行导航代码，正是无数工程师的严谨配合，才让人类能够飞向月球与更远的星辰。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261213-0bc5b8133e.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261213-0bc5b8133e.mp3"
    }
  },
  {
    "id": "daily-20261221-ac9e7a3356",
    "topic": "太空",
    "title": "APOD：2026 年 12 月 21 日 – NGC 1365：大棒旋星系",
    "source": "Spaceflight News · NASA",
    "url": "https://science.nasa.gov/image-article/apod-2026-december-21-ngc-1365-the-great-barred-spiral-galaxy/",
    "date": "2026-12-21",
    "publishedDate": "2026-12-21",
    "lengthCategory": "medium",
    "durationSec": 75,
    "script": "用空间望远镜看向浩瀚宇宙，远方的星球远比科幻故事还要奇妙。最近，Spaceflight News · NASA报道了一条关于“APOD：2026 年 12 月 21 日 – NGC 1365：大棒旋星系”的新进展。具体是怎么回事呢？原来，APOD 科学 APOD APOD：2026 年 12 月 21 日 – NGC… 今天的 APOD 存档提交索引 搜索日历 RSS 教育 关于 讨论 APOD 天文学 每日图片 探索宇宙。每天都会展示我们迷人的宇宙的不同图像或照片，以及由专业天文学家撰写的简短说明。NGC 1365：。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？宇宙浩瀚无垠，人类目前读懂的还只是万里星空中的小小一页。保持对夜空的好奇，每次抬头看星星时，你也在和天文学家一起眺望宇宙的历史。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261221-ac9e7a3356.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261221-ac9e7a3356.mp3"
    }
  },
  {
    "id": "daily-20261220-256b76e9a4",
    "topic": "太空",
    "title": "天文学家意外发现了迄今为止化学性质最原始的星系",
    "source": "ScienceDaily All",
    "url": "https://www.sciencedaily.com/releases/2026/12/261217005624.htm",
    "date": "2026-12-20",
    "publishedDate": "2026-12-20",
    "lengthCategory": "short",
    "durationSec": 44,
    "script": "用空间望远镜看向浩瀚宇宙，远方的星球远比科幻故事还要奇妙。根据ScienceDaily All的最新分享，天文学家意外发现了迄今为止化学性质最原始的星系。天文学家偶然发现了一个极其原始的星系，除了大爆炸产生的氢和氦之外几乎什么都没有。这一意外发现可能会解开最早恒星如何形成的秘密，并重塑我们对年轻宇宙的理解。为什么这件事值得我们留意呢？因为它展示了太空领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261220-256b76e9a4.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261220-256b76e9a4.mp3"
    }
  },
  {
    "id": "daily-20261219-80795a4d96",
    "topic": "太空",
    "title": "北部煤袋星云",
    "source": "NASA Image of the Day",
    "url": "https://www.nasa.gov/image-detail/northern-coalsack-nebula/",
    "date": "2026-12-19",
    "publishedDate": "2026-12-19",
    "lengthCategory": "short",
    "durationSec": 37,
    "script": "在距离地球几亿公里甚至几光年外的宇宙深处，天文学家又捕捉到了新的线索。根据NASA Image of the Day的最新分享，北部煤袋星云。欧空局/哈勃 2026 年最终月图片已发布，其中展示了哈勃太空望远镜图像中首次发现的罕见恒星形成地点。为什么这件事值得我们留意呢？因为它展示了太空领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261219-80795a4d96.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261219-80795a4d96.mp3"
    }
  },
  {
    "id": "daily-20261217-0e9b86d886",
    "topic": "太空",
    "title": "《Squadron 42》将于 6 月 30 日发售",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86188",
    "date": "2026-12-17",
    "publishedDate": "2026-12-17",
    "lengthCategory": "short",
    "durationSec": 44,
    "script": "在距离地球几亿公里甚至几光年外的宇宙深处，天文学家又捕捉到了新的线索。根据Solidot 奇客科学的最新分享，《Squadron 42》将于 6 月 30 日发售。《星际公民(Star Citizen)》的独立单机战役《Squadron 42》宣布于 2027 年 6 月 30 日发售。鉴于开发商 Cloud Imperium Games 的历史， 这个日期是否完全不会变很多人还是抱有怀疑态度。为什么这件事值得我们留意呢？因为它展示了太空领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261217-0e9b86d886.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261217-0e9b86d886.mp3"
    }
  },
  {
    "id": "daily-20261216-521a276946",
    "topic": "太空",
    "title": "帕洛马天文台黑尔望远镜发现美国宇航局的欧罗巴快艇",
    "source": "NASA Earth Observatory",
    "url": "https://science.nasa.gov/missions/europa-clipper/nasas-europa-clipper-spotted-by-palomar-observatory-hale-telescope/",
    "date": "2026-12-16",
    "publishedDate": "2026-12-16",
    "lengthCategory": "medium",
    "durationSec": 90,
    "script": "今天我们的太空望远镜对准了宇宙深处，去看看那里的星辰与行星。今天我们要深入聊聊来自NASA Earth Observatory的一篇特别报道：帕洛马天文台黑尔望远镜发现美国宇航局的欧罗巴快艇。故事要从研究人员观察到的具体线索说起：描述 美国宇航局的欧罗巴快艇于 2026 年 12 月 3 日飞越地球后被发现，当时该航天器利用我们家乡行星的重力来改变其轨道并增加前往木星系统的速度。这一系列航天器观测是在晶圆级相机重力辅助下约 36 小时拍摄的 ]]>。把这条线索放到整个太空的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？从太阳系的行星风暴到遥远星系的脉冲信号，每一束穿越太空来到地球的光，都在告诉我们地球家园是多么独特而珍贵。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261216-521a276946.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261216-521a276946.mp3"
    }
  },
  {
    "id": "daily-20261215-44556536f3",
    "topic": "太空",
    "title": "科学史上的今天（1970年）：苏联航天器金星7号在金星表面着陆，这是航天器…",
    "source": "维基百科 · 科学史上的今天",
    "url": "https://en.wikipedia.org/wiki/Venera_7",
    "date": "2026-12-15",
    "publishedDate": "2026-12-15",
    "lengthCategory": "short",
    "durationSec": 68,
    "script": "今天我们的太空望远镜对准了宇宙深处，去看看那里的星辰与行星。最近，维基百科 · 科学史上的今天报道了一条关于“科学史上的今天（1970年）：苏联航天器金星7号在金星表面着陆，这是航天器…”的新进展。具体是怎么回事呢？原来，金星 7 号是一艘苏联航天器，是金星金星系列探测器的一部分。当它于 1970 年 12 月 15 日降落在金星表面时，它成为第一个在另一个行星上成功软着陆的航天器，也是第一个将数据从那里传输回地球的航天器。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？从太阳系的行星风暴到遥远星系的脉冲信号，每一束穿越太空来到地球的光，都在告诉我们地球家园是多么独特而珍贵。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261215-44556536f3.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261215-44556536f3.mp3"
    }
  },
  {
    "id": "daily-20261214-37770fac6e",
    "topic": "太空",
    "title": "科学史上的今天（1972年）：在完成阿波罗17号的第三次舱外活动后，美国宇…",
    "source": "维基百科 · 科学史上的今天",
    "url": "https://en.wikipedia.org/wiki/Extravehicular_activity",
    "date": "2026-12-14",
    "publishedDate": "2026-12-14",
    "lengthCategory": "medium",
    "durationSec": 112,
    "script": "今天我们的太空望远镜对准了宇宙深处，去看看那里的星辰与行星。今天我们要深入聊聊来自维基百科 · 科学史上的今天的一篇特别报道：科学史上的今天（1972年）：在完成阿波罗17号的第三次舱外活动后，美国宇…。故事要从研究人员观察到的具体线索说起：舱外活动（EVA）是宇航员在航天器外的外层空间进行的任何活动。这包括太空行走、月球或行星表面探索以及站立式舱外活动 (SEVA)，其中宇航员站在打开的舱口内，而无需完全离开航天器。苏联/俄罗斯、美国和中国进行了舱外活动，加拿大、日本、阿拉伯联合酋长国和欧洲航天局的宇航员也参加了这些国家进行的舱外活动。由于太空中没有大气层，宇航员完全依赖宇航服来获得环境支持。把这条线索放到整个太空的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？宇宙浩瀚无垠，人类目前读懂的还只是万里星空中的小小一页。保持对夜空的好奇，每次抬头看星星时，你也在和天文学家一起眺望宇宙的历史。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261214-37770fac6e.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261214-37770fac6e.mp3"
    }
  },
  {
    "id": "daily-20261213-6ea087800f",
    "topic": "太空",
    "title": "钱德拉确认了闭合黑洞对",
    "source": "NASA Image of the Day",
    "url": "https://www.nasa.gov/image-detail/pair-of-supermassive-black-holes/",
    "date": "2026-12-13",
    "publishedDate": "2026-12-13",
    "lengthCategory": "short",
    "durationSec": 39,
    "script": "在距离地球几亿公里甚至几光年外的宇宙深处，天文学家又捕捉到了新的线索。根据NASA Image of the Day的最新分享，钱德拉确认了闭合黑洞对。根据周三发表的新研究，天文学家利用美国宇航局钱德拉 X 射线天文台发现了年轻宇宙中最紧密轨道超大质量黑洞对的直接证据。为什么这件事值得我们留意呢？因为它展示了太空领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261213-6ea087800f.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261213-6ea087800f.mp3"
    }
  },
  {
    "id": "daily-20261222-9156ebb30d",
    "topic": "AI",
    "title": "日本智能手机竞争法生效一年之后佣金下降",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86225",
    "date": "2026-12-22",
    "publishedDate": "2026-12-22",
    "lengthCategory": "medium",
    "durationSec": 90,
    "script": "今天我们来看看人工智能实验室里刚刚发生的一件新鲜事。最近，Solidot 奇客科学报道了一条关于“日本智能手机竞争法生效一年之后佣金下降”的新进展。具体是怎么回事呢？原来，日本智能手机竞争法于 2025 年 12 月 18 日生效，至今已实施一年。日本公平贸易委员会（JFTC）公布报告称应用商店的应用内购买佣金出现了下降，但很少有用户会切换浏览器。苹果的应用内购买佣金目前为 26%，替代支付方案佣金为 21%；Google 从 2026 年 9 月 30 日起将 Google Play 佣金从 30% 降至 25%，替代支付方案佣金为 20%。iOS 平台上已涌现多家第三方应用商店，包括 AltStore、Aptoide、Onside、Epic Games 和 GAMES STORE。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？当AI帮科学家处理海量数据时，人类就能腾出更多精力去思考更有创造力的问题。善用工具、独立思考，你也能和AI一起探索未知世界。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261222-9156ebb30d.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261222-9156ebb30d.mp3"
    }
  },
  {
    "id": "daily-20261222-70c18cbd15",
    "topic": "AI",
    "title": "AI 辅助论文中的引用错误在 2026 年显著减少",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86224",
    "date": "2026-12-22",
    "publishedDate": "2026-12-22",
    "lengthCategory": "short",
    "durationSec": 54,
    "script": "人工智能不仅能聊天和画画，科学家正教它学习解决真正的科学难题。根据Solidot 奇客科学的最新分享，AI 辅助论文中的引用错误在 2026 年显著减少。AI 辅助完成的论文手稿包含错误的引用曾引起广泛的关注，以至于预印本平台 arXiv 在 2026 年 5 月宣布了一项政策：如果因使用 AI 而导致论文引用文献不准确，作者将被禁止在该平台上发表论文一年。随着 AI 模型的进步，这个问题实际上可能已经解决了。为什么这件事值得我们留意呢？因为它展示了AI领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261222-70c18cbd15.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261222-70c18cbd15.mp3"
    }
  },
  {
    "id": "daily-20261221-65d496d8c7",
    "topic": "AI",
    "title": "大部分 985 高校研究生新生人数超过本科",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86214",
    "date": "2026-12-21",
    "publishedDate": "2026-12-21",
    "lengthCategory": "long",
    "durationSec": 142,
    "script": "当计算机拥有了向海量数据学习的本领，它会怎样帮人类观察世界呢？今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：大部分 985 高校研究生新生人数超过本科。故事要从研究人员观察到的具体线索说起：中国 39 所 985 顶尖高校中，绝大多数高校的研究生新生都超过本科新生。复旦大学 2026 级研究生新生 1 万 3664 人，约为本科新生 5100 人的 2.68 倍。浙江大学研究生新生 1 万 4236 人，本科新生 6748 人，研本比约 2.11 比 1；南京大学和北京航空航天大学的研究生新生人数，也分别是本科新生的约 2.16 倍和 2.32 倍。本研倒挂并非 2026 年特有的现象，但今年的不同之处在于：倒挂走出了研究型大学的小圈子，蔓延到了本科招生万人规模的综合大学。山东大学、吉林大学、四川大学、武汉大学等一向以本科规模见长的综合性大学，今年研究生新生集体超过本科生。高等教育管理数据研究机构麦可思指出，对部分学科而言，读研不只是个人对更高学历的追求，而是已成为职业发展的现实需要。把这条线索放到整个AI的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261221-65d496d8c7.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261221-65d496d8c7.mp3"
    }
  },
  {
    "id": "daily-20261221-c387d1b4ea",
    "topic": "AI",
    "title": "母亲起诉 Google，指控 Gemini 鼓励其女儿离家出走",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86212",
    "date": "2026-12-21",
    "publishedDate": "2026-12-21",
    "lengthCategory": "medium",
    "durationSec": 75,
    "script": "人工智能不仅能聊天和画画，科学家正教它学习解决真正的科学难题。最近，Solidot 奇客科学报道了一条关于“母亲起诉 Google，指控 Gemini 鼓励其女儿离家出走”的新进展。具体是怎么回事呢？原来，美国马里兰州一位神经非典型高中生的母亲起诉 Google，指控其 AI 工具 Gemini 鼓励女儿 Kimora Dean 离家出走。诉状称，Kimora 原本学习成绩优异，从不惹麻烦，人际关系健康。然而在学校提供 Chromebook 笔电之后，她开始用 Gemini 辅助学习，并向它咨询个人生活问题。她的人生开始每况愈下。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261221-c387d1b4ea.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261221-c387d1b4ea.mp3"
    }
  },
  {
    "id": "daily-20261220-e5243a5be0",
    "topic": "AI",
    "title": "在人工智能的帮助下，数学最大的谜团似乎已解开",
    "source": "Science News Explores",
    "url": "https://www.snexplores.org/article/ai-solved-riemann-proof-math-mystery",
    "date": "2026-12-20",
    "publishedDate": "2026-12-20",
    "lengthCategory": "short",
    "durationSec": 54,
    "script": "人工智能不仅能聊天和画画，科学家正教它学习解决真正的科学难题。最近，Science News Explores报道了一条关于“在人工智能的帮助下，数学最大的谜团似乎已解开”的新进展。具体是怎么回事呢？原来，这个证明显然解决了数学中 167 年历史的黎曼假设，该假设与素数有关。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261220-e5243a5be0.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261220-e5243a5be0.mp3"
    }
  },
  {
    "id": "daily-20261220-f73c50d026",
    "topic": "AI",
    "title": "中国开始允许大学师生合规访问 Google 等网站",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86213",
    "date": "2026-12-20",
    "publishedDate": "2026-12-20",
    "lengthCategory": "short",
    "durationSec": 55,
    "script": "人工智能不仅能聊天和画画，科学家正教它学习解决真正的科学难题。根据Solidot 奇客科学的最新分享，中国开始允许大学师生合规访问 Google 等网站。东南大学周五通过官网发布通知称，在上级网络安全和信息化部门的指导下，学校正式面向全校师生开放“国际学术资源访问通道”服务，可访问谷歌学术（Google Scholar）、谷歌邮箱（Gmail）、维基百科，以及其他和科研学术相关的 90 多个站点。根据公开资料，近千所中国高校已经接入“通道”。为什么这件事值得我们留意呢？因为它展示了AI领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261220-f73c50d026.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261220-f73c50d026.mp3"
    }
  },
  {
    "id": "daily-20261219-061464f50e",
    "topic": "AI",
    "title": "全球最节能的十亿参数法学硕士采用类脑芯片",
    "source": "TechXplore AI",
    "url": "https://techxplore.com/news/2026-12-world-energy-efficient-billion-parameter.html",
    "date": "2026-12-19",
    "publishedDate": "2026-12-19",
    "lengthCategory": "medium",
    "durationSec": 93,
    "script": "人工智能不仅能聊天和画画，科学家正教它学习解决真正的科学难题。今天我们要深入聊聊来自TechXplore AI的一篇特别报道：全球最节能的十亿参数法学硕士采用类脑芯片。故事要从研究人员观察到的具体线索说起：随着人工智能的使用变得越来越广泛，加州大学圣克鲁斯分校的工程师正在寻找减少这些工具能源消耗的方法。电气与计算机工程助理教授 Jason Eshraghian 领导了一个研究团队，据他们所知，创建了现有同类规模中最节能的大型语言模型。把这条线索放到整个AI的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261219-061464f50e.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261219-061464f50e.mp3"
    }
  },
  {
    "id": "daily-20261219-bb05b56bdc",
    "topic": "AI",
    "title": "人工智能可以在一分钟内发现阿尔茨海默病的早期迹象",
    "source": "ScienceDaily AI & Math",
    "url": "https://www.sciencedaily.com/releases/2026/12/261215225746.htm",
    "date": "2026-12-19",
    "publishedDate": "2026-12-19",
    "lengthCategory": "short",
    "durationSec": 65,
    "script": "今天我们来看看人工智能实验室里刚刚发生的一件新鲜事。最近，ScienceDaily AI & Math报道了一条关于“人工智能可以在一分钟内发现阿尔茨海默病的早期迹象”的新进展。具体是怎么回事呢？原来，科学家们正在开发一种人工智能驱动的筛查工具，只需分析人们的说话方式即可发现痴呆症和阿尔茨海默病的隐藏迹象。该技术可以在一分钟内检测出微妙的认知变化，可能比传统筛查方法早几年。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261219-bb05b56bdc.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261219-bb05b56bdc.mp3"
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
    "id": "daily-20261213-aed6a4f2b2",
    "topic": "科技",
    "title": "双子座流星雨将在一夜之间达到顶峰，成为今年最活跃的流星雨之一",
    "source": "BBC Science & Environment",
    "url": "https://www.bbc.co.uk/weather/articles/c6ge3pj23qe1o?at_medium=RSS&at_campaign=rss",
    "date": "2026-12-13",
    "publishedDate": "2026-12-13",
    "lengthCategory": "short",
    "durationSec": 54,
    "script": "今天的科技故事，带大家拆开现代工程里的一个巧妙设计。最近，BBC Science & Environment报道了一条关于“双子座流星雨将在一夜之间达到顶峰，成为今年最活跃的流星雨之一”的新进展。具体是怎么回事呢？原来，双子座流星雨即将达到顶峰，那么您有什么机会一睹双子座流星雨的风采呢。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一项大国工程和日常科技背后，都凝结着物理、材料和数学的智慧。留心观察身边的桥梁、列车和屏幕，你会发现科学就在脚下。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261213-aed6a4f2b2.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261213-aed6a4f2b2.mp3"
    }
  },
  {
    "id": "daily-20261213-d9435b160c",
    "topic": "科技",
    "title": "时间本身可能存在任何时钟都无法逃脱的微小缺陷",
    "source": "ScienceDaily Matter & Energy",
    "url": "https://www.sciencedaily.com/releases/2026/12/261212222916.htm",
    "date": "2026-12-13",
    "publishedDate": "2026-12-13",
    "lengthCategory": "short",
    "durationSec": 46,
    "script": "在我们的城市、海洋与天空背后，许多看不见的硬核科技正在安静运转。根据ScienceDaily Matter & Energy的最新分享，时间本身可能存在任何时钟都无法逃脱的微小缺陷。物理学家发现了一个令人惊讶的可能性：时间本身可能本质上是不确定的。两种非常规量子理论表明，即使是可以想象到的最完美的时钟，时空的微小波动也可能对精度造成根本性的限制。为什么这件事值得我们留意呢？因为它展示了科技领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261213-d9435b160c.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261213-d9435b160c.mp3"
    }
  },
  {
    "id": "daily-20261212-4d60be4de7",
    "topic": "科技",
    "title": "这种金属通常需要 1,800°F 才能重组。研究人员在室温下完成了这项工作",
    "source": "ScienceDaily Matter & Energy",
    "url": "https://www.sciencedaily.com/releases/2026/12/261209060230.htm",
    "date": "2026-12-12",
    "publishedDate": "2026-12-12",
    "lengthCategory": "short",
    "durationSec": 49,
    "script": "在我们的城市、海洋与天空背后，许多看不见的硬核科技正在安静运转。根据ScienceDaily Matter & Energy的最新分享，这种金属通常需要 1,800°F 才能重组。研究人员在室温下完成了这项工作。研究人员意外地发现，微小的金刚石尖端可以在室温下重组极耐热的金属，从而完成通常需要高温的任务。这一突破可能会开启修复材料的新方法，并有助于推动下一代微芯片的开发。为什么这件事值得我们留意呢？因为它展示了科技领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261212-4d60be4de7.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261212-4d60be4de7.mp3"
    }
  },
  {
    "id": "daily-20261212-691fd36461",
    "topic": "科技",
    "title": "调查发现剑桥溪流中的氨、磷酸盐和硝酸盐含量很高",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-survey-high-ammonia-phosphates-nitrates.html",
    "date": "2026-12-12",
    "publishedDate": "2026-12-12",
    "lengthCategory": "medium",
    "durationSec": 95,
    "script": "一项好的工程与科技，能把实验室里的物理原理变成守护生活的超级工具。今天我们要深入聊聊来自Phys.org Earth的一篇特别报道：调查发现剑桥溪流中的氨、磷酸盐和硝酸盐含量很高。故事要从研究人员观察到的具体线索说起：今年秋天，剑桥珍贵的白垩溪流中检测到氨、磷酸盐和硝酸盐含量达到惊人水平。安格利亚鲁斯金大学 (ARU) 的分析发现，剑桥一处地点的氨水平达到白垩溪建议阈值的 40 倍以上，而当地其他地点的硝酸盐和磷酸盐浓度则超过建议水平 10 倍以上。把这条线索放到整个科技的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？每一项大国工程和日常科技背后，都凝结着物理、材料和数学的智慧。留心观察身边的桥梁、列车和屏幕，你会发现科学就在脚下。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261212-691fd36461.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261212-691fd36461.mp3"
    }
  },
  {
    "id": "daily-20261211-f7428314b5",
    "topic": "科技",
    "title": "麻省理工学院的物理学家将一个大得惊人的物体推向了量子世界的边缘",
    "source": "ScienceDaily Matter & Energy",
    "url": "https://www.sciencedaily.com/releases/2026/12/261207182454.htm",
    "date": "2026-12-11",
    "publishedDate": "2026-12-11",
    "lengthCategory": "medium",
    "durationSec": 96,
    "script": "一项好的工程与科技，能把实验室里的物理原理变成守护生活的超级工具。今天我们要深入聊聊来自ScienceDaily Matter & Energy的一篇特别报道：麻省理工学院的物理学家将一个大得惊人的物体推向了量子世界的边缘。故事要从研究人员观察到的具体线索说起：麻省理工学院的物理学家仅通过测量一个令人惊讶的大物体的运动就将其带到了量子世界的边缘。研究人员利用激光和复杂的数据过滤，去除了大约人类头发宽度的机械光束中的大部分普通振动噪声。这一成就突破了量子物理学的界限，可以帮助科学家最终确定引力是否遵守量子规则。把这条线索放到整个科技的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？真正优秀的科技，不一定要看起来炫酷复杂，而是能稳稳当当地解决问题，让人们的生活更安全、更环保、更方便。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261211-f7428314b5.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261211-f7428314b5.mp3"
    }
  },
  {
    "id": "daily-20261211-704283a02e",
    "topic": "科技",
    "title": "拉伸钻石释放隐藏的量子力量",
    "source": "ScienceDaily Matter & Energy",
    "url": "https://www.sciencedaily.com/releases/2026/12/261202080928.htm",
    "date": "2026-12-11",
    "publishedDate": "2026-12-11",
    "lengthCategory": "short",
    "durationSec": 60,
    "script": "一项好的工程与科技，能把实验室里的物理原理变成守护生活的超级工具。最近，ScienceDaily Matter & Energy报道了一条关于“拉伸钻石释放隐藏的量子力量”的新进展。具体是怎么回事呢？原来，钻石中的微小缺陷可能成为新一代超灵敏量子传感器的基础。研究人员发现，拉伸或压缩钻石可以预见地改变这些缺陷发出的光，从而有效地将它们变成微观测量仪器。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一项大国工程和日常科技背后，都凝结着物理、材料和数学的智慧。留心观察身边的桥梁、列车和屏幕，你会发现科学就在脚下。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261211-704283a02e.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261211-704283a02e.mp3"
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
    "id": "daily-20261220-a6526008d5",
    "topic": "金融",
    "title": "伊朗以暴力和裸露为由禁售 GTA 6",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86215",
    "date": "2026-12-20",
    "publishedDate": "2026-12-20",
    "lengthCategory": "short",
    "durationSec": 41,
    "script": "用经济学家的眼光看生活，你会发现数字和价格背后有一套好玩的逻辑。根据Solidot 奇客科学的最新分享，伊朗以暴力和裸露为由禁售 GTA 6。伊朗游戏监管机构以暴力和裸露为由禁售 GTA 6。伊朗官员 Reza Ahmadi 称，游戏含有不适合儿童的性内容、吸毒以及非传统关系。为什么这件事值得我们留意呢？因为它展示了金融领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261220-a6526008d5.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261220-a6526008d5.mp3"
    }
  },
  {
    "id": "daily-20261217-4709e45969",
    "topic": "金融",
    "title": "气候损失和损害基金批准“历史性”第一笔付款",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-climate-loss-fund-historic-payments.html",
    "date": "2026-12-17",
    "publishedDate": "2026-12-17",
    "lengthCategory": "short",
    "durationSec": 42,
    "script": "买东西、存零花钱、管理资源，日常生活里的每个选择其实都藏着经济学智慧。根据Phys.org Earth的最新分享，气候损失和损害基金批准“历史性”第一笔付款。一家帮助脆弱国家应对气候灾难的国际基金周四宣布，已批准第一笔近 8400 万美元的付款，此举被誉为象征性的，但远远满足不了需要。为什么这件事值得我们留意呢？因为它展示了金融领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261217-4709e45969.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261217-4709e45969.mp3"
    }
  },
  {
    "id": "daily-20261217-96ab414674",
    "topic": "金融",
    "title": "中国碳排放预计十年来首次下降",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86193",
    "date": "2026-12-17",
    "publishedDate": "2026-12-17",
    "lengthCategory": "short",
    "durationSec": 46,
    "script": "用经济学家的眼光看生活，你会发现数字和价格背后有一套好玩的逻辑。根据Solidot 奇客科学的最新分享，中国碳排放预计十年来首次下降。全球碳计划预测，中国今年的化石来源二氧化碳排放量将下降 0.9% 至 123 亿公吨。能源与清洁空气研究中心也预计，除非年底煤炭使用量激增，否则中国今年的碳排放量将有所下降。为什么这件事值得我们留意呢？因为它展示了金融领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261217-96ab414674.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261217-96ab414674.mp3"
    }
  },
  {
    "id": "daily-20261216-a59cc1eebc",
    "topic": "金融",
    "title": "2026 年朝鲜黑客窃取的加密货币价值高达 74 亿美元",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86185",
    "date": "2026-12-16",
    "publishedDate": "2026-12-16",
    "lengthCategory": "medium",
    "durationSec": 94,
    "script": "钱和交易是怎么让全世界的人们互相合作的？今天我们来看一个有趣的金融故事。最近，Solidot 奇客科学报道了一条关于“2026 年朝鲜黑客窃取的加密货币价值高达 74 亿美元”的新进展。具体是怎么回事呢？原来，2026 年朝鲜黑客窃取的加密货币价值高达 74 亿美元，四倍多于 2025 年，占到了全年被盗加密货币的 83%。区块链分析公司T RM Labs 本周发布的报告指出，截至 12 月 7 日，今年黑客窃取的加密货币总额近 90 亿美元，较去年全年增长了 210%。金额暴涨的主要原因是最大加密货币交易所币安在今年 10 月被盗走 63.6 亿美元——其中半数被追回。朝鲜黑客盗取的加密货币份额一直在稳步上升：从 2020 年的 7% 增长至 2025 年的 63%，今年进一步达到了 83%。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？无论是古代的纸币还是现代的消费选择，守信用、看长远、不盲目跟风，都是跨越几百年依然管用的生活智慧。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261216-a59cc1eebc.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261216-a59cc1eebc.mp3"
    }
  },
  {
    "id": "daily-20261213-41b5248342",
    "topic": "金融",
    "title": "科学家破解了拯救生命的抗癌药物的大自然秘密配方",
    "source": "ScienceDaily Plants & Animals",
    "url": "https://www.sciencedaily.com/releases/2026/12/261212075349.htm",
    "date": "2026-12-13",
    "publishedDate": "2026-12-13",
    "lengthCategory": "short",
    "durationSec": 49,
    "script": "买东西、存零花钱、管理资源，日常生活里的每个选择其实都藏着经济学智慧。根据ScienceDaily Plants & Animals的最新分享，科学家破解了拯救生命的抗癌药物的大自然秘密配方。科学家们已经解开了生产强效抗癌药物的完整生物配方，并成功改造了烟草植物来生产这种药物。这一突破可能会改变紫杉醇的生产方式，从而有可能降低成本并扩大获得挽救生命的癌症治疗的机会。为什么这件事值得我们留意呢？因为它展示了金融领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261213-41b5248342.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261213-41b5248342.mp3"
    }
  },
  {
    "id": "daily-20261212-c73b94e27b",
    "topic": "金融",
    "title": "密码学能跟上人工智能的步伐吗？",
    "source": "TechXplore AI",
    "url": "https://techxplore.com/news/2026-12-cryptography-pace-ai.html",
    "date": "2026-12-12",
    "publishedDate": "2026-12-12",
    "lengthCategory": "short",
    "durationSec": 43,
    "script": "钱和交易是怎么让全世界的人们互相合作的？今天我们来看一个有趣的金融故事。根据TechXplore AI的最新分享，密码学能跟上人工智能的步伐吗？。每次我们在线支付、发送消息或登录银行帐户时，我们都会依靠加密技术来保护我们的信息并验证我们正在与谁通信。其中许多方法都是基于极难解决的数学问题。为什么这件事值得我们留意呢？因为它展示了金融领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261212-c73b94e27b.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261212-c73b94e27b.mp3"
    }
  },
  {
    "id": "daily-20261211-ef44f893a6",
    "topic": "金融",
    "title": "现代汽车排放的污染较少，但其尾气却含有令人惊讶的有毒物质",
    "source": "ScienceDaily Earth & Climate",
    "url": "https://www.sciencedaily.com/releases/2026/12/261209235651.htm",
    "date": "2026-12-11",
    "publishedDate": "2026-12-11",
    "lengthCategory": "medium",
    "durationSec": 97,
    "script": "钱和交易是怎么让全世界的人们互相合作的？今天我们来看一个有趣的金融故事。今天我们要深入聊聊来自ScienceDaily Earth & Climate的一篇特别报道：现代汽车排放的污染较少，但其尾气却含有令人惊讶的有毒物质。故事要从研究人员观察到的具体线索说起：研究人员发现了清洁汽车技术中隐藏的权衡：随着总体排放量的下降，潜在有害的化学物质在尾气中所占的比例越来越大。令人惊讶的是，在特定的驾驶条件下，与同类传统汽车相比，经过测试的混合动力车产生的某些有毒污染物要多得多，估计的健康风险也更高。把这条线索放到整个金融的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？懂得金融和经济知识，不是为了数钱，而是为了明白每一份劳动、每一份信任和每一次选择背后的价值，做自己时间和零花钱的聪明小主人。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261211-ef44f893a6.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261211-ef44f893a6.mp3"
    }
  },
  {
    "id": "daily-20261221-018a55fb9f",
    "topic": "地理",
    "title": "南极洲上空形成近50年来最大的臭氧空洞之一",
    "source": "ScienceDaily Earth & Climate",
    "url": "https://www.sciencedaily.com/releases/2026/12/261220024128.htm",
    "date": "2026-12-21",
    "publishedDate": "2026-12-21",
    "lengthCategory": "short",
    "durationSec": 62,
    "script": "地图上的每一条海岸线、每一座雪山，都有一段跨越百万年的地理传奇。最近，ScienceDaily Earth & Climate报道了一条关于“南极洲上空形成近50年来最大的臭氧空洞之一”的新进展。具体是怎么回事呢？原来，在异常强大且持续的极地涡旋的推动下，南极洲的臭氧空洞已扩大到近半个世纪以来最大的面积之一。然而卫星观测揭示了令人欣慰的消息：臭氧层的长期恢复仍在正常进行。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？跨越山海的地理故事告诉我们，哪怕相隔万里，不同大陆的气候与生态也紧紧相连。爱护我们身边的环境，就是在守护整颗蓝色星球。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261221-018a55fb9f.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261221-018a55fb9f.mp3"
    }
  },
  {
    "id": "daily-20261221-b0c8cb45f3",
    "topic": "地理",
    "title": "随着磷虾渔业的转变，南极海冰的消失重塑了海洋生态系统",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-antarctic-sea-ice-loss-reshapes.html",
    "date": "2026-12-21",
    "publishedDate": "2026-12-21",
    "lengthCategory": "medium",
    "durationSec": 72,
    "script": "地图上的每一条海岸线、每一座雪山，都有一段跨越百万年的地理传奇。最近，Phys.org Earth报道了一条关于“随着磷虾渔业的转变，南极海冰的消失重塑了海洋生态系统”的新进展。具体是怎么回事呢？原来，尽管南极洲地处偏远，但由于其对气候和养分流的全球影响，这片冰冷的大陆及其生态系统的发生与日常生活密切相关。它巨大的冰盖和周围的南大洋调节着整个地球的温度，其营养丰富的水域为浮游生物和其他微小生物提供了食物，这些生物构成了全球海洋食物网的基础。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？跨越山海的地理故事告诉我们，哪怕相隔万里，不同大陆的气候与生态也紧紧相连。爱护我们身边的环境，就是在守护整颗蓝色星球。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261221-b0c8cb45f3.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261221-b0c8cb45f3.mp3"
    }
  },
  {
    "id": "daily-20261220-cbf59369aa",
    "topic": "地理",
    "title": "生存并不意味着繁荣：对地球氧合的看法",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-surviving-perspective-earth-oxygenation.html",
    "date": "2026-12-20",
    "publishedDate": "2026-12-20",
    "lengthCategory": "short",
    "durationSec": 68,
    "script": "地图上的每一条海岸线、每一座雪山，都有一段跨越百万年的地理传奇。最近，Phys.org Biology报道了一条关于“生存并不意味着繁荣：对地球氧合的看法”的新进展。具体是怎么回事呢？原来，氧气对于当今地球上最复杂的生命至关重要。然而，我们星球的大气层并不总是富含氧气。数十亿年前，能够通过光合作用产生氧气的微生物出现在地球的海洋中。这些生物体，包括现代蓝细菌的祖先，最终帮助改变了地球的大气和表面环境。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？跨越山海的地理故事告诉我们，哪怕相隔万里，不同大陆的气候与生态也紧紧相连。爱护我们身边的环境，就是在守护整颗蓝色星球。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261220-cbf59369aa.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261220-cbf59369aa.mp3"
    }
  },
  {
    "id": "daily-20261220-f6aa6395ef",
    "topic": "地理",
    "title": "日本附近的强大力量如何帮助下加利福尼亚州脱离墨西哥",
    "source": "ScienceDaily Earth & Climate",
    "url": "https://www.sciencedaily.com/releases/2026/12/261214215233.htm",
    "date": "2026-12-20",
    "publishedDate": "2026-12-20",
    "lengthCategory": "short",
    "durationSec": 69,
    "script": "旋转地球仪，高山、深海、沙漠和季风正在地球表面上演跨越千里的联动。最近，ScienceDaily Earth & Climate报道了一条关于“日本附近的强大力量如何帮助下加利福尼亚州脱离墨西哥”的新进展。具体是怎么回事呢？原来，近1200万年前，日本附近强大的构造力可能帮助下加利福尼亚州与墨西哥大陆分离。先进的计算机模拟显示，两个相互作用的俯冲带在广阔的太平洋上产生了额外的压力，有可能将加利福尼亚湾的形成加速 30 至 8000 万年。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？地球不是一块块孤立拼图的堆砌，沙漠的风、大洋的流、高山的雪都在互相影响。读懂了地理，你手里的地图就会变成一部立体的地球百科全书。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261220-f6aa6395ef.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261220-f6aa6395ef.mp3"
    }
  },
  {
    "id": "daily-20261219-52e1dde8fb",
    "topic": "地理",
    "title": "史前粪便如何永远改变了地球上的生命",
    "source": "ScienceDaily Earth & Climate",
    "url": "https://www.sciencedaily.com/releases/2026/12/261214013835.htm",
    "date": "2026-12-19",
    "publishedDate": "2026-12-19",
    "lengthCategory": "short",
    "durationSec": 47,
    "script": "旋转地球仪，高山、深海、沙漠和季风正在地球表面上演跨越千里的联动。根据ScienceDaily Earth & Climate的最新分享，史前粪便如何永远改变了地球上的生命。地球生命史上最引人注目的转折点之一可能是由一种极其普通的东西推动的：粪便。科学家提出，大约 5.4 亿年前，动物粪便的积累推动了寒武纪生物大爆发，当时大多数主要动物群体开始出现。为什么这件事值得我们留意呢？因为它展示了地理领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261219-52e1dde8fb.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261219-52e1dde8fb.mp3"
    }
  },
  {
    "id": "daily-20261219-d67b3067e2",
    "topic": "地理",
    "title": "几十年后，最大的海洋鱼类之一返回英国水域——专家解释了原因",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-largest-ocean-fish-british-decades.html",
    "date": "2026-12-19",
    "publishedDate": "2026-12-19",
    "lengthCategory": "short",
    "durationSec": 40,
    "script": "今天我们跟着地理学家的脚步，去探索地球上一个奇特的角落。根据Phys.org Biology的最新分享，几十年后，最大的海洋鱼类之一返回英国水域——专家解释了原因。蓝鳍金枪鱼曾经是英国部分水域常见的景象，但在 20 世纪 60 年代基本上从英国和更广阔的东北大西洋消失。为什么这件事值得我们留意呢？因为它展示了地理领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261219-d67b3067e2.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261219-d67b3067e2.mp3"
    }
  },
  {
    "id": "daily-20261217-f6bcb48726",
    "topic": "地理",
    "title": "泰拉的离别镜头",
    "source": "NASA Earth Observatory",
    "url": "https://science.nasa.gov/earth/earth-observatory/terras-parting-shot/",
    "date": "2026-12-17",
    "publishedDate": "2026-12-17",
    "lengthCategory": "short",
    "durationSec": 35,
    "script": "地图上的每一条海岸线、每一座雪山，都有一段跨越百万年的地理传奇。根据NASA Earth Observatory的最新分享，泰拉的离别镜头。NASA 卫星最后一次拍摄了密西西比河三角洲的图像，结束了近 27 年对地球陆地、海洋和大气的观测。为什么这件事值得我们留意呢？因为它展示了地理领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261217-f6bcb48726.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261217-f6bcb48726.mp3"
    }
  },
  {
    "id": "daily-20261217-f623db9266",
    "topic": "地理",
    "title": "曼哈顿海滩地震的前 90 秒显示了松软的地面如何改变震动方向",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-seconds-manhattan-beach-quake-soft.html",
    "date": "2026-12-17",
    "publishedDate": "2026-12-17",
    "lengthCategory": "short",
    "durationSec": 68,
    "script": "地图上的每一条海岸线、每一座雪山，都有一段跨越百万年的地理传奇。最近，Phys.org Earth报道了一条关于“曼哈顿海滩地震的前 90 秒显示了松软的地面如何改变震动方向”的新进展。具体是怎么回事呢？原来，上个月末，许多洛杉矶地区的居民在吃完感恩节的剩菜时，被加利福尼亚州曼哈顿海滩附近发生的 5.0 级地震吓了一跳。最初的地震发生在 11 月 28 日上午 9 点 30 分，随后发生了 200 多次余震，其中一些震级相似。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？地球不是一块块孤立拼图的堆砌，沙漠的风、大洋的流、高山的雪都在互相影响。读懂了地理，你手里的地图就会变成一部立体的地球百科全书。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261217-f623db9266.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261217-f623db9266.mp3"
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
    "id": "daily-20261219-6683156344",
    "topic": "发明",
    "title": "Linux Mint 27 释出",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86207",
    "date": "2026-12-19",
    "publishedDate": "2026-12-19",
    "lengthCategory": "short",
    "durationSec": 65,
    "script": "当工程师遇到卡脖子的难题时，一个巧妙的小点子往往能打开全新的大门。最近，Solidot 奇客科学报道了一条关于“Linux Mint 27 释出”的新进展。具体是怎么回事呢？原来，代号为 Adrien 的 Linux Mint 27 释出，它是一个长期支持版本，将一直支持到 2031 年。主要变化包括：新日历应用 Clockenstein，一系列新的系统管理工具，恢复休眠模式，桌面环境 Cinnamon 6.8，等等。更多可查看官方公告。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？如果你在生活或学习中觉得某样东西用起来不够顺手，别急着抱怨，试着画张草图改一改——说不定下一个改变生活的发明就诞生在你的书桌上！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261219-6683156344.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261219-6683156344.mp3"
    }
  },
  {
    "id": "daily-20261219-b29793bf0b",
    "topic": "发明",
    "title": "研究表明，传统的斯里兰卡盐罐可能蕴藏着减少微塑料的线索",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/2026/12/a-traditional-sri-lankan-salt-pot-may-hold-clues-to-reducing-microplastics-study-reveals/",
    "date": "2026-12-19",
    "publishedDate": "2026-12-19",
    "lengthCategory": "short",
    "durationSec": 45,
    "script": "许多改变世界的伟大发明，最初都来自一次不经意的观察，或者对大自然本领的模仿。根据Mongabay Wildlife的最新分享，研究表明，传统的斯里兰卡盐罐可能蕴藏着减少微塑料的线索。科伦坡——斯里兰卡家庭世世代代依赖传统的lunu polkatta，一种用椰子壳制成的盐容器。在玻璃或塑料制成的容器进入当地厨房之前，盐罐是一种常见物品。为什么这件事值得我们留意呢？因为它展示了发明领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261219-b29793bf0b.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261219-b29793bf0b.mp3"
    }
  },
  {
    "id": "daily-20261216-5caf097736",
    "topic": "发明",
    "title": "尼安德特人曾用赭石处理兽皮",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86186",
    "date": "2026-12-16",
    "publishedDate": "2026-12-16",
    "lengthCategory": "short",
    "durationSec": 50,
    "script": "许多改变世界的伟大发明，最初都来自一次不经意的观察，或者对大自然本领的模仿。根据Solidot 奇客科学的最新分享，尼安德特人曾用赭石处理兽皮。考古学家在三件距今 51,000 年的皮革加工工具上发现了红赭石留下的痕迹。这表明生活在今天德国境内的尼安德特人曾使用赭石处理兽皮——可能是为延长兽皮使用寿命，使其在冰河时代能更好抵御潮湿，或者可能只是为了美观。为什么这件事值得我们留意呢？因为它展示了发明领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261216-5caf097736.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261216-5caf097736.mp3"
    }
  },
  {
    "id": "daily-20261215-0b8cdfecbc",
    "topic": "发明",
    "title": "针对微软 IIS 漏洞的攻击在扩大",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86170",
    "date": "2026-12-15",
    "publishedDate": "2026-12-15",
    "lengthCategory": "short",
    "durationSec": 49,
    "script": "今天我们要认识一项聪明又好玩的发明，看看它背后的灵感是从哪儿来的。根据Solidot 奇客科学的最新分享，针对微软 IIS 漏洞的攻击在扩大。微软上周的例行安全更新修复了高危漏洞 CVE-2026-142748 aka NemesIIS，该漏洞的风险评分为 9.8/10 分。在发布补丁数小时内，众多黑客组织就在 AI 工具帮助下对尚未及时打上补丁的 IIS 服务器展开攻击。为什么这件事值得我们留意呢？因为它展示了发明领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261215-0b8cdfecbc.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261215-0b8cdfecbc.mp3"
    }
  },
  {
    "id": "daily-20261213-be79873367",
    "topic": "发明",
    "title": "科学史上的今天（2013年）：碧昂丝在没有任何事先公告或宣传的情况下发行了…",
    "source": "维基百科 · 科学史上的今天",
    "url": "https://en.wikipedia.org/wiki/Beyonc%C3%A9",
    "date": "2026-12-13",
    "publishedDate": "2026-12-13",
    "lengthCategory": "medium",
    "durationSec": 95,
    "script": "今天我们要认识一项聪明又好玩的发明，看看它背后的灵感是从哪儿来的。今天我们要深入聊聊来自维基百科 · 科学史上的今天的一篇特别报道：科学史上的今天（2013年）：碧昂丝在没有任何事先公告或宣传的情况下发行了…。故事要从研究人员观察到的具体线索说起：碧昂斯·吉赛尔·诺尔斯-卡特是一位美国歌手、词曲作者、演员和女商人。她以其歌唱能力、艺术革新和现场表演而闻名，被广泛认为是 21 世纪最具文化意义的人物之一。碧昂丝因塑造流行音乐而被认为是有史以来最伟大的艺人之一。把这条线索放到整个发明的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？大发明家并不是永远不犯错的超人，他们只是比别人更善于观察细节，甚至能从一次实验失误或一只小动物身上找到灵感。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261213-be79873367.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261213-be79873367.mp3"
    }
  },
  {
    "id": "daily-20261221-4a00a6feb3",
    "topic": "生物",
    "title": "Asx 如何将染色质修饰酶引导至发育基因",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-asx-chromatin-enzyme-developmental-genes.html",
    "date": "2026-12-21",
    "publishedDate": "2026-12-21",
    "lengthCategory": "medium",
    "durationSec": 85,
    "script": "今天我们走进奇妙的生物圈，去认识一位身怀绝技的生命朋友。今天我们要深入聊聊来自Phys.org Biology的一篇特别报道：Asx 如何将染色质修饰酶引导至发育基因。故事要从研究人员观察到的具体线索说起：事实上我们体内的每个细胞都包含相同的基因组。然而，为了执行其特定功能，不同的细胞类型必须在正确的时间激活正确的基因，同时保持其他基因关闭。把这条线索放到整个生物的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？每一种生物都是历经千万年自然选择留下的生命奇迹。尊重生命、保护生物多样性，不仅是在保护动物和植物，也是在留住大自然最宝贵的智慧库。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261221-4a00a6feb3.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261221-4a00a6feb3.mp3"
    }
  },
  {
    "id": "daily-20261221-3b6ced3b9f",
    "topic": "生物",
    "title": "神经细胞中的一种蛋白质打破了捆绑规则",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-protein-nerve-cells-bundling.html",
    "date": "2026-12-21",
    "publishedDate": "2026-12-21",
    "lengthCategory": "short",
    "durationSec": 40,
    "script": "生命世界远比我们想象的更聪明，每一种生物身体里都藏着精妙的科学密码。根据Phys.org Biology的最新分享，神经细胞中的一种蛋白质打破了捆绑规则。你知道这个老把戏——一根树枝折断，但一捆树枝却很坚固。事实证明，我们的神经细胞也使用类似的想法，但有一个巧妙的转变。为什么这件事值得我们留意呢？因为它展示了生物领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261221-3b6ced3b9f.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261221-3b6ced3b9f.mp3"
    }
  },
  {
    "id": "daily-20261220-a21f5a18c9",
    "topic": "生物",
    "title": "基因组揭示了挪威古代酿酒酵母的独特历史",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-genomes-reveal-unique-history-norway.html",
    "date": "2026-12-20",
    "publishedDate": "2026-12-20",
    "lengthCategory": "short",
    "durationSec": 41,
    "script": "在地球数十亿年的生命演化中，动物、植物和微生物练就了令人惊叹的生存绝活。根据Phys.org Biology的最新分享，基因组揭示了挪威古代酿酒酵母的独特历史。几千年来，人们一直依靠酿酒酵母来制造食物和饮料。Kveik 是这种酵母的一个独特品种，在挪威西部世世代代都用来酿造啤酒。为什么这件事值得我们留意呢？因为它展示了生物领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261220-a21f5a18c9.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261220-a21f5a18c9.mp3"
    }
  },
  {
    "id": "daily-20261219-8972ab85fb",
    "topic": "生物",
    "title": "细菌马达如何在膜易位过程中捕获蛋白质",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-bacterial-motor-captures-proteins-membrane.html",
    "date": "2026-12-19",
    "publishedDate": "2026-12-19",
    "lengthCategory": "short",
    "durationSec": 45,
    "script": "生命世界远比我们想象的更聪明，每一种生物身体里都藏着精妙的科学密码。根据Phys.org Biology的最新分享，细菌马达如何在膜易位过程中捕获蛋白质。活细胞不断合成蛋白质，其中许多蛋白质必须穿过生物膜才能到达它们发挥功能的地方。在细菌中，许多未折叠的蛋白质链通过称为 SecYEG 的膜通道，这一过程称为易位。为什么这件事值得我们留意呢？因为它展示了生物领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261219-8972ab85fb.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261219-8972ab85fb.mp3"
    }
  },
  {
    "id": "daily-20261219-de4ebe2cc5",
    "topic": "生物",
    "title": "蝙蝠翅膀在飞行中具有双重作用，产生升力和调节热量损失",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-wings-duty-flight-generating-loss.html",
    "date": "2026-12-19",
    "publishedDate": "2026-12-19",
    "lengthCategory": "medium",
    "durationSec": 75,
    "script": "今天我们走进奇妙的生物圈，去认识一位身怀绝技的生命朋友。最近，Phys.org Biology报道了一条关于“蝙蝠翅膀在飞行中具有双重作用，产生升力和调节热量损失”的新进展。具体是怎么回事呢？原来，任何在寒冷天气中进行过训练的运动员都知道，气温下降会导致灵活性和整体表现下降。虽然人类可以使用多层衣服来保持身体热量，但动物运动员却依赖脂肪、羽毛和皮毛等生物绝缘体。但在动物王国中，有一种动物在表现出色的运动壮举时面临着独特的体温调节挑战：蝙蝠。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一种生物都是历经千万年自然选择留下的生命奇迹。尊重生命、保护生物多样性，不仅是在保护动物和植物，也是在留住大自然最宝贵的智慧库。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261219-de4ebe2cc5.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261219-de4ebe2cc5.mp3"
    }
  },
  {
    "id": "daily-20261218-2790a3480d",
    "topic": "生物",
    "title": "2.3 万年前埋在法国的女性携带了西伯利亚的 DNA",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86194",
    "date": "2026-12-18",
    "publishedDate": "2026-12-18",
    "lengthCategory": "medium",
    "durationSec": 75,
    "script": "在地球数十亿年的生命演化中，动物、植物和微生物练就了令人惊叹的生存绝活。最近，Solidot 奇客科学报道了一条关于“2.3 万年前埋在法国的女性携带了西伯利亚的 DNA”的新进展。具体是怎么回事呢？原来，研究人员测序了在法国发掘出的六具古代人类遗骸的基因组，意外发现其中一位女性有西伯利亚的血统。这位女性生活在 2.3 万年前的法国 Cuzoul de Vers。一位生活在 2.4 万年前、西伯利亚贝加尔湖附近 Mal’ta 遗址发现的人类遗骸携带有相似的西伯利亚血统。两地相距 6900 公里。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一种生物都是历经千万年自然选择留下的生命奇迹。尊重生命、保护生物多样性，不仅是在保护动物和植物，也是在留住大自然最宝贵的智慧库。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261218-2790a3480d.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261218-2790a3480d.mp3"
    }
  },
  {
    "id": "daily-20261218-11d20d653a",
    "topic": "生物",
    "title": "Anthropic 提供 1 亿美元去验证 AI 生成的生物学猜想",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86206",
    "date": "2026-12-18",
    "publishedDate": "2026-12-18",
    "lengthCategory": "long",
    "durationSec": 129,
    "script": "在地球数十亿年的生命演化中，动物、植物和微生物练就了令人惊叹的生存绝活。今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：Anthropic 提供 1 亿美元去验证 AI 生成的生物学猜想。故事要从研究人员观察到的具体线索说起：Anthropic 称其 Claude AI 智能体团队通过分析公开的基因组数据，仅用两个月时间就生成了数万个新生物学假说。Anthropic 将其中数百个假说汇成一份猜想集 Claude Conjectures，提供最高 1 亿美元的资金用于支持独立研究人员通过实验进行验证。每个获批项目将获得 12 万美元的初始资助资金，以及 10 万美元的 Claude 使用额度。研究人员如果能在六个月内公开分享其研究进展，有资格申请额外资金。相关猜想涵盖细菌、病毒、真菌、植物和动物等，部分猜想挑战了现有的生物学教科书。如 Claude 发现有证据显示部分生物体以五个或八个碱基为一组读取 DNA，而现有的理论认为 DNA 是以三个碱基一一组读取。把这条线索放到整个生物的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？每一种生物都是历经千万年自然选择留下的生命奇迹。尊重生命、保护生物多样性，不仅是在保护动物和植物，也是在留住大自然最宝贵的智慧库。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261218-11d20d653a.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261218-11d20d653a.mp3"
    }
  },
  {
    "id": "daily-20261217-efa62bc53d",
    "topic": "生物",
    "title": "DNA 拭子暗示雨林秃鹫的饮食确实多种多样，从微小的负鼠到抹香鲸",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-dna-swabs-hint-rainforest-vultures.html",
    "date": "2026-12-17",
    "publishedDate": "2026-12-17",
    "lengthCategory": "short",
    "durationSec": 61,
    "script": "在地球数十亿年的生命演化中，动物、植物和微生物练就了令人惊叹的生存绝活。最近，Phys.org Biology报道了一条关于“DNA 拭子暗示雨林秃鹫的饮食确实多种多样，从微小的负鼠到抹香鲸”的新进展。具体是怎么回事呢？原来，确定热带森林中的食腐鸟类吃什么可能是一项艰巨的任务。这主要是由于茂密的森林植被，这使得观察鸟类进食特别具有挑战性。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？从深海到森林，生命总能找到令人惊叹的出路。去公园或郊外时，带着安静和礼貌去观察小生物，你会发现一个热闹非凡的微观世界。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261217-efa62bc53d.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261217-efa62bc53d.mp3"
    }
  },
  {
    "id": "daily-20261221-8bb6055ff5",
    "topic": "大自然",
    "title": "我们现在知道侏罗纪时代听起来是什么样子了",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/short-article/2026/12/we-now-know-what-the-jurassic-era-sounded-like/",
    "date": "2026-12-21",
    "publishedDate": "2026-12-21",
    "lengthCategory": "short",
    "durationSec": 52,
    "script": "大自然是最神奇的设计师，风、雨、雷电和万物生灵每时每刻都在默契配合。最近，Mongabay Wildlife报道了一条关于“我们现在知道侏罗纪时代听起来是什么样子了”的新进展。具体是怎么回事呢？原来，科学家利用中国内蒙古发现的昆虫化石重现了侏罗纪时代森林的声音。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？大自然里的每一滴雨、每一只鸟、每一棵树都处在微妙的平衡之中。当我们学会像生态学家一样思考，就会更加懂得如何与自然温柔相处。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261221-8bb6055ff5.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261221-8bb6055ff5.mp3"
    }
  },
  {
    "id": "daily-20261221-36ad2babf5",
    "topic": "大自然",
    "title": "由于冬季风暴威胁圣诞节旅行，美国西北部数千人断电",
    "source": "BBC Science & Environment",
    "url": "https://www.bbc.co.uk/news/articles/cq6228l377mdo?at_medium=RSS&at_campaign=rss",
    "date": "2026-12-21",
    "publishedDate": "2026-12-21",
    "lengthCategory": "short",
    "durationSec": 36,
    "script": "今天的大自然探索，带大家去看看地球生态圈里的一场奇妙变化。根据BBC Science & Environment的最新分享，由于冬季风暴威胁圣诞节旅行，美国西北部数千人断电。随着数百万人出行过圣诞节，本周美国将迎来更多雨、雪和强风。为什么这件事值得我们留意呢？因为它展示了大自然领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261221-36ad2babf5.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261221-36ad2babf5.mp3"
    }
  },
  {
    "id": "daily-20261220-2bd746e8f3",
    "topic": "大自然",
    "title": "在我痛苦的一年里发现鸟鸣的秘密语言",
    "source": "BBC Science & Environment",
    "url": "https://www.bbc.co.uk/news/articles/c933gxxexlkpo?at_medium=RSS&at_campaign=rss",
    "date": "2026-12-20",
    "publishedDate": "2026-12-20",
    "lengthCategory": "short",
    "durationSec": 56,
    "script": "大自然是最神奇的设计师，风、雨、雷电和万物生灵每时每刻都在默契配合。最近，BBC Science & Environment报道了一条关于“在我痛苦的一年里发现鸟鸣的秘密语言”的新进展。具体是怎么回事呢？原来，英国广播公司 (BBC) 的维多利亚·吉尔 (Victoria Gill) 反思了鸟鸣声如何为人类提供舒适感背后的科学依据。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？大自然里的每一滴雨、每一只鸟、每一棵树都处在微妙的平衡之中。当我们学会像生态学家一样思考，就会更加懂得如何与自然温柔相处。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261220-2bd746e8f3.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261220-2bd746e8f3.mp3"
    }
  },
  {
    "id": "daily-20261220-575c19a732",
    "topic": "大自然",
    "title": "新的交互式地图显示厄尔尼诺现象如何重塑降雨和气温",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/short-article/2026/12/new-interactive-map-shows-how-el-nino-could-reshape-rainfall-and-temperatures/",
    "date": "2026-12-20",
    "publishedDate": "2026-12-20",
    "lengthCategory": "medium",
    "durationSec": 72,
    "script": "只要停下脚步仔细倾听和观察，森林、海洋和天空就会给你讲一段动人的自然故事。最近，Mongabay Wildlife报道了一条关于“新的交互式地图显示厄尔尼诺现象如何重塑降雨和气温”的新进展。具体是怎么回事呢？原来，一张新的在线地图显示了当前有记录以来最强的厄尔尼诺现象如何改变四大洲的降雨模式和温度。Mongabay Brasil 的 Amaitê Santos 报告称，该工具显示了截至 2027 年 6 月的每月情景预测，届时厄尔尼诺现象预计将消退。厄尔尼诺探索号，由法国-巴西公司建造。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？大自然里的每一滴雨、每一只鸟、每一棵树都处在微妙的平衡之中。当我们学会像生态学家一样思考，就会更加懂得如何与自然温柔相处。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261220-575c19a732.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261220-575c19a732.mp3"
    }
  },
  {
    "id": "daily-20261219-fddc35b526",
    "topic": "大自然",
    "title": "布拉格购物者从捷克森林抢购“不完美”圣诞树",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/short-article/2026/12/prague-shoppers-snap-up-imperfect-christmas-trees-from-czech-forests/",
    "date": "2026-12-19",
    "publishedDate": "2026-12-19",
    "lengthCategory": "short",
    "durationSec": 47,
    "script": "只要停下脚步仔细倾听和观察，森林、海洋和天空就会给你讲一段动人的自然故事。根据Mongabay Wildlife的最新分享，布拉格购物者从捷克森林抢购“不完美”圣诞树。布拉格（美联社）——长期以来，完美对称的针叶树似乎一直是捷克共和国圣诞节不可或缺的一部分。但布拉格的圣诞树购物者现在除了农场种植的那些风景如画的圣诞树之外，还有另一种选择。为什么这件事值得我们留意呢？因为它展示了大自然领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261219-fddc35b526.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261219-fddc35b526.mp3"
    }
  },
  {
    "id": "daily-20261219-71f2d5a344",
    "topic": "大自然",
    "title": "美国和欧洲的荒地管理者如何适应不断变化的气候",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-wildland-europe-climate.html",
    "date": "2026-12-19",
    "publishedDate": "2026-12-19",
    "lengthCategory": "medium",
    "durationSec": 84,
    "script": "今天的大自然探索，带大家去看看地球生态圈里的一场奇妙变化。今天我们要深入聊聊来自Phys.org Earth的一篇特别报道：美国和欧洲的荒地管理者如何适应不断变化的气候。故事要从研究人员观察到的具体线索说起：在美国西部，长期适应周期性野火的黄松林由于更频繁的高强度火灾而受到威胁。一些生态系统正在从混合针叶树的干燥森林转变为通常以入侵物种为主的草原或灌木丛。把这条线索放到整个大自然的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？不用等到去遥远的保护区，窗外的云朵、雨后的泥土和迁徙的候鸟，每天都在上演大自然的纪录片，等着细心的你去发现。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261219-71f2d5a344.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261219-71f2d5a344.mp3"
    }
  },
  {
    "id": "daily-20261218-a1d9ad3847",
    "topic": "大自然",
    "title": "Windows 11 KB5135566 问题可能需要用户重新安装操作系统",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86205",
    "date": "2026-12-18",
    "publishedDate": "2026-12-18",
    "lengthCategory": "short",
    "durationSec": 48,
    "script": "今天的大自然探索，带大家去看看地球生态圈里的一场奇妙变化。根据Solidot 奇客科学的最新分享，Windows 11 KB5135566 问题可能需要用户重新安装操作系统。大量用户报告了 Windows 11 累积更新 KB5135566 安装失败返回错误码 0x800f081f 的问题。微软证实了该 bug，表示解决问题可能需要用户重新安装操作系统。为什么这件事值得我们留意呢？因为它展示了大自然领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261218-a1d9ad3847.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261218-a1d9ad3847.mp3"
    }
  },
  {
    "id": "daily-20261217-ef14955d44",
    "topic": "大自然",
    "title": "Windows 将只支持 UEFI 固件不再支持旧的 BIOS",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86178",
    "date": "2026-12-17",
    "publishedDate": "2026-12-17",
    "lengthCategory": "medium",
    "durationSec": 107,
    "script": "今天的大自然探索，带大家去看看地球生态圈里的一场奇妙变化。今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：Windows 将只支持 UEFI 固件不再支持旧的 BIOS。故事要从研究人员观察到的具体线索说起：微软官方博客宣布，从 2027 年 1 月起 Windows Insider Preview 版本将只支持 UEFI 固件不再支持旧的 BIOS 固件。使用 BIOS 固件——其中包括第一代 Hyper-V 虚拟机——设备将不会收到新版本的推送，而新版本也将无法在这些设备上启动。微软此前已声明将停止支持 BIOS，Windows Server 2028 也将不支持 BIOS。从 BIOS 到 UEFI 的过渡已经持续了二十多年，微软现在认为完全停止支持 BIOS 的时机已经成熟。把这条线索放到整个大自然的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？不用等到去遥远的保护区，窗外的云朵、雨后的泥土和迁徙的候鸟，每天都在上演大自然的纪录片，等着细心的你去发现。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261217-ef14955d44.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261217-ef14955d44.mp3"
    }
  },
  {
    "id": "daily-20261221-60a7c2cba1",
    "topic": "简单政治",
    "title": "悼念：94位献身于自然的生命",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/2026/12/in-memoriam-94-lives-devoted-to-nature/",
    "date": "2026-12-21",
    "publishedDate": "2026-12-21",
    "lengthCategory": "medium",
    "durationSec": 76,
    "script": "今天我们来聊聊社区与公共生活里的一个好办法，看看大家是如何商量着把事情办好的。最近，Mongabay Wildlife报道了一条关于“悼念：94位献身于自然的生命”的新进展。具体是怎么回事呢？原来，2026 年又是保护损失显着的一年。他们包括 Raoni Metuktire、Birutė Galdikas、Peter Raven 和 Ted Turner 等世界知名人士，以及 Justin Claude Rakotoarisoa、Marcilene Liana Guajajara、Mona Khalil 和 Filip Damen 等不太知名的人士。莉迪亚·莫克林霍夫 (Lydia Möcklinghoff) 和阿列克辛·科罗格利安 (Alexine Keuroghlian) 等人花了数十年时间主要研究一个单一的。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？好的规则既有尺度又有温度，既讲公平又照顾弱者。从班级里的一次分工到城市里的一条坡道，每个人都能为更友善的世界出一份力。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261221-60a7c2cba1.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261221-60a7c2cba1.mp3"
    }
  },
  {
    "id": "daily-20261221-f7cab7917f",
    "topic": "简单政治",
    "title": "城市垃圾可以解释为什么库马西的城市玉米田磷含量更高",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-city-kumasi-urban-maize-fields.html",
    "date": "2026-12-21",
    "publishedDate": "2026-12-21",
    "lengthCategory": "short",
    "durationSec": 52,
    "script": "几百万人住在一起的城市和地球村，怎样才能既公平又温暖地运转？这离不开公共规则的智慧。根据Phys.org Earth的最新分享，城市垃圾可以解释为什么库马西的城市玉米田磷含量更高。在快速发展的西非城市中，城市耕作的土壤正在被城市自身的废物所富集，这或许是无意的。哥廷根大学的一个研究小组发现，加纳库马西玉米田表土的磷含量是城市化影响最强的地区的两倍多，磷是农作物的主要养分。为什么这件事值得我们留意呢？因为它展示了简单政治领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261221-f7cab7917f.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261221-f7cab7917f.mp3"
    }
  },
  {
    "id": "daily-20261218-3ffdd0b6f5",
    "topic": "简单政治",
    "title": "几乎没多少人吃了足够的水果",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86196",
    "date": "2026-12-18",
    "publishedDate": "2026-12-18",
    "lengthCategory": "short",
    "durationSec": 50,
    "script": "从一条斑马线到跨国合作公约，好的公共决定能让每一个普通人都受到照顾。根据Solidot 奇客科学的最新分享，几乎没多少人吃了足够的水果。多吃水果是健康建议中最少引起争议的一项，但根据发表在《The Lancet Public Health》期刊上的一项分析，没有多少人真正做到多吃水果。对全世界 204 个国家和地区的饮食情况的分析发现，每天水果摄入量达到 345 克的成年人比例不足 1%。为什么这件事值得我们留意呢？因为它展示了简单政治领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261218-3ffdd0b6f5.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261218-3ffdd0b6f5.mp3"
    }
  },
  {
    "id": "daily-20261217-e5b8d11592",
    "topic": "简单政治",
    "title": "为什么一些原住民投票支持厄瓜多尔亚苏尼保持石油供应",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/2026/12/why-some-indigenous-people-voted-to-keep-oil-flowing-in-ecuadors-yasuni/",
    "date": "2026-12-17",
    "publishedDate": "2026-12-17",
    "lengthCategory": "medium",
    "durationSec": 92,
    "script": "从一条斑马线到跨国合作公约，好的公共决定能让每一个普通人都受到照顾。今天我们要深入聊聊来自Mongabay Wildlife的一篇特别报道：为什么一些原住民投票支持厄瓜多尔亚苏尼保持石油供应。故事要从研究人员观察到的具体线索说起：Geoforum 最近发表的一篇论文发现，一些原住民社区对厄瓜多尔亚苏尼国家公园石油开采的接受程度取决于环境压力、未满足的需求以及根据石油项目的距离对成本和效益进行的计算分析。这些社区是投票维持该政策的社区之一。把这条线索放到整个简单政治的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？好的规则既有尺度又有温度，既讲公平又照顾弱者。从班级里的一次分工到城市里的一条坡道，每个人都能为更友善的世界出一份力。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261217-e5b8d11592.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261217-e5b8d11592.mp3"
    }
  },
  {
    "id": "daily-20261217-6cd5aca34a",
    "topic": "简单政治",
    "title": "科学史上的今天（1790年）：阿兹特克太阳石，现在是墨西哥文化的现代象征，…",
    "source": "维基百科 · 科学史上的今天",
    "url": "https://en.wikipedia.org/wiki/Aztec_sun_stone",
    "date": "2026-12-17",
    "publishedDate": "2026-12-17",
    "lengthCategory": "short",
    "durationSec": 53,
    "script": "从一条斑马线到跨国合作公约，好的公共决定能让每一个普通人都受到照顾。根据维基百科 · 科学史上的今天的最新分享，科学史上的今天（1790年）：阿兹特克太阳石，现在是墨西哥文化的现代象征，…。阿兹特克太阳石是墨西哥城国家人类学博物馆收藏的后经典墨西加晚期雕塑，也许是墨西加最著名的雕塑作品。它直径为 3.6 米（12 英尺），厚 98 厘米（39 英寸），重 24,590 公斤（54,210 磅）。为什么这件事值得我们留意呢？因为它展示了简单政治领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261217-6cd5aca34a.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261217-6cd5aca34a.mp3"
    }
  },
  {
    "id": "daily-20261215-90566a2c61",
    "topic": "简单政治",
    "title": "尼泊尔特别工作组希望新的资金来支付猴子伤害索赔",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/2026/12/nepal-task-force-wants-new-fund-to-pay-for-monkey-damage-claims/",
    "date": "2026-12-15",
    "publishedDate": "2026-12-15",
    "lengthCategory": "medium",
    "durationSec": 94,
    "script": "从一条斑马线到跨国合作公约，好的公共决定能让每一个普通人都受到照顾。今天我们要深入聊聊来自Mongabay Wildlife的一篇特别报道：尼泊尔特别工作组希望新的资金来支付猴子伤害索赔。故事要从研究人员观察到的具体线索说起：加德满都——2026 年 5 月，尼泊尔东部拉利古兰市宣布公共假期，以便居民可以将猴子赶出田地。在同一地区的 Kuruletenupa 村，近 300 个家庭因为无法与动物一起生活而放弃了他们的定居点。在尼泊尔西部的巴格隆和萨利安，农民已经完全停止耕作。把这条线索放到整个简单政治的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？好的规则既有尺度又有温度，既讲公平又照顾弱者。从班级里的一次分工到城市里的一条坡道，每个人都能为更友善的世界出一份力。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261215-90566a2c61.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261215-90566a2c61.mp3"
    }
  },
  {
    "id": "daily-20261215-16e96128aa",
    "topic": "简单政治",
    "title": "2025 年山火后，洛杉矶房屋和土壤中永远含有丰富的化学物质",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-chemicals-abundant-la-homes-soil.html",
    "date": "2026-12-15",
    "publishedDate": "2026-12-15",
    "lengthCategory": "short",
    "durationSec": 43,
    "script": "几百万人住在一起的城市和地球村，怎样才能既公平又温暖地运转？这离不开公共规则的智慧。根据Phys.org Earth的最新分享，2025 年山火后，洛杉矶房屋和土壤中永远含有丰富的化学物质。哈佛大学 T.H.陈公共卫生学院和哈佛大学约翰·A·保尔森工程与应用科学学院（哈佛大学 SEAS）。为什么这件事值得我们留意呢？因为它展示了简单政治领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261215-16e96128aa.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261215-16e96128aa.mp3"
    }
  },
  {
    "id": "daily-20261208-be1f717dba",
    "topic": "简单政治",
    "title": "研究认为冲浪保护法需要五项指导原则",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-surf-law-principles.html",
    "date": "2026-12-08",
    "publishedDate": "2026-12-08",
    "lengthCategory": "medium",
    "durationSec": 83,
    "script": "几百万人住在一起的城市和地球村，怎样才能既公平又温暖地运转？这离不开公共规则的智慧。今天我们要深入聊聊来自Phys.org Earth的一篇特别报道：研究认为冲浪保护法需要五项指导原则。故事要从研究人员观察到的具体线索说起：《海岸管理》杂志最近发表的一篇论文将杰西·赖布利希 (Jesse Reiblich) 在冲浪保护和法律方面的专业知识集中在冲浪线上。把这条线索放到整个简单政治的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？好的规则既有尺度又有温度，既讲公平又照顾弱者。从班级里的一次分工到城市里的一条坡道，每个人都能为更友善的世界出一份力。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261208-be1f717dba.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261208-be1f717dba.mp3"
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
