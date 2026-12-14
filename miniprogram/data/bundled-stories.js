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
    "id": "daily-20261214-15b37a160d",
    "topic": "科学",
    "title": "加州沿海水域创纪录高温",
    "source": "NASA Earth Observatory",
    "url": "https://science.nasa.gov/earth/earth-observatory/record-heat-in-californias-coastal-waters/",
    "date": "2026-12-14",
    "publishedDate": "2026-12-14",
    "lengthCategory": "medium",
    "durationSec": 76,
    "script": "在奇妙的科学世界里，往往藏着让人意想不到的真相。今天我们要深入聊聊来自NASA Earth Observatory的一篇特别报道：加州沿海水域创纪录高温。故事要从研究人员观察到的具体线索说起：厄尔尼诺现象在持续的海洋热浪之后到来，导致海面温度创下历史新高。把这条线索放到整个科学的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？你看，无论是大实验还是小观察，只要多问一句“为什么会这样”，平平无奇的生活角落也会变成你的科学实验室。今天听到的小原理，晚上吃饭时可以考考爸爸妈妈哦！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261214-15b37a160d.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261214-15b37a160d.mp3"
    }
  },
  {
    "id": "daily-20261214-841bb01b35",
    "topic": "科学",
    "title": "1985 年最后一次出现的喜马拉雅青蛙意外现身",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/short-article/2026/12/a-himalayan-frog-last-seen-in-1985-makes-an-unexpected-reappearance/",
    "date": "2026-12-14",
    "publishedDate": "2026-12-14",
    "lengthCategory": "medium",
    "durationSec": 96,
    "script": "如果把日常习以为常的现象放到放大镜下，你会发现一个好玩的科学问题。今天我们要深入聊聊来自Mongabay Wildlife的一篇特别报道：1985 年最后一次出现的喜马拉雅青蛙意外现身。故事要从研究人员观察到的具体线索说起：印度 Mongabay 的 Manish Chandra Mishra 报道称，印度研究人员证实在喜马拉雅山重新发现了一种 40 多年来没有记录的青蛙。德拉敦溪蛙 (Amolops chakrataensis) 此前仅通过 1985 年在查克拉塔 (Chakrata) 镇附近采集的单个标本得知，该镇距离约 65 公里（40 英里）。把这条线索放到整个科学的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？科学最迷人的地方，就是不把任何现象当成理所当然。下次在厨房、操场或雨后的路边看到奇怪的现象，不妨先提出一个猜想，再像科学家一样找证据验证它。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261214-841bb01b35.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261214-841bb01b35.mp3"
    }
  },
  {
    "id": "daily-20261213-615ebd96df",
    "topic": "科学",
    "title": "五千分之一的希格斯玻色子衰变可能揭示自然的基本秘密",
    "source": "ScienceDaily Matter & Energy",
    "url": "https://www.sciencedaily.com/releases/2026/12/261210215141.htm",
    "date": "2026-12-13",
    "publishedDate": "2026-12-13",
    "lengthCategory": "short",
    "durationSec": 69,
    "script": "如果把日常习以为常的现象放到放大镜下，你会发现一个好玩的科学问题。最近，ScienceDaily Matter & Energy报道了一条关于“五千分之一的希格斯玻色子衰变可能揭示自然的基本秘密”的新进展。具体是怎么回事呢？原来，物理学家发现了迄今为止最有力的证据，证明极其罕见的希格斯玻色子衰变可能有助于解开基本粒子如何获得质量的秘密。这些发现强化了粒子物理学的标准模型，并使科学家们更接近证实长期寻求的预测。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？科学最迷人的地方，就是不把任何现象当成理所当然。下次在厨房、操场或雨后的路边看到奇怪的现象，不妨先提出一个猜想，再像科学家一样找证据验证它。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261213-615ebd96df.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261213-615ebd96df.mp3"
    }
  },
  {
    "id": "daily-20261213-dcf3fbe2b9",
    "topic": "科学",
    "title": "新型塑料利用原子混沌来阻挡热量而不牺牲强度",
    "source": "ScienceDaily Matter & Energy",
    "url": "https://www.sciencedaily.com/releases/2026/12/261209235654.htm",
    "date": "2026-12-13",
    "publishedDate": "2026-12-13",
    "lengthCategory": "short",
    "durationSec": 47,
    "script": "今天我们来聊一个既有趣又可以跟家人一起讨论的科学新发现。根据ScienceDaily Matter & Energy的最新分享，新型塑料利用原子混沌来阻挡热量而不牺牲强度。研究人员发现了一种通过破坏原子水平的振动来减缓塑料中热量运动的方法，从而在不牺牲所需机械性能的情况下创造出阻燃材料。这一突破可能会导致从宇航服到节能住宅等各种产品的先进隔热技术。为什么这件事值得我们留意呢？因为它展示了科学领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261213-dcf3fbe2b9.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261213-dcf3fbe2b9.mp3"
    }
  },
  {
    "id": "daily-20261212-e20766668e",
    "topic": "科学",
    "title": "发现科学未知但渔民熟悉的鲨鱼",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/short-article/2026/12/finding-sharks-unknown-to-science-but-familiar-to-fishers-3/",
    "date": "2026-12-12",
    "publishedDate": "2026-12-12",
    "lengthCategory": "medium",
    "durationSec": 94,
    "script": "如果把日常习以为常的现象放到放大镜下，你会发现一个好玩的科学问题。今天我们要深入聊聊来自Mongabay Wildlife的一篇特别报道：发现科学未知但渔民熟悉的鲨鱼。故事要从研究人员观察到的具体线索说起：创始人简介：Mongabay 创始人 Rhett Ayers Butler 分享分析、观点和故事摘要的临时系列。斯里兰卡的一位渔民曾经向大卫·艾伯特保证，如果他第二天早上回来，就会有一条特别的鲨鱼在等着他。来自美国加利福尼亚州的海洋生物学家埃伯特向渔民展示了。把这条线索放到整个科学的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？你看，无论是大实验还是小观察，只要多问一句“为什么会这样”，平平无奇的生活角落也会变成你的科学实验室。今天听到的小原理，晚上吃饭时可以考考爸爸妈妈哦！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261212-e20766668e.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261212-e20766668e.mp3"
    }
  },
  {
    "id": "daily-20261212-83fb9c88b5",
    "topic": "科学",
    "title": "寒冷的天气有助于缓解忧郁症",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86147",
    "date": "2026-12-12",
    "publishedDate": "2026-12-12",
    "lengthCategory": "medium",
    "durationSec": 85,
    "script": "在奇妙的科学世界里，往往藏着让人意想不到的真相。最近，Solidot 奇客科学报道了一条关于“寒冷的天气有助于缓解忧郁症”的新进展。具体是怎么回事呢？原来，最近发表在《Molecular Psychiatry》和《Neuron》的两项研究调查了低温刺激/寒冷暴露对情绪的影响。前者认为寒冷暴露作为一种情绪调节的辅助手段具有一定潜力，而后者通过小鼠研究发现鼠脑中存在一个能对寒冷做出反应的神经回路，激活该回路有助于减轻抑郁等症状。第二项研究中，研究人员还对 40 名抑郁症患者展开初步的临床试验：实验组两周内每天对头部进行两小时寒冷​​刺激。结果显示，实验组相对于对照组，抑郁症状减轻更为明显。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？你看，无论是大实验还是小观察，只要多问一句“为什么会这样”，平平无奇的生活角落也会变成你的科学实验室。今天听到的小原理，晚上吃饭时可以考考爸爸妈妈哦！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261212-83fb9c88b5.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261212-83fb9c88b5.mp3"
    }
  },
  {
    "id": "daily-20261211-e039efa3e3",
    "topic": "科学",
    "title": "一种流行的超级食品可以帮助对抗维生素 B12 缺乏症",
    "source": "ScienceDaily Plants & Animals",
    "url": "https://www.sciencedaily.com/releases/2026/12/261209014632.htm",
    "date": "2026-12-11",
    "publishedDate": "2026-12-11",
    "lengthCategory": "medium",
    "durationSec": 91,
    "script": "在奇妙的科学世界里，往往藏着让人意想不到的真相。今天我们要深入聊聊来自ScienceDaily Plants & Animals的一篇特别报道：一种流行的超级食品可以帮助对抗维生素 B12 缺乏症。故事要从研究人员观察到的具体线索说起：通过控制光照条件，科学家将螺旋藻转化为可与牛肉媲美的生物活性维生素 B12 的可持续来源。这一突破可能有助于解决影响超过十亿人的普遍营养缺乏问题，同时减少对肉类和奶制品的依赖。把这条线索放到整个科学的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？科学最迷人的地方，就是不把任何现象当成理所当然。下次在厨房、操场或雨后的路边看到奇怪的现象，不妨先提出一个猜想，再像科学家一样找证据验证它。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261211-e039efa3e3.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261211-e039efa3e3.mp3"
    }
  },
  {
    "id": "daily-20261211-457ce07236",
    "topic": "科学",
    "title": "拉丁美洲社区押注于在不损害土壤的情况下种植粮食",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/2026/12/latin-american-communities-food-without-harming-soil/",
    "date": "2026-12-11",
    "publishedDate": "2026-12-11",
    "lengthCategory": "short",
    "durationSec": 70,
    "script": "今天我们来聊一个既有趣又可以跟家人一起讨论的科学新发现。最近，Mongabay Wildlife报道了一条关于“拉丁美洲社区押注于在不损害土壤的情况下种植粮食”的新进展。具体是怎么回事呢？原来，托马斯·德拉拉 (Thomás de Lara) 是巴西南部南里奥格兰德州的一位年轻农民。他继承了 1,100 公顷（约 2,700 英亩）的潘帕草原，这些草原在过去 60 年来一直属于他的家族。他们在那里放牧牲畜，并使用机械化耕作和化肥种植水稻、大豆和玉米。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？科学最迷人的地方，就是不把任何现象当成理所当然。下次在厨房、操场或雨后的路边看到奇怪的现象，不妨先提出一个猜想，再像科学家一样找证据验证它。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261211-457ce07236.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261211-457ce07236.mp3"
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
    "id": "daily-20261212-62f63e97aa",
    "topic": "航天",
    "title": "NASA 火星轨道器燃料耗尽，结束 25 年的任务",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86146",
    "date": "2026-12-12",
    "publishedDate": "2026-12-12",
    "lengthCategory": "long",
    "durationSec": 137,
    "script": "抬头望向星空，人类派出的航天器正在轨道和深空里执行新的任务。今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：NASA 火星轨道器燃料耗尽，结束 25 年的任务。故事要从研究人员观察到的具体线索说起：NASA 火星轨道器 Mars Odyssey 燃料耗尽，结束了逾 25 年的轨道探测任务，它创下环绕地球以外天体运行时间最长的飞行器纪录。Mars Odyssey 的名字致敬了库布里克（Stanley Kubrick）的电影《2001: A Space Odyssey》，于 2001 年 4 月 7 日搭乘波音的 Delta II 火箭从佛罗里达州卡纳维拉尔角发射升空，当年 10 月 24 日抵达火星，最终进入了一条距离火星表面 450 公里的极地轨道。在逾 25 年服役期间，它发现了火星极地附近大量的冰沉积物，为火星地表的漫游车提供了与地球通信的中继通信链路。Mars Odyssey 配有 4 个反作用轮，其中一个在 2013 年就失效，今年 11 月第二个反作用轮发生故障停止工作，它的姿态控制需要三个反作用轮，否则就需要动用消耗燃料的姿态控制推进器。这次故障加速了燃料的消耗。任务团队最终决定结束其任务。把这条线索放到整个航天的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？每一次航天任务的突破，都是把不可能变成可能的过程。也许十几年后，热爱科学的你也能参与设计飞向深空的下一代探测器！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261212-62f63e97aa.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261212-62f63e97aa.mp3"
    }
  },
  {
    "id": "daily-20261211-137c2cfeb5",
    "topic": "航天",
    "title": "国际空间站的多彩景色",
    "source": "NASA Image of the Day",
    "url": "https://www.nasa.gov/image-detail/iss075e0292191/",
    "date": "2026-12-11",
    "publishedDate": "2026-12-11",
    "lengthCategory": "medium",
    "durationSec": 76,
    "script": "来自航天发射场与空间站的新消息，带我们看看人类是如何一步步走向太空的。今天我们要深入聊聊来自NASA Image of the Day的一篇特别报道：国际空间站的多彩景色。故事要从研究人员观察到的具体线索说起：东南亚渔船和城市的彩色灯光照亮了这张国际空间站在地球上空运行时拍摄的长曝光照片。把这条线索放到整个航天的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？每一次航天任务的突破，都是把不可能变成可能的过程。也许十几年后，热爱科学的你也能参与设计飞向深空的下一代探测器！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261211-137c2cfeb5.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261211-137c2cfeb5.mp3"
    }
  },
  {
    "id": "daily-20261208-a33b8eb2f0",
    "topic": "航天",
    "title": "接近非洲之上",
    "source": "NASA Image of the Day",
    "url": "https://www.nasa.gov/image-detail/iss075e0279522/",
    "date": "2026-12-08",
    "publishedDate": "2026-12-08",
    "lengthCategory": "short",
    "durationSec": 31,
    "script": "每一次火箭点火和探测器飞行背后，都藏着航天工程师的巧妙构思。根据NASA Image of the Day的最新分享，接近非洲之上。11 月 26 日，进步 97 号货运飞船接近国际空间站。为什么这件事值得我们留意呢？因为它展示了航天领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261208-a33b8eb2f0.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261208-a33b8eb2f0.mp3"
    }
  },
  {
    "id": "daily-20261206-0269810c04",
    "topic": "航天",
    "title": "阿耳忒弥斯三号船员检查猎户座",
    "source": "NASA Image of the Day",
    "url": "https://www.nasa.gov/image-detail/afs-8-101-1331/",
    "date": "2026-12-06",
    "publishedDate": "2026-12-06",
    "lengthCategory": "short",
    "durationSec": 56,
    "script": "抬头望向星空，人类派出的航天器正在轨道和深空里执行新的任务。最近，NASA Image of the Day报道了一条关于“阿耳忒弥斯三号船员检查猎户座”的新进展。具体是怎么回事呢？原来，2026 年 11 月 17 日星期二，阿耳忒弥斯 III 号机组人员在参观位于佛罗里达州的 NASA 肯尼迪航天中心时，透过猎户座飞船的窗板微笑。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一次航天任务的突破，都是把不可能变成可能的过程。也许十几年后，热爱科学的你也能参与设计飞向深空的下一代探测器！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261206-0269810c04.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261206-0269810c04.mp3"
    }
  },
  {
    "id": "daily-20261204-11cb51e6d9",
    "topic": "航天",
    "title": "宇航员安装 IROSA",
    "source": "NASA Image of the Day",
    "url": "https://www.nasa.gov/image-detail/gmt310_00_18_for-csa_joshua-kutryk_1021_eva101-anil-cam-6/",
    "date": "2026-12-04",
    "publishedDate": "2026-12-04",
    "lengthCategory": "short",
    "durationSec": 53,
    "script": "抬头望向星空，人类派出的航天器正在轨道和深空里执行新的任务。最近，NASA Image of the Day报道了一条关于“宇航员安装 IROSA”的新进展。具体是怎么回事呢？原来，2026 年，另外部署了两个国际空间站滚出式太阳能电池阵列 (IROSA)，将研究和运营所需的电力增加了 160 千瓦以上。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一次航天任务的突破，都是把不可能变成可能的过程。也许十几年后，热爱科学的你也能参与设计飞向深空的下一代探测器！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261204-11cb51e6d9.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261204-11cb51e6d9.mp3"
    }
  },
  {
    "id": "daily-20261203-fbe51ce5be",
    "topic": "航天",
    "title": "亚马逊与 Blue Origin 签订 120 次发射合同",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86068",
    "date": "2026-12-03",
    "publishedDate": "2026-12-03",
    "lengthCategory": "short",
    "durationSec": 56,
    "script": "来自航天发射场与空间站的新消息，带我们看看人类是如何一步步走向太空的。根据Solidot 奇客科学的最新分享，亚马逊与 Blue Origin 签订 120 次发射合同。Jeff Bezos 的亚马逊与其私人火箭公司 Blue Origin 周四签订了 120 次发射合同，计划将逾 5000 颗亚马逊下一代宽带卫星送入轨道。发射计划将始于 2029 年，首先是使用现有的 New Glenn 7×2 火箭执行 50 次发射，然后是使用尚未经过飞行测试的更强大的新火箭 New Glenn 9×4 执行 70 次发射。为什么这件事值得我们留意呢？因为它展示了航天领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261203-fbe51ce5be.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261203-fbe51ce5be.mp3"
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
    "id": "daily-20261212-ea196ac39a",
    "topic": "太空",
    "title": "地球的存在可能归功于垂死恒星上的巨大磁暴",
    "source": "ScienceDaily Matter & Energy",
    "url": "https://www.sciencedaily.com/releases/2026/12/261210215145.htm",
    "date": "2026-12-12",
    "publishedDate": "2026-12-12",
    "lengthCategory": "short",
    "durationSec": 66,
    "script": "用空间望远镜看向浩瀚宇宙，远方的星球远比科幻故事还要奇妙。最近，ScienceDaily Matter & Energy报道了一条关于“地球的存在可能归功于垂死恒星上的巨大磁暴”的新进展。具体是怎么回事呢？原来，强大的磁暴和红巨星米拉的巨大喷发揭示了一种先前被忽视的机制，该机制将恒星、行星和生命的组成部分传播到整个银河系。这一发现挑战了数十年的天文学思维，并可能改写我们宇宙起源的部分故事。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？宇宙浩瀚无垠，人类目前读懂的还只是万里星空中的小小一页。保持对夜空的好奇，每次抬头看星星时，你也在和天文学家一起眺望宇宙的历史。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261212-ea196ac39a.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261212-ea196ac39a.mp3"
    }
  },
  {
    "id": "daily-20261211-a828fe881e",
    "topic": "太空",
    "title": "土星冰冷的卫星可能使外星生命更容易被发现",
    "source": "ScienceDaily Plants & Animals",
    "url": "https://www.sciencedaily.com/releases/2026/12/261207182459.htm",
    "date": "2026-12-11",
    "publishedDate": "2026-12-11",
    "lengthCategory": "medium",
    "durationSec": 96,
    "script": "在距离地球几亿公里甚至几光年外的宇宙深处，天文学家又捕捉到了新的线索。今天我们要深入聊聊来自ScienceDaily Plants & Animals的一篇特别报道：土星冰冷的卫星可能使外星生命更容易被发现。故事要从研究人员观察到的具体线索说起：土星的卫星土卫二可能有一种自然机制，可以使寻找外星生命变得更加容易。研究人员发现，来自隐藏海洋的水滴经历了冷冻和破碎过程，将化学化合物分离并浓缩成单个冰粒。如果月球冰壳下方存在生命，其分子特征可能集中在这些粒子的一小部分中。把这条线索放到整个太空的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？宇宙浩瀚无垠，人类目前读懂的还只是万里星空中的小小一页。保持对夜空的好奇，每次抬头看星星时，你也在和天文学家一起眺望宇宙的历史。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261211-a828fe881e.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261211-a828fe881e.mp3"
    }
  },
  {
    "id": "daily-20261209-1d160a6bac",
    "topic": "太空",
    "title": "Roman 望远镜发布首批图像",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86113",
    "date": "2026-12-09",
    "publishedDate": "2026-12-09",
    "lengthCategory": "medium",
    "durationSec": 75,
    "script": "用空间望远镜看向浩瀚宇宙，远方的星球远比科幻故事还要奇妙。最近，Solidot 奇客科学报道了一条关于“Roman 望远镜发布首批图像”的新进展。具体是怎么回事呢？原来，NASA 公布了 Nancy Grace Roman 太空望远镜发回的首批七张照片。Roman 望远镜耗资 43 亿美元，于 8 月 30 日使用 SpaceX 重型火箭 Falcon Heavy 成功发射，之后花了三个月时间飞抵日地之间的 L2 拉格朗日点。L2 点位于地球背向太阳一侧约 150 万公里处，是一个引力稳定的位置。望远镜预计将于 1 月初正式开始科学观测。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？宇宙浩瀚无垠，人类目前读懂的还只是万里星空中的小小一页。保持对夜空的好奇，每次抬头看星星时，你也在和天文学家一起眺望宇宙的历史。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261209-1d160a6bac.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261209-1d160a6bac.mp3"
    }
  },
  {
    "id": "daily-20261208-a8c65a72fb",
    "topic": "太空",
    "title": "美国宇航局罗马太空望远镜首张图像揭晓",
    "source": "NASA Image of the Day",
    "url": "https://www.nasa.gov/image-detail/nasa-reveals-first-roman-space-telescopeimages-at-agu-2026/",
    "date": "2026-12-08",
    "publishedDate": "2026-12-08",
    "lengthCategory": "short",
    "durationSec": 62,
    "script": "在距离地球几亿公里甚至几光年外的宇宙深处，天文学家又捕捉到了新的线索。最近，NASA Image of the Day报道了一条关于“美国宇航局罗马太空望远镜首张图像揭晓”的新进展。具体是怎么回事呢？原来，美国宇航局 (NASA) 在加利福尼亚州旧金山莫斯康中心举行的美国地球物理联盟 (AGU) 2026 年年会上公布了南希·格雷斯·罗马太空望远镜的第一批图像，该年会是重要的地球和空间科学会议。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？从太阳系的行星风暴到遥远星系的脉冲信号，每一束穿越太空来到地球的光，都在告诉我们地球家园是多么独特而珍贵。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261208-a8c65a72fb.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261208-a8c65a72fb.mp3"
    }
  },
  {
    "id": "daily-20261205-a2084434e4",
    "topic": "太空",
    "title": "天问二号完成首次小行星采样",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86087",
    "date": "2026-12-05",
    "publishedDate": "2026-12-05",
    "lengthCategory": "short",
    "durationSec": 59,
    "script": "在距离地球几亿公里甚至几光年外的宇宙深处，天文学家又捕捉到了新的线索。根据Solidot 奇客科学的最新分享，天问二号完成首次小行星采样。国家航天局报告，天问二号探测器于 2026 年 12 月 5 日对小行星 2016HO3 实施首次采样，成功获取到小行星样品。当天 07 时 30 分，探测器在距离小行星 30 米高度，通过自主导航与控制完成与小行星转动速度、姿态匹配和采样区位置对准，竖直下降并高精度接触采样区，使用激励采样装置获取样品，之后顺利复飞。为什么这件事值得我们留意呢？因为它展示了太空领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261205-a2084434e4.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261205-a2084434e4.mp3"
    }
  },
  {
    "id": "daily-20261204-104d939b4e",
    "topic": "太空",
    "title": "韦伯揭示了超新星遗迹的新细节",
    "source": "NASA Image of the Day",
    "url": "https://www.nasa.gov/image-detail/cas-a-webb-miri/",
    "date": "2026-12-04",
    "publishedDate": "2026-12-04",
    "lengthCategory": "medium",
    "durationSec": 82,
    "script": "今天我们的太空望远镜对准了宇宙深处，去看看那里的星辰与行星。今天我们要深入聊聊来自NASA Image of the Day的一篇特别报道：韦伯揭示了超新星遗迹的新细节。故事要从研究人员观察到的具体线索说起：美国宇航局的詹姆斯·韦伯太空望远镜揭示了构成仙后座 A 的炽热尘埃。其尘埃的成分为了解仙后座 A 的原始恒星结构提供了线索。把这条线索放到整个太空的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？宇宙浩瀚无垠，人类目前读懂的还只是万里星空中的小小一页。保持对夜空的好奇，每次抬头看星星时，你也在和天文学家一起眺望宇宙的历史。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261204-104d939b4e.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261204-104d939b4e.mp3"
    }
  },
  {
    "id": "daily-20261214-dcd530839e",
    "topic": "AI",
    "title": "法国计划新建 14 座核反应堆",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86160",
    "date": "2026-12-14",
    "publishedDate": "2026-12-14",
    "lengthCategory": "medium",
    "durationSec": 107,
    "script": "今天我们来看看人工智能实验室里刚刚发生的一件新鲜事。今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：法国计划新建 14 座核反应堆。故事要从研究人员观察到的具体线索说起：法国在 2022 年 2 月宣布将新建六座反应堆，现在法国总统 Emmanuel Macron 确认再建造八座新一代欧洲压水反应堆。新建核反应堆总数达到 14 座。Macron 称法国的核能复兴计划对增强法国的工业竞争力、创造就业机会以及实现气候目标至关重要。他认为在 AI 竞争中法国充足的电力供应是一大优势。法国目前正在运行的核反应堆共 57 座，首批六座新反应堆计划于 2038 年至 2043 年间投入使用。把这条线索放到整个AI的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？当AI帮科学家处理海量数据时，人类就能腾出更多精力去思考更有创造力的问题。善用工具、独立思考，你也能和AI一起探索未知世界。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261214-dcd530839e.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261214-dcd530839e.mp3"
    }
  },
  {
    "id": "daily-20261214-7e71d37c02",
    "topic": "AI",
    "title": "调查显示 92% 的 Web 开发者使用 AI",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86159",
    "date": "2026-12-14",
    "publishedDate": "2026-12-14",
    "lengthCategory": "long",
    "durationSec": 121,
    "script": "今天我们来看看人工智能实验室里刚刚发生的一件新鲜事。今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：调查显示 92% 的 Web 开发者使用 AI。故事要从研究人员观察到的具体线索说起：一项对 291 名开发者、设计师、内容编辑等 CMS 用户的小规模 CMS 现状调查发现，92% 的受访者将 AI 与 CMS 结合使用，6% 的受访者甚至表示会让一个智能体发布所有内容。66% 的受访者表示为了在 ChatGPT、Perplexity 和 Google AI Overviews 等 AI 工具的回答中表现更好而改变了内容。受访者更青睐 Statamic、Craft CMS 和 October CMS 等小型 CMS，WordPress 正在大量流失用户，离开它的受访者人数远多于选择使用它的人数。还有很多受访者不使用 CMS 而是建立静态网站或使用 AI 构建的网站。把这条线索放到整个AI的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261214-7e71d37c02.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261214-7e71d37c02.mp3"
    }
  },
  {
    "id": "daily-20261213-63da6e093c",
    "topic": "AI",
    "title": "在呼吁减缓人工智能竞赛的呼声日益高涨之际，OpenAI 推出了新模型",
    "source": "TechXplore AI",
    "url": "https://techxplore.com/news/2026-12-openai-ai.html",
    "date": "2026-12-13",
    "publishedDate": "2026-12-13",
    "lengthCategory": "medium",
    "durationSec": 88,
    "script": "人工智能不仅能聊天和画画，科学家正教它学习解决真正的科学难题。今天我们要深入聊聊来自TechXplore AI的一篇特别报道：在呼吁减缓人工智能竞赛的呼声日益高涨之际，OpenAI 推出了新模型。故事要从研究人员观察到的具体线索说起：ChatGPT 制造商 OpenAI 周五发布了一种新模型，该公司表示，在许多类型的任务上效率更高，同时也优先考虑安全性，因为该行业放慢开发速度的压力越来越大。把这条线索放到整个AI的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261213-63da6e093c.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261213-63da6e093c.mp3"
    }
  },
  {
    "id": "daily-20261213-3639eb20f4",
    "topic": "AI",
    "title": "德州拟建数据中心项目大部分未找到客户",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86153",
    "date": "2026-12-13",
    "publishedDate": "2026-12-13",
    "lengthCategory": "short",
    "durationSec": 49,
    "script": "当计算机拥有了向海量数据学习的本领，它会怎样帮人类观察世界呢？根据Solidot 奇客科学的最新分享，德州拟建数据中心项目大部分未找到客户。德州电网运营商 The Electric Reliability Council of Texa 表示，拟建数据中心项目大部分未找到客户，引发了 AI 热中数据中心项目财务可行性上的质疑。在申请电力供应的 429 个拟建项目中 67% 属于尚未找到客户的情况。为什么这件事值得我们留意呢？因为它展示了AI领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261213-3639eb20f4.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261213-3639eb20f4.mp3"
    }
  },
  {
    "id": "daily-20261212-fee14b441f",
    "topic": "AI",
    "title": "从数据中心到棒球场，人工智能从轨道上发现施工情况并预测其何时完工",
    "source": "TechXplore AI",
    "url": "https://techxplore.com/news/2026-12-centers-baseball-fields-ai-orbit.html",
    "date": "2026-12-12",
    "publishedDate": "2026-12-12",
    "lengthCategory": "medium",
    "durationSec": 93,
    "script": "人工智能不仅能聊天和画画，科学家正教它学习解决真正的科学难题。今天我们要深入聊聊来自TechXplore AI的一篇特别报道：从数据中心到棒球场，人工智能从轨道上发现施工情况并预测其何时完工。故事要从研究人员观察到的具体线索说起：大约有 17,000 颗卫星绕地球运行，足以生成整个地球的持续图像流。那些原本可能被忽视的变化，例如在发展中国家建立大型数据中心或雨林因非法采伐而逐渐消失，可以通过环绕全球的摄像机检测到。把这条线索放到整个AI的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261212-fee14b441f.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261212-fee14b441f.mp3"
    }
  },
  {
    "id": "daily-20261212-92e204dc86",
    "topic": "AI",
    "title": "人工智能在创意写作方面击败了人类，但有一个令人惊讶的弱点",
    "source": "ScienceDaily AI & Math",
    "url": "https://www.sciencedaily.com/releases/2026/12/261209235637.htm",
    "date": "2026-12-12",
    "publishedDate": "2026-12-12",
    "lengthCategory": "short",
    "durationSec": 65,
    "script": "今天我们来看看人工智能实验室里刚刚发生的一件新鲜事。最近，ScienceDaily AI & Math报道了一条关于“人工智能在创意写作方面击败了人类，但有一个令人惊讶的弱点”的新进展。具体是怎么回事呢？原来，科学家发现，人类和人工智能为创造性任务带来了令人惊讶的互补优势，人工智能增强了想象力，而人类则保留了多样性。他们共同努力，实现了创造力和原创性的平衡，这是任何一方单独都无法比拟的。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261212-92e204dc86.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261212-92e204dc86.mp3"
    }
  },
  {
    "id": "daily-20261211-4fa868e9d0",
    "topic": "AI",
    "title": "问答：我们部署的人工智能系统过于自信——训练它们提供人们喜欢的答案是问题的…",
    "source": "TechXplore AI",
    "url": "https://techxplore.com/news/2026-12-qa-ai-deploy-overconfident-people.html",
    "date": "2026-12-11",
    "publishedDate": "2026-12-11",
    "lengthCategory": "medium",
    "durationSec": 88,
    "script": "人工智能不仅能聊天和画画，科学家正教它学习解决真正的科学难题。今天我们要深入聊聊来自TechXplore AI的一篇特别报道：问答：我们部署的人工智能系统过于自信——训练它们提供人们喜欢的答案是问题的…。故事要从研究人员观察到的具体线索说起：当人工智能系统说它有 90% 的置信度时，它在大约 90% 的情况下应该是正确的。但实际上，情况往往并非如此，而且这种差距也并非偶然。把这条线索放到整个AI的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261211-4fa868e9d0.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261211-4fa868e9d0.mp3"
    }
  },
  {
    "id": "daily-20261211-40eb74e37f",
    "topic": "AI",
    "title": "下一个大型减肥药已经引发了意想不到的安全问题",
    "source": "ScienceDaily AI & Math",
    "url": "https://www.sciencedaily.com/releases/2026/12/261209060250.htm",
    "date": "2026-12-11",
    "publishedDate": "2026-12-11",
    "lengthCategory": "short",
    "durationSec": 69,
    "script": "今天我们来看看人工智能实验室里刚刚发生的一件新鲜事。最近，ScienceDaily AI & Math报道了一条关于“下一个大型减肥药已经引发了意想不到的安全问题”的新进展。具体是怎么回事呢？原来，瑞他鲁肽是一种实验性的下一代减肥药，尚未获得 FDA 的批准，但成千上万的人已经通过灰色市场获得了未经批准的版本。宾夕法尼亚大学的研究人员使用人工智能分析了近 15 万条 Reddit 帖子和评论，发现了与临床试验结果不同的令人惊讶的报告症状模式。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261211-40eb74e37f.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261211-40eb74e37f.mp3"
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
    "id": "daily-20261210-0f9040efd3",
    "topic": "科技",
    "title": "Google 称 13 台量子计算机能在 21 秒内破解一个比特币私钥",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86133",
    "date": "2026-12-10",
    "publishedDate": "2026-12-10",
    "lengthCategory": "medium",
    "durationSec": 97,
    "script": "一项好的工程与科技，能把实验室里的物理原理变成守护生活的超级工具。最近，Solidot 奇客科学报道了一条关于“Google 称 13 台量子计算机能在 21 秒内破解一个比特币私钥”的新进展。具体是怎么回事呢？原来，Google Quantum AI 和瑞典皇家理工学院的研究人员发表论文估计，13 台联网量子计算机可在 21 秒内破解比特币私钥；将在交易确认前恢复私钥的理论概率从 61.4% 提高至 96.6%。当然目前量子计算机还不存在，而比特币开发者也在探索转向后量子加密技术。研究人员估计，使用单台预准备好的量子计算机恢复私钥需要 292 秒，通过将工作负载分配给多台量子机器破解时间可缩短至 21 秒。比特币平均每 10 分钟产生一个区块，研究人员的数学模型显示，在交易确认前恢复私钥的概率将从 61.4% 跃升至 96.6%。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？真正优秀的科技，不一定要看起来炫酷复杂，而是能稳稳当当地解决问题，让人们的生活更安全、更环保、更方便。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261210-0f9040efd3.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261210-0f9040efd3.mp3"
    }
  },
  {
    "id": "daily-20261209-9bf090e5ca",
    "topic": "科技",
    "title": "亚马逊、微软和 Google 拥有的 IPv4 地址数超过五角大楼",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86120",
    "date": "2026-12-09",
    "publishedDate": "2026-12-09",
    "lengthCategory": "medium",
    "durationSec": 104,
    "script": "一项好的工程与科技，能把实验室里的物理原理变成守护生活的超级工具。最近，Solidot 奇客科学报道了一条关于“亚马逊、微软和 Google 拥有的 IPv4 地址数超过五角大楼”的新进展。具体是怎么回事呢？原来，根据 IPinfo 的最新报告《State of the Internet 2026》：截至 2026 年 2 月亚马逊、微软和 Google 拥有的 IPv4 地址数超过五角大楼（T-Mobile 当月向亚马逊出售了 918 万个地址），到 2026 年 11 月 1 日这三大云计算巨头拥有 3.056 亿个 IPv4 地址，而五角大楼拥有 2.99 亿个地址；全球 65% 的 IPv4 路由地址空间已被网络路由验证机制覆盖，其中中国的比例从 3.7% 提升至 83.0%，而韩国仍然低于 4%；62% 的 SSH 服务器支持后量子密钥交换，而一年前这一比例是 44%；尼日尔 60.1% 的网络请求来自 Starlink；伊朗断网时长 1,940 小时；多数断网的原因是因为断电；等等。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？真正优秀的科技，不一定要看起来炫酷复杂，而是能稳稳当当地解决问题，让人们的生活更安全、更环保、更方便。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261209-9bf090e5ca.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261209-9bf090e5ca.mp3"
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
    "id": "daily-20261209-0bb4777192",
    "topic": "金融",
    "title": "因 AI 导致的芯片供应短缺新车价格将上涨",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86122",
    "date": "2026-12-09",
    "publishedDate": "2026-12-09",
    "lengthCategory": "medium",
    "durationSec": 90,
    "script": "钱和交易是怎么让全世界的人们互相合作的？今天我们来看一个有趣的金融故事。最近，Solidot 奇客科学报道了一条关于“因 AI 导致的芯片供应短缺新车价格将上涨”的新进展。具体是怎么回事呢？原来，在 AI 热下，汽车公司在争夺芯片供应上无法与科技公司相抗衡，2027 年新车的平均成本将增加 300 美元。芯片短缺尚未导致汽车生产普遍出现延误，但日本斯巴鲁公司在今年 10 月和 11 月就因为芯片短缺而被迫让其美国工厂停产数日。汽车公司在采购芯片上无法赶上科技公司，因为科技公司愿意支付十倍于正常市场价格的费用购买芯片。汽车制造商采取了部分措施以防止严重的芯片短缺危机重演，包括囤积特定芯片，以及重新设计系统减少对供应最紧缺芯片的依赖。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？无论是古代的纸币还是现代的消费选择，守信用、看长远、不盲目跟风，都是跨越几百年依然管用的生活智慧。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261209-0bb4777192.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261209-0bb4777192.mp3"
    }
  },
  {
    "id": "daily-20261208-a499c1323f",
    "topic": "金融",
    "title": "韩国支付服务 PAYCO 570 万用户信息泄露",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86110",
    "date": "2026-12-08",
    "publishedDate": "2026-12-08",
    "lengthCategory": "short",
    "durationSec": 43,
    "script": "买东西、存零花钱、管理资源，日常生活里的每个选择其实都藏着经济学智慧。根据Solidot 奇客科学的最新分享，韩国支付服务 PAYCO 570 万用户信息泄露。韩国快捷支付服务 PAYCO 提供商 NHN PAYCO 在网络攻击后约 570 万名用户信息及 36 万个加盟商信息泄露。NHN PAYCO 于 6 日检测到网络攻击。为什么这件事值得我们留意呢？因为它展示了金融领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261208-a499c1323f.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261208-a499c1323f.mp3"
    }
  },
  {
    "id": "daily-20261204-099f2eeb11",
    "topic": "金融",
    "title": "拯救猎豹需要转变保护思维和继任计划（分析）",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/2026/12/saving-cheetahs-requires-shift-in-conservation-thinking-succession-planning-analysis/",
    "date": "2026-12-04",
    "publishedDate": "2026-12-04",
    "lengthCategory": "short",
    "durationSec": 49,
    "script": "买东西、存零花钱、管理资源，日常生活里的每个选择其实都藏着经济学智慧。根据Mongabay Wildlife的最新分享，拯救猎豹需要转变保护思维和继任计划（分析）。2025 年 3 月，42 岁的 Vincent van der Merwe 去世，我失去了一位同事，他的愿景改变了我的职业生涯。我加入了他，因为我相信他了解如何通过共同管理孤立的种群并为它们的后代找到合适的居住地来恢复猎豹数量。为什么这件事值得我们留意呢？因为它展示了金融领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261204-099f2eeb11.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261204-099f2eeb11.mp3"
    }
  },
  {
    "id": "daily-20261203-56d3ee5814",
    "topic": "金融",
    "title": "币安律师通过小额比特币支付向黑客递交法庭命令",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86062",
    "date": "2026-12-03",
    "publishedDate": "2026-12-03",
    "lengthCategory": "long",
    "durationSec": 139,
    "script": "用经济学家的眼光看生活，你会发现数字和价格背后有一套好玩的逻辑。今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：币安律师通过小额比特币支付向黑客递交法庭命令。故事要从研究人员观察到的具体线索说起：币安律师找到了一种方法向没人知道位置的黑客递交法院命令：将其写进比特币区块链。周二早晨，一个比特币地址向 23,000 多个地址发送了小额款项；这些地址全都与 10 月针对币安的一起黑客攻击事件相关，币安被盗走了逾 60 亿美元的加密货币，其中约 30 亿美元的稳定币被追回，其余比特币等则被分散到了数以千计的地址。律师在比特币交易中附带了英文、中文和韩文信息，指引黑客查看托管在币安服务器上的法院文件。在 23,444 个接收地址中，有 22,122 个（约占 94%）此前未持有任何比特币；其余 1,322 个地址仍有余额。黑客盗取的比特币仍有 18,270 枚 BTC 未动用，价值约 11 亿美元。币安律师向每个地址转发了 294-546 satoshi（比特币最小单位），价值约为 18-33 美分。把这条线索放到整个金融的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？懂得金融和经济知识，不是为了数钱，而是为了明白每一份劳动、每一份信任和每一次选择背后的价值，做自己时间和零花钱的聪明小主人。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261203-56d3ee5814.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261203-56d3ee5814.mp3"
    }
  },
  {
    "id": "daily-20261203-67b41f5db7",
    "topic": "金融",
    "title": "玩家在 Steam 上减少原价购买游戏",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86058",
    "date": "2026-12-03",
    "publishedDate": "2026-12-03",
    "lengthCategory": "short",
    "durationSec": 52,
    "script": "用经济学家的眼光看生活，你会发现数字和价格背后有一套好玩的逻辑。根据Solidot 奇客科学的最新分享，玩家在 Steam 上减少原价购买游戏。对 1500 名美国和英国 Steam 玩家的调查显示，逾三分之二玩家会为了省钱在第三方商店购买游戏，近半数人购买原价游戏数量少于去年。不断上涨的成本促使玩家减少在 Steam 平台上的直接消费，56% 的玩家表示更低的价格是选择其它平台的主要原因。为什么这件事值得我们留意呢？因为它展示了金融领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261203-67b41f5db7.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261203-67b41f5db7.mp3"
    }
  },
  {
    "id": "daily-20261214-f921b75dc6",
    "topic": "地理",
    "title": "研究将狗和人类的长寿模式联系起来",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-dog-human-longevity-patterns.html",
    "date": "2026-12-14",
    "publishedDate": "2026-12-14",
    "lengthCategory": "short",
    "durationSec": 62,
    "script": "今天我们跟着地理学家的脚步，去探索地球上一个奇特的角落。最近，Phys.org Biology报道了一条关于“研究将狗和人类的长寿模式联系起来”的新进展。具体是怎么回事呢？原来，对送货司机吠叫、追逐松鼠和在草地上吃零食可能会考验狗主人的耐心。但德克萨斯农工大学兽医与生物医学科学学院 (VMBS) 的一项新研究发现，主人报告这些行为的狗往往寿命更长。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？地球不是一块块孤立拼图的堆砌，沙漠的风、大洋的流、高山的雪都在互相影响。读懂了地理，你手里的地图就会变成一部立体的地球百科全书。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261214-f921b75dc6.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261214-f921b75dc6.mp3"
    }
  },
  {
    "id": "daily-20261214-e7d81818df",
    "topic": "地理",
    "title": "科学史上的今天（1911年）：挪威探险家罗尔德·阿蒙森和他的团队成为第一批…",
    "source": "维基百科 · 科学史上的今天",
    "url": "https://en.wikipedia.org/wiki/Roald_Amundsen",
    "date": "2026-12-14",
    "publishedDate": "2026-12-14",
    "lengthCategory": "short",
    "durationSec": 42,
    "script": "今天我们跟着地理学家的脚步，去探索地球上一个奇特的角落。根据维基百科 · 科学史上的今天的最新分享，科学史上的今天（1911年）：挪威探险家罗尔德·阿蒙森和他的团队成为第一批…。罗尔德·恩格尔布雷特·格拉夫宁·阿蒙森是一位挪威极地探险家。他是南极探险英雄时代的关键人物。为什么这件事值得我们留意呢？因为它展示了地理领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261214-e7d81818df.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261214-e7d81818df.mp3"
    }
  },
  {
    "id": "daily-20261213-763a340d50",
    "topic": "地理",
    "title": "鼠兔本世纪可能会从落基山国家公园消失",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-pikas-rocky-mountain-national-century.html",
    "date": "2026-12-13",
    "publishedDate": "2026-12-13",
    "lengthCategory": "short",
    "durationSec": 52,
    "script": "旋转地球仪，高山、深海、沙漠和季风正在地球表面上演跨越千里的联动。根据Phys.org Biology的最新分享，鼠兔本世纪可能会从落基山国家公园消失。在科罗拉多落基山脉的高处，一群美国鼠兔的衰老速度似乎比美国人口的衰老速度还要快。在科罗拉多州博尔德县尼沃特岭的一项长期研究中，从 1981 年到 2020 年的短短 40 年里，幼年鼠兔与成年鼠兔的比例从近 3 比 1 下降到不到 1 比 2。为什么这件事值得我们留意呢？因为它展示了地理领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261213-763a340d50.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261213-763a340d50.mp3"
    }
  },
  {
    "id": "daily-20261213-709ee0db87",
    "topic": "地理",
    "title": "科学家在校园建筑中建造一条河流来研究水道如何演变",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-scientists-river-campus-waterways-evolve.html",
    "date": "2026-12-13",
    "publishedDate": "2026-12-13",
    "lengthCategory": "short",
    "durationSec": 62,
    "script": "地图上的每一条海岸线、每一座雪山，都有一段跨越百万年的地理传奇。最近，Phys.org Earth报道了一条关于“科学家在校园建筑中建造一条河流来研究水道如何演变”的新进展。具体是怎么回事呢？原来，在杜兰大学布莱西大厅的一个实验室里，水在搅拌并溢出室内河岸。计算机控制系统模拟洪水，精密测绘仪器测量河流蜿蜒穿过沙池时水流的流动情况。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？地球不是一块块孤立拼图的堆砌，沙漠的风、大洋的流、高山的雪都在互相影响。读懂了地理，你手里的地图就会变成一部立体的地球百科全书。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261213-709ee0db87.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261213-709ee0db87.mp3"
    }
  },
  {
    "id": "daily-20261212-6448501698",
    "topic": "地理",
    "title": "双旋风，相反旋转",
    "source": "NASA Earth Observatory",
    "url": "https://science.nasa.gov/earth/earth-observatory/twin-cyclones-opposite-spin/",
    "date": "2026-12-12",
    "publishedDate": "2026-12-12",
    "lengthCategory": "short",
    "durationSec": 50,
    "script": "今天我们跟着地理学家的脚步，去探索地球上一个奇特的角落。最近，NASA Earth Observatory报道了一条关于“双旋风，相反旋转”的新进展。具体是怎么回事呢？原来，热带气旋卡尼和伯特兰被赤道隔开，在印度洋上空旋转，形成近乎镜像的图像。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？跨越山海的地理故事告诉我们，哪怕相隔万里，不同大陆的气候与生态也紧紧相连。爱护我们身边的环境，就是在守护整颗蓝色星球。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261212-6448501698.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261212-6448501698.mp3"
    }
  },
  {
    "id": "daily-20261212-5b1f67bb51",
    "topic": "地理",
    "title": "瑞士湖泥帮助揭示 27 亿年前微生物生命的迹象",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-swiss-lake-mud-uncover-microbial.html",
    "date": "2026-12-12",
    "publishedDate": "2026-12-12",
    "lengthCategory": "short",
    "durationSec": 37,
    "script": "地图上的每一条海岸线、每一座雪山，都有一段跨越百万年的地理传奇。根据Phys.org Earth的最新分享，瑞士湖泥帮助揭示 27 亿年前微生物生命的迹象。数十亿年前，海洋中的氧气含量非常少。那么，生活在其中的微生物是如何呼吸的呢。为什么这件事值得我们留意呢？因为它展示了地理领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261212-5b1f67bb51.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261212-5b1f67bb51.mp3"
    }
  },
  {
    "id": "daily-20261211-cdd52ea9b0",
    "topic": "地理",
    "title": "四个角的湿转",
    "source": "NASA Earth Observatory",
    "url": "https://science.nasa.gov/earth/earth-observatory/a-wet-turnaround-for-the-four-corners/",
    "date": "2026-12-11",
    "publishedDate": "2026-12-11",
    "lengthCategory": "short",
    "durationSec": 34,
    "script": "旋转地球仪，高山、深海、沙漠和季风正在地球表面上演跨越千里的联动。根据NASA Earth Observatory的最新分享，四个角的湿转。基于卫星的地下水地图显示了西南地区大部分地区的降雨扭转了干旱的速度。为什么这件事值得我们留意呢？因为它展示了地理领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261211-cdd52ea9b0.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261211-cdd52ea9b0.mp3"
    }
  },
  {
    "id": "daily-20261211-38002573f8",
    "topic": "地理",
    "title": "NASA 未来数周、数月升级天气模型",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-nasa-weather-weeks-months.html",
    "date": "2026-12-11",
    "publishedDate": "2026-12-11",
    "lengthCategory": "medium",
    "durationSec": 93,
    "script": "今天我们跟着地理学家的脚步，去探索地球上一个奇特的角落。今天我们要深入聊聊来自Phys.org Earth的一篇特别报道：NASA 未来数周、数月升级天气模型。故事要从研究人员观察到的具体线索说起：今年冬天，厄尔尼诺现象出现了历史性的强烈，许多人可能会对当地的天气前景产生疑问：三周后会比平常多雨吗。今年我家的取暖费要花多少钱。美国宇航局新升级的建模系统使用卫星观测和尖端的大气-海洋模型来帮助弥合我们在天气知识方面的差距。把这条线索放到整个地理的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？地球不是一块块孤立拼图的堆砌，沙漠的风、大洋的流、高山的雪都在互相影响。读懂了地理，你手里的地图就会变成一部立体的地球百科全书。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261211-38002573f8.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261211-38002573f8.mp3"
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
    "id": "daily-20261211-f24cb3b164",
    "topic": "发明",
    "title": "Linux 基金会宣布面向太空的发行版 Space Grade Linux",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86135",
    "date": "2026-12-11",
    "publishedDate": "2026-12-11",
    "lengthCategory": "short",
    "durationSec": 47,
    "script": "今天我们要认识一项聪明又好玩的发明，看看它背后的灵感是从哪儿来的。根据Solidot 奇客科学的最新分享，Linux 基金会宣布面向太空的发行版 Space Grade Linux。在东京举行的日本开源峰会上，Linux 基金会宣布了负责维护面向太空任务的发行版 Space Grade Linux 的同名基金会。Space Grade Linux 采用 MIT 许可证，基于 Yocto 的 Linux 平台，专为太空计算设计。为什么这件事值得我们留意呢？因为它展示了发明领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261211-f24cb3b164.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261211-f24cb3b164.mp3"
    }
  },
  {
    "id": "daily-20261211-92bf39e678",
    "topic": "发明",
    "title": "《影之刃零》赢得 TGA 最佳动作游戏",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86140",
    "date": "2026-12-11",
    "publishedDate": "2026-12-11",
    "lengthCategory": "short",
    "durationSec": 54,
    "script": "当工程师遇到卡脖子的难题时，一个巧妙的小点子往往能打开全新的大门。根据Solidot 奇客科学的最新分享，《影之刃零》赢得 TGA 最佳动作游戏。《影之刃零》获 TGA 最佳动作游戏奖，成为继 2024 年《黑神话：悟空》之后，第二款获得该奖项的中国国产游戏。《影之刃零》由灵游坊（S-Game）开发，于 10 月 29 日正式发售，是一款融合中国武侠与蒸汽朋克元素的暗黑武侠动作游戏，发售 72 小时内，全球销量突破 400 万份。为什么这件事值得我们留意呢？因为它展示了发明领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261211-92bf39e678.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261211-92bf39e678.mp3"
    }
  },
  {
    "id": "daily-20261207-b46b873c8c",
    "topic": "发明",
    "title": "Wireshark 5.0 发布",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86102",
    "date": "2026-12-07",
    "publishedDate": "2026-12-07",
    "lengthCategory": "medium",
    "durationSec": 109,
    "script": "许多改变世界的伟大发明，最初都来自一次不经意的观察，或者对大自然本领的模仿。今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：Wireshark 5.0 发布。故事要从研究人员观察到的具体线索说起：开源网络抓包分析工具 Wireshark 释出了 v5.0 版本。主要新特性包括：记录发送或接收每个数据包的本地进程；HTTP/3 解析器支持重组和解压；统计捕获数据中字段值的出现频率；支持更改颜色、字体和外观模式；等等。Wireshark 上一个版本是 4.6.10，版本号跃迁不是因为包含大量新特性，而是 Wireshark 主开发 Gerald Combs 希望和配套的系统调用和日志分析工具 Stratoshark 对应起来，Stratoshark 刚刚发布了 1.0 版本，它和 Wireshark 共享代码库。把这条线索放到整个发明的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？大发明家并不是永远不犯错的超人，他们只是比别人更善于观察细节，甚至能从一次实验失误或一只小动物身上找到灵感。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261207-b46b873c8c.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261207-b46b873c8c.mp3"
    }
  },
  {
    "id": "daily-20261207-d540a6be3b",
    "topic": "发明",
    "title": "FreeCAD 26.3 发布，将每年发布 3 个版本",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86096",
    "date": "2026-12-07",
    "publishedDate": "2026-12-07",
    "lengthCategory": "medium",
    "durationSec": 83,
    "script": "当工程师遇到卡脖子的难题时，一个巧妙的小点子往往能打开全新的大门。最近，Solidot 奇客科学报道了一条关于“FreeCAD 26.3 发布，将每年发布 3 个版本”的新进展。具体是怎么回事呢？原来，FreeCAD 宣布采用新的发布方案，每年发布三个版本，版本号基于日历年，所以今年初发布 FreeCAD 1.1 之后下一个版本是 26.3，再下一个版本将是 27.1。FreeCAD 26.3 的新特性包括：Core——支持同时编辑多个文档，每个文档有独立的任务管理和 undo/redo 记录。重新计算任务在后台运行，采用更细粒度的计算机制，确保大型模型保持流畅响应。表达式编辑器中的自动补全功能现在支持模糊匹配。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？大发明家并不是永远不犯错的超人，他们只是比别人更善于观察细节，甚至能从一次实验失误或一只小动物身上找到灵感。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261207-d540a6be3b.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261207-d540a6be3b.mp3"
    }
  },
  {
    "id": "daily-20261204-a901dec419",
    "topic": "发明",
    "title": "Mastodon 5.0 释出",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86076",
    "date": "2026-12-04",
    "publishedDate": "2026-12-04",
    "lengthCategory": "short",
    "durationSec": 57,
    "script": "今天我们要认识一项聪明又好玩的发明，看看它背后的灵感是从哪儿来的。根据Solidot 奇客科学的最新分享，Mastodon 5.0 释出。去中心化联邦宇宙微博客平台 Mastodon 释出了 v5.0 版本。主要变化包括：UI 调整，核心功能更容易找到，发布器以居中弹窗的形式展现；内容审核工具转移到单一页面；性能修正，在删除账号时减少向其它服务器发送的通知数量；用户可在侧边栏创建自定义信息流，能在不同信息流之间进行切换；侧边栏支持收起，等等。为什么这件事值得我们留意呢？因为它展示了发明领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261204-a901dec419.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261204-a901dec419.mp3"
    }
  },
  {
    "id": "daily-20261130-8e8f08a153",
    "topic": "发明",
    "title": "微软将弃用其 Telnet 应用",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86028",
    "date": "2026-11-30",
    "publishedDate": "2026-11-30",
    "lengthCategory": "short",
    "durationSec": 37,
    "script": "今天我们要认识一项聪明又好玩的发明，看看它背后的灵感是从哪儿来的。根据Solidot 奇客科学的最新分享，微软将弃用其 Telnet 应用。微软宣布将弃用 Windows 系统中的 Telnet 客户端 telnet.exe。Telnet 是应用层协议，其开发始于 1969 年。为什么这件事值得我们留意呢？因为它展示了发明领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261130-8e8f08a153.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261130-8e8f08a153.mp3"
    }
  },
  {
    "id": "daily-20261126-a9c09dec82",
    "topic": "发明",
    "title": "普通补充剂在治疗严重牙龈疾病方面可与抗生素相媲美",
    "source": "ScienceDaily All",
    "url": "https://www.sciencedaily.com/releases/2026/11/261126033031.htm",
    "date": "2026-11-26",
    "publishedDate": "2026-11-26",
    "lengthCategory": "short",
    "durationSec": 67,
    "script": "许多改变世界的伟大发明，最初都来自一次不经意的观察，或者对大自然本领的模仿。最近，ScienceDaily All报道了一条关于“普通补充剂在治疗严重牙龈疾病方面可与抗生素相媲美”的新进展。具体是怎么回事呢？原来，当与严重牙龈疾病的标准治疗一起使用时，Omega-3 和低剂量阿司匹林的组合产生的效果与抗生素相当，并且在补充结束后很长时间内其益处仍持续存在。这一令人惊讶的发现可以为一些患者提供另一种选择，同时减少对抗生素的依赖。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？大发明家并不是永远不犯错的超人，他们只是比别人更善于观察细节，甚至能从一次实验失误或一只小动物身上找到灵感。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261126-a9c09dec82.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261126-a9c09dec82.mp3"
    }
  },
  {
    "id": "daily-20261214-8221e6c908",
    "topic": "生物",
    "title": "呕吐物化石揭示了侏罗纪海怪的秘密生活",
    "source": "ScienceDaily Plants & Animals",
    "url": "https://www.sciencedaily.com/releases/2026/12/261213004704.htm",
    "date": "2026-12-14",
    "publishedDate": "2026-12-14",
    "lengthCategory": "short",
    "durationSec": 61,
    "script": "生命世界远比我们想象的更聪明，每一种生物身体里都藏着精妙的科学密码。最近，ScienceDaily Plants & Animals报道了一条关于“呕吐物化石揭示了侏罗纪海怪的秘密生活”的新进展。具体是怎么回事呢？原来，呕吐物化石显示，蛇颈龙很可能在深水中捕猎，然后游到海岸附近，排出难以消化的食物残渣。这一发现让我们得以一睹这些史前海洋爬行动物的秘密生活。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一种生物都是历经千万年自然选择留下的生命奇迹。尊重生命、保护生物多样性，不仅是在保护动物和植物，也是在留住大自然最宝贵的智慧库。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261214-8221e6c908.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261214-8221e6c908.mp3"
    }
  },
  {
    "id": "daily-20261214-df7fcfe016",
    "topic": "生物",
    "title": "分身青蛙揭示了不同的进化起源",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-doppelgnger-frogs-reveal-evolutionary.html",
    "date": "2026-12-14",
    "publishedDate": "2026-12-14",
    "lengthCategory": "short",
    "durationSec": 48,
    "script": "生命世界远比我们想象的更聪明，每一种生物身体里都藏着精妙的科学密码。根据Phys.org Biology的最新分享，分身青蛙揭示了不同的进化起源。夏威夷大学马诺阿生命科学学院的研究人员发现了一个新的树蛙属（密切相关物种的分类群）。这一发现揭示了进化史上一个以前未被认识的分支，并表明当不同的动物群体看起来几乎相同时，生物多样性可能会被忽视。为什么这件事值得我们留意呢？因为它展示了生物领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261214-df7fcfe016.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261214-df7fcfe016.mp3"
    }
  },
  {
    "id": "daily-20261213-0eb515f8a4",
    "topic": "生物",
    "title": "鲨鱼安装的摄像机揭示了世界上最大的鱼类的秘密生活",
    "source": "ScienceDaily Plants & Animals",
    "url": "https://www.sciencedaily.com/releases/2026/12/261210215202.htm",
    "date": "2026-12-13",
    "publishedDate": "2026-12-13",
    "lengthCategory": "short",
    "durationSec": 47,
    "script": "今天我们走进奇妙的生物圈，去认识一位身怀绝技的生命朋友。根据ScienceDaily Plants & Animals的最新分享，鲨鱼安装的摄像机揭示了世界上最大的鱼类的秘密生活。鲨鱼安装的摄像机显示，鲸鲨是令人惊讶的多才多艺的捕食者，它们在以前被研究人员忽视的深处随意吃零食。它们多样化的进食策略或许可以解释世界上最大的鱼类如何在食物匮乏的海洋中繁衍生息。为什么这件事值得我们留意呢？因为它展示了生物领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261213-0eb515f8a4.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261213-0eb515f8a4.mp3"
    }
  },
  {
    "id": "daily-20261213-93305107af",
    "topic": "生物",
    "title": "研究表明，主要的淡水鱼谱系是在非鸟类恐龙灭绝附近出现的",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-major-freshwater-fish-lineages-emerged.html",
    "date": "2026-12-13",
    "publishedDate": "2026-12-13",
    "lengthCategory": "short",
    "durationSec": 62,
    "script": "今天我们走进奇妙的生物圈，去认识一位身怀绝技的生命朋友。最近，Phys.org Biology报道了一条关于“研究表明，主要的淡水鱼谱系是在非鸟类恐龙灭绝附近出现的”的新进展。具体是怎么回事呢？原来，尽管河流和湖泊只占地球水生生态系统的一小部分，但它们却拥有种类繁多的鱼类。追溯淡水鱼的进化可能有助于揭示当今河流和湖泊中物种丰富的因素。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一种生物都是历经千万年自然选择留下的生命奇迹。尊重生命、保护生物多样性，不仅是在保护动物和植物，也是在留住大自然最宝贵的智慧库。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261213-93305107af.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261213-93305107af.mp3"
    }
  },
  {
    "id": "daily-20261212-2b0bfd993b",
    "topic": "生物",
    "title": "个体发挥作用：动物行为如何塑造自然",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-individuals-difference-animal-behavior-nature.html",
    "date": "2026-12-12",
    "publishedDate": "2026-12-12",
    "lengthCategory": "short",
    "durationSec": 39,
    "script": "生命世界远比我们想象的更聪明，每一种生物身体里都藏着精妙的科学密码。根据Phys.org Biology的最新分享，个体发挥作用：动物行为如何塑造自然。森肯伯格研究人员和瑞士鸟类研究所领导的一篇新文章展示了同一物种动物之间的个体行为差异如何影响生态过程。为什么这件事值得我们留意呢？因为它展示了生物领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261212-2b0bfd993b.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261212-2b0bfd993b.mp3"
    }
  },
  {
    "id": "daily-20261212-4652ccbe00",
    "topic": "生物",
    "title": "耗资 26 万英镑对稀有蝙蝠进行房屋翻修以保护物种",
    "source": "BBC Science & Environment",
    "url": "https://www.bbc.co.uk/news/articles/c6y80dn9xkdyo?at_medium=RSS&at_campaign=rss",
    "date": "2026-12-12",
    "publishedDate": "2026-12-12",
    "lengthCategory": "short",
    "durationSec": 38,
    "script": "在地球数十亿年的生命演化中，动物、植物和微生物练就了令人惊叹的生存绝活。根据BBC Science & Environment的最新分享，耗资 26 万英镑对稀有蝙蝠进行房屋翻修以保护物种。一座石头建筑和一座旧小屋正在翻修，以便为稀有蝙蝠提供更好的家园。为什么这件事值得我们留意呢？因为它展示了生物领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261212-4652ccbe00.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261212-4652ccbe00.mp3"
    }
  },
  {
    "id": "daily-20261211-134cb1e5e0",
    "topic": "生物",
    "title": "希望是有蹄子的东西——阿拉伯大羚羊在康复之路上又迈出了一步",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-hooves-arabian-oryx-road-recovery.html",
    "date": "2026-12-11",
    "publishedDate": "2026-12-11",
    "lengthCategory": "short",
    "durationSec": 49,
    "script": "生命世界远比我们想象的更聪明，每一种生物身体里都藏着精妙的科学密码。根据Phys.org Biology的最新分享，希望是有蹄子的东西——阿拉伯大羚羊在康复之路上又迈出了一步。阿拉伯大羚羊已在国际自然保护联盟濒危物种红色名录中被重新归类为近危物种。此次最新的降级名单是一种动物显着复苏的又一个里程碑时刻，该动物通过 Fauna & Flora 领导的最后一搏救援任务，免于灭绝。为什么这件事值得我们留意呢？因为它展示了生物领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261211-134cb1e5e0.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261211-134cb1e5e0.mp3"
    }
  },
  {
    "id": "daily-20261211-e54e8f4e28",
    "topic": "生物",
    "title": "X射线揭示蛋白质如何通过缓慢展开来感知光",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-rays-reveal-protein-slowly-unfolding.html",
    "date": "2026-12-11",
    "publishedDate": "2026-12-11",
    "lengthCategory": "medium",
    "durationSec": 94,
    "script": "生命世界远比我们想象的更聪明，每一种生物身体里都藏着精妙的科学密码。今天我们要深入聊聊来自Phys.org Biology的一篇特别报道：X射线揭示蛋白质如何通过缓慢展开来感知光。故事要从研究人员观察到的具体线索说起：在一项国际合作中，国立台湾大学和欧洲同步辐射设施的科学家们以精细的时间步长跟踪了隐花色素（一种光敏蛋白）如何通过展开来响应光照。研究结果发表在《美国化学会杂志》上，将蛋白质的经典理论模型与高度详细的现实实验联系起来。把这条线索放到整个生物的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？每一种生物都是历经千万年自然选择留下的生命奇迹。尊重生命、保护生物多样性，不仅是在保护动物和植物，也是在留住大自然最宝贵的智慧库。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261211-e54e8f4e28.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261211-e54e8f4e28.mp3"
    }
  },
  {
    "id": "daily-20261214-78d1992f04",
    "topic": "大自然",
    "title": "在南非，失踪已久的螃蟹的出现凸显了评估红树林恢复的新方法",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/2026/12/in-south-africa-sighting-of-long-lost-crab-highlights-a-new-way-to-assess-mangrove-restoration/",
    "date": "2026-12-14",
    "publishedDate": "2026-12-14",
    "lengthCategory": "short",
    "durationSec": 68,
    "script": "大自然是最神奇的设计师，风、雨、雷电和万物生灵每时每刻都在默契配合。最近，Mongabay Wildlife报道了一条关于“在南非，失踪已久的螃蟹的出现凸显了评估红树林恢复的新方法”的新进展。具体是怎么回事呢？原来，2026 年 1 月，一台摄像机对准南非印度洋海岸线的一片红树林地面，拍摄到一只小螃蟹侧身穿过沼泽沉积物。Cranuca inversa 是一种在红海和西印度洋海岸线发现的招潮蟹，南非科学家尚未对其进行明确记录。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？大自然里的每一滴雨、每一只鸟、每一棵树都处在微妙的平衡之中。当我们学会像生态学家一样思考，就会更加懂得如何与自然温柔相处。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261214-78d1992f04.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261214-78d1992f04.mp3"
    }
  },
  {
    "id": "daily-20261214-43e45db7ab",
    "topic": "大自然",
    "title": "威胁某些珊瑚礁的海洋热浪可以提前数年预测",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-marine-threaten-coral-reefs-years.html",
    "date": "2026-12-14",
    "publishedDate": "2026-12-14",
    "lengthCategory": "medium",
    "durationSec": 82,
    "script": "今天的大自然探索，带大家去看看地球生态圈里的一场奇妙变化。今天我们要深入聊聊来自Phys.org Earth的一篇特别报道：威胁某些珊瑚礁的海洋热浪可以提前数年预测。故事要从研究人员观察到的具体线索说起：来自釜山国立大学和韩国 IBS 气候物理中心 (ICCP) 的国际科学家团队在《自然通讯》上发表的一项研究表明，可以提前数月至数年预测威胁珊瑚礁的海洋热浪。把这条线索放到整个大自然的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？不用等到去遥远的保护区，窗外的云朵、雨后的泥土和迁徙的候鸟，每天都在上演大自然的纪录片，等着细心的你去发现。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261214-43e45db7ab.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261214-43e45db7ab.mp3"
    }
  },
  {
    "id": "daily-20261213-be4df488f8",
    "topic": "大自然",
    "title": "印度尼西亚救援中心将开设新的邦加懒猴设施，敦促审查“可能灭绝”状态",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/2026/12/indonesia-rescue-center-to-open-new-bangka-slow-loris-facility-urges-review-of-possibly-extinct-status/",
    "date": "2026-12-13",
    "publishedDate": "2026-12-13",
    "lengthCategory": "short",
    "durationSec": 54,
    "script": "只要停下脚步仔细倾听和观察，森林、海洋和天空就会给你讲一段动人的自然故事。根据Mongabay Wildlife的最新分享，印度尼西亚救援中心将开设新的邦加懒猴设施，敦促审查“可能灭绝”状态。印度尼西亚邦加岛的一个野生动物救援中心正在为一种罕见的有毒灵长类动物开设专门的康复设施，研究表明该物种尽管被列为可能灭绝的物种，但仍然可以在野外生存。阿洛比野生动物救援中心已经救出了数十只据称可能是邦加懒猴的动物 (Nycticebus。为什么这件事值得我们留意呢？因为它展示了大自然领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261213-be4df488f8.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261213-be4df488f8.mp3"
    }
  },
  {
    "id": "daily-20261213-8a24867470",
    "topic": "大自然",
    "title": "意大利 25 年的数据揭示了当地地形如何影响极端气候",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-years-italian-reveal-local-terrain.html",
    "date": "2026-12-13",
    "publishedDate": "2026-12-13",
    "lengthCategory": "medium",
    "durationSec": 76,
    "script": "只要停下脚步仔细倾听和观察，森林、海洋和天空就会给你讲一段动人的自然故事。最近，Phys.org Earth报道了一条关于“意大利 25 年的数据揭示了当地地形如何影响极端气候”的新进展。具体是怎么回事呢？原来，当人们谈论气候变化时，话题通常围绕全球平均水平展开——这里升高零点几度，那里海平面上升。当然，这些宏观数字很重要。然而，当你观察气候如何实际影响日常生活时，你会发现全球平均水平很少能说明全部情况。天气和风险发生在局部，由我们脚下的地面、附近山谷的形状以及我们在土壤上浇筑的混凝土决定。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？不用等到去遥远的保护区，窗外的云朵、雨后的泥土和迁徙的候鸟，每天都在上演大自然的纪录片，等着细心的你去发现。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261213-8a24867470.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261213-8a24867470.mp3"
    }
  },
  {
    "id": "daily-20261212-8c1e46d648",
    "topic": "大自然",
    "title": "古老昆虫的合唱团让侏罗纪雨林充满歌声",
    "source": "Science News Explores",
    "url": "https://www.snexplores.org/article/ancient-jurassic-sound-insect-songs",
    "date": "2026-12-12",
    "publishedDate": "2026-12-12",
    "lengthCategory": "short",
    "durationSec": 39,
    "script": "大自然是最神奇的设计师，风、雨、雷电和万物生灵每时每刻都在默契配合。根据Science News Explores的最新分享，古老昆虫的合唱团让侏罗纪雨林充满歌声。保存下来的翅膀上的发声结构揭示了古代昆虫的交配叫声。这使得科学家能够重新创建侏罗纪音景的一部分。为什么这件事值得我们留意呢？因为它展示了大自然领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261212-8c1e46d648.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261212-8c1e46d648.mp3"
    }
  },
  {
    "id": "daily-20261212-19cea76a0a",
    "topic": "大自然",
    "title": "70万年前的粪便揭示了北极失落的世界",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/short-article/2026/12/700000-year-old-poop-reveals-the-arctics-lost-world/",
    "date": "2026-12-12",
    "publishedDate": "2026-12-12",
    "lengthCategory": "short",
    "durationSec": 47,
    "script": "大自然是最神奇的设计师，风、雨、雷电和万物生灵每时每刻都在默契配合。根据Mongabay Wildlife的最新分享，70万年前的粪便揭示了北极失落的世界。科学家在地松鼠 70 万年前的粪便中发现了猛犸象、古代掠食者以及 200 多种植物和其他生物的 DNA。这些化石粪便保存在加拿大的永久冻土中，揭示了数十万年前消失的北极生态系统。为什么这件事值得我们留意呢？因为它展示了大自然领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261212-19cea76a0a.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261212-19cea76a0a.mp3"
    }
  },
  {
    "id": "daily-20261211-123be7eb6a",
    "topic": "大自然",
    "title": "霍利黑德港第二个航站楼将于新年重新开放",
    "source": "BBC Science & Environment",
    "url": "https://www.bbc.co.uk/news/articles/cm1j6yxxwx49o?at_medium=RSS&at_campaign=rss",
    "date": "2026-12-11",
    "publishedDate": "2026-12-11",
    "lengthCategory": "short",
    "durationSec": 53,
    "script": "只要停下脚步仔细倾听和观察，森林、海洋和天空就会给你讲一段动人的自然故事。最近，BBC Science & Environment报道了一条关于“霍利黑德港第二个航站楼将于新年重新开放”的新进展。具体是怎么回事呢？原来，英国第二大港口两年多来一直面临中断，部分原因是天气破坏。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？大自然里的每一滴雨、每一只鸟、每一棵树都处在微妙的平衡之中。当我们学会像生态学家一样思考，就会更加懂得如何与自然温柔相处。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261211-123be7eb6a.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261211-123be7eb6a.mp3"
    }
  },
  {
    "id": "daily-20261211-04d622ccd9",
    "topic": "大自然",
    "title": "蜘蛛纸牌从免费应用变成订阅应用",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86138",
    "date": "2026-12-11",
    "publishedDate": "2026-12-11",
    "lengthCategory": "medium",
    "durationSec": 116,
    "script": "大自然是最神奇的设计师，风、雨、雷电和万物生灵每时每刻都在默契配合。今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：蜘蛛纸牌从免费应用变成订阅应用。故事要从研究人员观察到的具体线索说起：Windowslatest 的一篇文章回顾了 Windows 操作系统曾经预装的休闲游戏蜘蛛纸牌过去三十多年的变迁。蜘蛛纸牌最早是捆绑在 Windows 3.0 中于 1990 年发布的 ，一直到 Windows 7 时代纸牌游戏一直免费且预装在操作系统中。但 Windows 8 微软决定不再预装游戏，而是通过其应用商店发布名为 Solitaire Collection 的纸牌游戏合集。它有广告，用户可通过付费移除广告。Windows 11 的纸牌游戏 Premium 版本是订阅制付费，其费用为每月 2.99 美元或每年 19.99 美元。有用户抱怨，即使付过费游戏中仍然看到广告。把这条线索放到整个大自然的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？不用等到去遥远的保护区，窗外的云朵、雨后的泥土和迁徙的候鸟，每天都在上演大自然的纪录片，等着细心的你去发现。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261211-04d622ccd9.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261211-04d622ccd9.mp3"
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
  },
  {
    "id": "daily-20261206-941a42245c",
    "topic": "简单政治",
    "title": "科学史上的今天（1912年）：纳芙蒂蒂半身像被《时代》杂志列为“十大被掠夺…",
    "source": "维基百科 · 科学史上的今天",
    "url": "https://en.wikipedia.org/wiki/Nefertiti_Bust",
    "date": "2026-12-06",
    "publishedDate": "2026-12-06",
    "lengthCategory": "short",
    "durationSec": 43,
    "script": "从一条斑马线到跨国合作公约，好的公共决定能让每一个普通人都受到照顾。根据维基百科 · 科学史上的今天的最新分享，科学史上的今天（1912年）：纳芙蒂蒂半身像被《时代》杂志列为“十大被掠夺…。奈费尔蒂蒂半身像是埃及法老阿肯那顿的伟大王后奈费尔蒂蒂的彩绘石灰石半身像。它现陈列于柏林新博物馆。为什么这件事值得我们留意呢？因为它展示了简单政治领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261206-941a42245c.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261206-941a42245c.mp3"
    }
  },
  {
    "id": "daily-20261204-b7820f687b",
    "topic": "简单政治",
    "title": "新的法律模式旨在将生态灭绝罪纳入拉丁美洲的法典",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/2026/12/new-legal-model-aims-to-get-the-crime-of-ecocide-on-the-statute-books-in-latin-america/",
    "date": "2026-12-04",
    "publishedDate": "2026-12-04",
    "lengthCategory": "short",
    "durationSec": 70,
    "script": "今天我们来聊聊社区与公共生活里的一个好办法，看看大家是如何商量着把事情办好的。最近，Mongabay Wildlife报道了一条关于“新的法律模式旨在将生态灭绝罪纳入拉丁美洲的法典”的新进展。具体是怎么回事呢？原来，由律师、学者和环保组织组成的联盟（10 月 1 日）推出了一项新的拉丁美洲生态灭绝法范本，他们希望该法将有助于阻止该地区生物多样性的丧失。据该项目背后的组织“停止生态灭绝国际”称，为立法者提供一个可供他们适应自己法律体系的现成框架，将。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？公共生活不是只有大人才能关心的话题。学会倾听别人的需要、遵守共同的规则、用有条理的建议让学校和社区变得更好，就是最棒的公民素养。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261204-b7820f687b.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261204-b7820f687b.mp3"
    }
  },
  {
    "id": "daily-20261204-c87da565e9",
    "topic": "简单政治",
    "title": "随着主要项目法案的推进，卡尼放弃了 2030 年气候目标",
    "source": "BBC Science & Environment",
    "url": "https://www.bbc.co.uk/news/articles/cmdx1jkl51wlo?at_medium=RSS&at_campaign=rss",
    "date": "2026-12-04",
    "publishedDate": "2026-12-04",
    "lengthCategory": "short",
    "durationSec": 45,
    "script": "几百万人住在一起的城市和地球村，怎样才能既公平又温暖地运转？这离不开公共规则的智慧。根据BBC Science & Environment的最新分享，随着主要项目法案的推进，卡尼放弃了 2030 年气候目标。卡尼表示，之前的气候目标无法应对加拿大当前面临的挑战，而加速重大项目审批的 C-39 法案则通过了下议院的一项关键投票。为什么这件事值得我们留意呢？因为它展示了简单政治领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261204-c87da565e9.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261204-c87da565e9.mp3"
    }
  },
  {
    "id": "daily-20261202-ab99fea8e4",
    "topic": "简单政治",
    "title": "新计算器证明欧盟的环境足迹规则可以应用于任何酒店已经保存的记录",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-eu-environmental-footprint-hotel.html",
    "date": "2026-12-02",
    "publishedDate": "2026-12-02",
    "lengthCategory": "short",
    "durationSec": 65,
    "script": "几百万人住在一起的城市和地球村，怎样才能既公平又温暖地运转？这离不开公共规则的智慧。最近，Phys.org Earth报道了一条关于“新计算器证明欧盟的环境足迹规则可以应用于任何酒店已经保存的记录”的新进展。具体是怎么回事呢？原来，根据萨里大学和 Therme Group 的同行评审研究，欧盟委员会针对酒店住宿服务提出的产品环境足迹类别规则可适用于酒店已经保存的记录，并且在整个行业中都是可行的。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？公共生活不是只有大人才能关心的话题。学会倾听别人的需要、遵守共同的规则、用有条理的建议让学校和社区变得更好，就是最棒的公民素养。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261202-ab99fea8e4.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261202-ab99fea8e4.mp3"
    }
  },
  {
    "id": "daily-20261201-4893106bbd",
    "topic": "简单政治",
    "title": "新拨款支持南部非洲六个主要保护区的当地管理",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/short-article/2026/12/new-grant-backs-local-management-of-six-key-southern-african-conservation-areas/",
    "date": "2026-12-01",
    "publishedDate": "2026-12-01",
    "lengthCategory": "short",
    "durationSec": 70,
    "script": "今天我们来聊聊社区与公共生活里的一个好办法，看看大家是如何商量着把事情办好的。最近，Mongabay Wildlife报道了一条关于“新拨款支持南部非洲六个主要保护区的当地管理”的新进展。具体是怎么回事呢？原来，和平公园基金会是一家致力于保护南部非洲自然保护区的非营利组织，已获得 2920 万美元的赠款，用于加强该地区六个重要保护区的当地管理。这笔资金来自美国罗伯·沃尔顿基金会（Rob Walton Foundation）——由沃尔玛前董事长、美国零售商创始人的儿子建立——。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？公共生活不是只有大人才能关心的话题。学会倾听别人的需要、遵守共同的规则、用有条理的建议让学校和社区变得更好，就是最棒的公民素养。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261201-4893106bbd.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261201-4893106bbd.mp3"
    }
  },
  {
    "id": "daily-20261201-696306cad3",
    "topic": "简单政治",
    "title": "黑洞碰撞可能遵循一个令人惊讶的简单自然法则",
    "source": "ScienceDaily Matter & Energy",
    "url": "https://www.sciencedaily.com/releases/2026/11/261126063330.htm",
    "date": "2026-12-01",
    "publishedDate": "2026-12-01",
    "lengthCategory": "short",
    "durationSec": 51,
    "script": "几百万人住在一起的城市和地球村，怎样才能既公平又温暖地运转？这离不开公共规则的智慧。根据ScienceDaily Matter & Energy的最新分享，黑洞碰撞可能遵循一个令人惊讶的简单自然法则。物理学家可能发现了一个令人惊讶的简单规则，它控制着宇宙中最剧烈的现象之一：黑洞碰撞。研究人员发现，熵最大化原理可以非常准确地预测由此产生的黑洞的质量和自旋，而不是依赖极其复杂的计算。为什么这件事值得我们留意呢？因为它展示了简单政治领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261201-696306cad3.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261201-696306cad3.mp3"
    }
  },
  {
    "id": "daily-20261128-0830969252",
    "topic": "简单政治",
    "title": "能在PC上启动的 Lisp machine 仅 7KB 还带个打方块",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86018",
    "date": "2026-11-28",
    "publishedDate": "2026-11-28",
    "lengthCategory": "short",
    "durationSec": 57,
    "script": "今天我们来聊聊社区与公共生活里的一个好办法，看看大家是如何商量着把事情办好的。根据Solidot 奇客科学的最新分享，能在PC上启动的 Lisp machine 仅 7KB 还带个打方块。Nala Ginrut 写道： 周末闲来无事，我让claude把我的AnimulaVM移植到PC上，Animula是目前唯一产品级能运行在10KB内存MCU里的lisp machine。结果claude花了20分钟用汇编写了个微缩版本，可以在PC上直接启动并且进入打方块游戏，游戏是用Scheme写的，用我的Laco编译器编译的。为什么这件事值得我们留意呢？因为它展示了简单政治领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261128-0830969252.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261128-0830969252.mp3"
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
