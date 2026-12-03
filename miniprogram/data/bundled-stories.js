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
    "id": "daily-20261203-95db57623a",
    "topic": "科学",
    "title": "科学家发现能抑制食欲的新物质",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86065",
    "date": "2026-12-03",
    "publishedDate": "2026-12-03",
    "lengthCategory": "short",
    "durationSec": 49,
    "script": "在奇妙的科学世界里，往往藏着让人意想不到的真相。根据Solidot 奇客科学的最新分享，科学家发现能抑制食欲的新物质。肥胖已成为全球性的慢性健康挑战，预计到 2035 年将影响全球超过 25% 的人口。尽管 GLP-1 受体激动剂（如司美格鲁肽）等肽类疗法在控制食欲和体重方面展现出显著效果，但不同患者的治疗反应存在差异，胃肠道不良反应也较为常见。为什么这件事值得我们留意呢？因为它展示了科学领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261203-95db57623a.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261203-95db57623a.mp3"
    }
  },
  {
    "id": "daily-20261203-540f97cfb6",
    "topic": "科学",
    "title": "《堡垒之夜》支持 Linux",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86064",
    "date": "2026-12-03",
    "publishedDate": "2026-12-03",
    "lengthCategory": "medium",
    "durationSec": 82,
    "script": "今天我们来聊一个既有趣又可以跟家人一起讨论的科学新发现。最近，Solidot 奇客科学报道了一条关于“《堡垒之夜》支持 Linux”的新进展。具体是怎么回事呢？原来，受益于 Easy Anti-Cheat (EAC) for Linux v2，《堡垒之夜（Fortnite）》开发商 Epic Games 宣布 Windows 版本的游戏通过 Proton 兼容层支持在 Linux 上运行。玩家可以在 Linux 发行版上通过 Epic Games Launcher 安装并启动《堡垒之夜》。目前支持的 Linux 发行版包括 Bazzite、CachyOS、Fedora、Omarchy 和 Ubuntu。Linux 版本的反作弊实现无需安装内核模块，而是依靠现有的 Linux 内核安全特性、eBPF 逻辑以及系统服务。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？你看，无论是大实验还是小观察，只要多问一句“为什么会这样”，平平无奇的生活角落也会变成你的科学实验室。今天听到的小原理，晚上吃饭时可以考考爸爸妈妈哦！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261203-540f97cfb6.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261203-540f97cfb6.mp3"
    }
  },
  {
    "id": "daily-20261202-93a7ba7132",
    "topic": "科学",
    "title": "音频世界模型将声源锚定在 3D 场景中",
    "source": "TechXplore AI",
    "url": "https://techxplore.com/news/2026-12-audio-world-anchors-sources-3d.html",
    "date": "2026-12-02",
    "publishedDate": "2026-12-02",
    "lengthCategory": "short",
    "durationSec": 46,
    "script": "在奇妙的科学世界里，往往藏着让人意想不到的真相。根据TechXplore AI的最新分享，音频世界模型将声源锚定在 3D 场景中。When it comes to realistic immersive technology, what someone hears is as important as what they see.这就是佐治亚理工学院和杜比实验室的研究人员引入新的音频世界模型的原因，该世界模型在 3D 环境中包含身临其境、空间一致的音频。为什么这件事值得我们留意呢？因为它展示了科学领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261202-93a7ba7132.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261202-93a7ba7132.mp3"
    }
  },
  {
    "id": "daily-20261202-ec9194669b",
    "topic": "科学",
    "title": "新药即使在富含脂肪和糖的饮食中也能燃烧脂肪",
    "source": "ScienceDaily All",
    "url": "https://www.sciencedaily.com/releases/2026/11/261130230713.htm",
    "date": "2026-12-02",
    "publishedDate": "2026-12-02",
    "lengthCategory": "medium",
    "durationSec": 97,
    "script": "今天我们来聊一个既有趣又可以跟家人一起讨论的科学新发现。今天我们要深入聊聊来自ScienceDaily All的一篇特别报道：新药即使在富含脂肪和糖的饮食中也能燃烧脂肪。故事要从研究人员观察到的具体线索说起：研究人员开发了一种实验药物，尽管小鼠终生饮食富含糖和脂肪，但仍能保持苗条和健康。该药物的作用是限制镁向线粒体的转运，有效释放新陈代谢的隐藏制动器，使细胞更有效地处理脂肪和糖。这一发现可能会带来针对肥胖、脂肪肝疾病和相关代谢疾病的新疗法。把这条线索放到整个科学的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？科学最迷人的地方，就是不把任何现象当成理所当然。下次在厨房、操场或雨后的路边看到奇怪的现象，不妨先提出一个猜想，再像科学家一样找证据验证它。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261202-ec9194669b.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261202-ec9194669b.mp3"
    }
  },
  {
    "id": "daily-20261201-49affaf22c",
    "topic": "科学",
    "title": "新百伦日本逾 370 万客户信息泄露",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86030",
    "date": "2026-12-01",
    "publishedDate": "2026-12-01",
    "lengthCategory": "short",
    "durationSec": 39,
    "script": "在奇妙的科学世界里，往往藏着让人意想不到的真相。根据Solidot 奇客科学的最新分享，新百伦日本逾 370 万客户信息泄露。新百伦日本公司使用的第三方服务 KARTE 发生数据泄露事故，导致 374 万客户信息泄露。KARTE 是 PLAID 开发的客户分析与营销平台。为什么这件事值得我们留意呢？因为它展示了科学领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261201-49affaf22c.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261201-49affaf22c.mp3"
    }
  },
  {
    "id": "daily-20261201-bf105b925c",
    "topic": "科学",
    "title": "普林斯顿大学的科学家建造了一台带有活脑细胞的计算机，可以改变人工智能",
    "source": "ScienceDaily AI & Math",
    "url": "https://www.sciencedaily.com/releases/2026/11/261128193125.htm",
    "date": "2026-12-01",
    "publishedDate": "2026-12-01",
    "lengthCategory": "medium",
    "durationSec": 75,
    "script": "今天我们来聊一个既有趣又可以跟家人一起讨论的科学新发现。最近，ScienceDaily AI & Math报道了一条关于“普林斯顿大学的科学家建造了一台带有活脑细胞的计算机，可以改变人工智能”的新进展。具体是怎么回事呢？原来，普林斯顿大学的科学家将数以万计的活脑细胞与微型电子设备融合在一起，创造出一种新型生物计算设备。创新的 3D 系统成功学会了区分不同的电信号模式，展示了活神经元的计算潜力。该技术可以帮助研究人员利用大脑卓越的能量效率来开发更可持续的人工智能系统。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？科学最迷人的地方，就是不把任何现象当成理所当然。下次在厨房、操场或雨后的路边看到奇怪的现象，不妨先提出一个猜想，再像科学家一样找证据验证它。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261201-bf105b925c.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261201-bf105b925c.mp3"
    }
  },
  {
    "id": "daily-20261130-052c05acd3",
    "topic": "科学",
    "title": "天文学家在月球表面下发现巨大隧道证据",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86022",
    "date": "2026-11-30",
    "publishedDate": "2026-11-30",
    "lengthCategory": "short",
    "durationSec": 42,
    "script": "在奇妙的科学世界里，往往藏着让人意想不到的真相。根据Solidot 奇客科学的最新分享，天文学家在月球表面下发现巨大隧道证据。科学家长期以来推测，月球火山活动让内部布满了隧道——隧道由很久以前的熔岩流冲刷掏空而成。通过分析月球引力的细微变化，科学家现在发现了四条隧道的证据。为什么这件事值得我们留意呢？因为它展示了科学领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261130-052c05acd3.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261130-052c05acd3.mp3"
    }
  },
  {
    "id": "daily-20261130-bb497f4c39",
    "topic": "科学",
    "title": "科学家用海鸟监视关闭 AIS 信号的船只",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86016",
    "date": "2026-11-30",
    "publishedDate": "2026-11-30",
    "lengthCategory": "short",
    "durationSec": 69,
    "script": "在奇妙的科学世界里，往往藏着让人意想不到的真相。最近，Solidot 奇客科学报道了一条关于“科学家用海鸟监视关闭 AIS 信号的船只”的新进展。具体是怎么回事呢？原来，并非所有渔船和货船都以透明方式运营。由于它们规避监测，其对海洋野生动物的影响无法量化。一项新研究提出了一种发现未被监测船只的策略：将录音设备绑在海鸟身上。船只可通过关闭自动识别系统（AIS）追踪技术来隐匿其活动。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？科学最迷人的地方，就是不把任何现象当成理所当然。下次在厨房、操场或雨后的路边看到奇怪的现象，不妨先提出一个猜想，再像科学家一样找证据验证它。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261130-bb497f4c39.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261130-bb497f4c39.mp3"
    }
  },
  {
    "id": "daily-20261202-fe543ece2f",
    "topic": "航天",
    "title": "科学史上的今天（1823年）：美国president James Monr…",
    "source": "维基百科 · 科学史上的今天",
    "url": "https://en.wikipedia.org/wiki/James_Monroe",
    "date": "2026-12-02",
    "publishedDate": "2026-12-02",
    "lengthCategory": "medium",
    "durationSec": 82,
    "script": "每一次火箭点火和探测器飞行背后，都藏着航天工程师的巧妙构思。最近，维基百科 · 科学史上的今天报道了一条关于“科学史上的今天（1823年）：美国president James Monr…”的新进展。具体是怎么回事呢？原来，詹姆斯·门罗 (James Monroe) 是美国开国元勋和第五任总统，任期从 1817 年至 1825 年。他是最后一位担任总统的开国元勋。作为民主共和党成员，他的总统任期恰逢“好感时代”，美国政治的第一党制随着联邦党的垮台而结束。他还颁布了“门罗主义”，将任何形式的外国对西半球的干涉视为针对美国的敌对行为，并且他的主义在进入21世纪后仍然受到谴责、恢复和重新解释。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一次航天任务的突破，都是把不可能变成可能的过程。也许十几年后，热爱科学的你也能参与设计飞向深空的下一代探测器！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261202-fe543ece2f.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261202-fe543ece2f.mp3"
    }
  },
  {
    "id": "daily-20261201-241faaaaaf",
    "topic": "航天",
    "title": "碳足迹超越食品标签——减排需要涉及整个供应链",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-11-carbon-footprints-food-emissions-involve.html",
    "date": "2026-12-01",
    "publishedDate": "2026-12-01",
    "lengthCategory": "short",
    "durationSec": 49,
    "script": "抬头望向星空，人类派出的航天器正在轨道和深空里执行新的任务。根据Phys.org Earth的最新分享，碳足迹超越食品标签——减排需要涉及整个供应链。当您在超市购买食品时，您可能会看到有关可回收包装、负责任来源的成分或减少碳足迹的环保声明。但很难看到生产食品对环境的影响：种植农作物、制造化肥、生产动物饲料、加工原料和运输货物所产生的排放。为什么这件事值得我们留意呢？因为它展示了航天领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261201-241faaaaaf.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261201-241faaaaaf.mp3"
    }
  },
  {
    "id": "daily-20261127-14c68956e4",
    "topic": "航天",
    "title": "FCC 批准 SpaceX 发射 100 万颗轨道数据中心卫星",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=85998",
    "date": "2026-11-27",
    "publishedDate": "2026-11-27",
    "lengthCategory": "medium",
    "durationSec": 76,
    "script": "来自航天发射场与空间站的新消息，带我们看看人类是如何一步步走向太空的。最近，Solidot 奇客科学报道了一条关于“FCC 批准 SpaceX 发射 100 万颗轨道数据中心卫星”的新进展。具体是怎么回事呢？原来，FCC 批准了 SpaceX 发射 100 万颗轨道数据中心卫星 Starmind 的申请。SpaceX 发射申请遭到了亚马逊、Viasat、美国天文学会等的反对。亚马逊认为该计划不切实际，SpaceX 建成 Starmind 星座将需要数百年的时间。FCC 主席 Brendan Carr 则反驳说亚马逊的宽带卫星星座 Kuiper 的进度也并不顺利。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？在太空探索中，没有任何一个细节是小事。从一颗螺丝钉到几万行导航代码，正是无数工程师的严谨配合，才让人类能够飞向月球与更远的星辰。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261127-14c68956e4.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261127-14c68956e4.mp3"
    }
  },
  {
    "id": "daily-20261126-397544c32c",
    "topic": "航天",
    "title": "撒哈拉之眼",
    "source": "NASA Image of the Day",
    "url": "https://www.nasa.gov/image-detail/iss075e0274930/",
    "date": "2026-11-26",
    "publishedDate": "2026-11-26",
    "lengthCategory": "short",
    "durationSec": 57,
    "script": "抬头望向星空，人类派出的航天器正在轨道和深空里执行新的任务。最近，NASA Image of the Day报道了一条关于“撒哈拉之眼”的新进展。具体是怎么回事呢？原来，理查特结构，也被称为“撒哈拉之眼”，是从国际空间站在非洲上空拍摄的照片，它是一个被侵蚀的地质圆顶，约有 1 亿年前的历史，是由毛里塔尼亚国家的火成岩活动和隆起形成的。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一次航天任务的突破，都是把不可能变成可能的过程。也许十几年后，热爱科学的你也能参与设计飞向深空的下一代探测器！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261126-397544c32c.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261126-397544c32c.mp3"
    }
  },
  {
    "id": "daily-20261125-cd3b3bc672",
    "topic": "航天",
    "title": "NASA 计划 2028 年发射验证核电推进技术的探测器",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=85991",
    "date": "2026-11-25",
    "publishedDate": "2026-11-25",
    "lengthCategory": "medium",
    "durationSec": 80,
    "script": "每一次火箭点火和探测器飞行背后，都藏着航天工程师的巧妙构思。最近，Solidot 奇客科学报道了一条关于“NASA 计划 2028 年发射验证核电推进技术的探测器”的新进展。具体是怎么回事呢？原来，NASA 计划 2028 年发射验证深空核电推进技术的探测器 Space Reactor‑1 Freedom（SR-1）。SR-1 将利用核能和太阳能将 SkyFall 舱送往火星，SkyFall 内有三架新一代直升机，这些直升机将研究火星的地质和气候历史，探索新地形，搜寻地下冰层的迹象。SR-1 将配备一台布雷顿闭式循环裂变反应堆，使用高纯度但低浓缩的铀作为燃料，能产生 20 千瓦以上的电力。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一次航天任务的突破，都是把不可能变成可能的过程。也许十几年后，热爱科学的你也能参与设计飞向深空的下一代探测器！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261125-cd3b3bc672.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261125-cd3b3bc672.mp3"
    }
  },
  {
    "id": "daily-20261123-fc3f35dac0",
    "topic": "航天",
    "title": "中国详细介绍了2030年之前载人登月的路线",
    "source": "Spaceflight News · NASASpaceflight",
    "url": "https://www.nasaspaceflight.com/2026/11/china-roundup-2026-11/",
    "date": "2026-11-23",
    "publishedDate": "2026-11-23",
    "lengthCategory": "short",
    "durationSec": 52,
    "script": "来自航天发射场与空间站的新消息，带我们看看人类是如何一步步走向太空的。最近，Spaceflight News · NASASpaceflight报道了一条关于“中国详细介绍了2030年之前载人登月的路线”的新进展。具体是怎么回事呢？原来，中国已经制定了迄今为止最详细的宇航员登月路线图……com。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一次航天任务的突破，都是把不可能变成可能的过程。也许十几年后，热爱科学的你也能参与设计飞向深空的下一代探测器！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261123-fc3f35dac0.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261123-fc3f35dac0.mp3"
    }
  },
  {
    "id": "daily-20261122-fa6a07c6e9",
    "topic": "航天",
    "title": "夜空中的人造卫星轨迹",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=85953",
    "date": "2026-11-22",
    "publishedDate": "2026-11-22",
    "lengthCategory": "short",
    "durationSec": 42,
    "script": "抬头望向星空，人类派出的航天器正在轨道和深空里执行新的任务。根据Solidot 奇客科学的最新分享，夜空中的人造卫星轨迹。新西兰天文摄影师 Brendan Larsen 在今年 9 月的一个晚上，历时逾两个小时拍摄了 578 张夜空照片。随后通过后期拼接呈现出如今地球轨道上卫星的密集程度。为什么这件事值得我们留意呢？因为它展示了航天领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261122-fa6a07c6e9.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261122-fa6a07c6e9.mp3"
    }
  },
  {
    "id": "daily-20261121-0f63a437fa",
    "topic": "航天",
    "title": "丹麦 GomSpace 获得 800 万欧元的蓝色起源月球任务合同",
    "source": "Spaceflight News · European Spaceflight",
    "url": "https://europeanspaceflight.com/denmarks-gomspace-secures-e8m-contract-for-blue-origin-moon-mission/",
    "date": "2026-11-21",
    "publishedDate": "2026-11-21",
    "lengthCategory": "medium",
    "durationSec": 95,
    "script": "每一次火箭点火和探测器飞行背后，都藏着航天工程师的巧妙构思。今天我们要深入聊聊来自Spaceflight News · European Spaceflight的一篇特别报道：丹麦 GomSpace 获得 800 万欧元的蓝色起源月球任务合同。故事要从研究人员观察到的具体线索说起：丹麦卫星制造商 GomSpace 获得了一份价值 800 万欧元的合同，继续为蓝色起源的月球资源勘探任务开发两艘航天器。在 11 月 19 日宣布启动该项目第二阶段开发的公告中，GomSpace 并未将 Blue Origin 视为客户，仅将其称为“北美领先的公司”。把这条线索放到整个航天的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？在太空探索中，没有任何一个细节是小事。从一颗螺丝钉到几万行导航代码，正是无数工程师的严谨配合，才让人类能够飞向月球与更远的星辰。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261121-0f63a437fa.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261121-0f63a437fa.mp3"
    }
  },
  {
    "id": "daily-20261202-395bd2f74d",
    "topic": "太空",
    "title": "哈勃观测星海",
    "source": "NASA Image of the Day",
    "url": "https://www.nasa.gov/image-detail/55673381894-ff4ac25433-o/",
    "date": "2026-12-02",
    "publishedDate": "2026-12-02",
    "lengthCategory": "short",
    "durationSec": 53,
    "script": "今天我们的太空望远镜对准了宇宙深处，去看看那里的星辰与行星。最近，NASA Image of the Day报道了一条关于“哈勃观测星海”的新进展。具体是怎么回事呢？原来，这张美国宇航局哈勃太空望远镜的图像充满了彩虹色的星星，将帮助研究人员解释同一地区未来南希·格雷斯·罗马太空望远镜的数据。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？从太阳系的行星风暴到遥远星系的脉冲信号，每一束穿越太空来到地球的光，都在告诉我们地球家园是多么独特而珍贵。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261202-395bd2f74d.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261202-395bd2f74d.mp3"
    }
  },
  {
    "id": "daily-20261201-a16b819862",
    "topic": "太空",
    "title": "哈勃研究与银河系相似的星系",
    "source": "NASA Image of the Day",
    "url": "https://www.nasa.gov/image-detail/new-view-of-ngc-4394-raises-the-bar/",
    "date": "2026-12-01",
    "publishedDate": "2026-12-01",
    "lengthCategory": "short",
    "durationSec": 59,
    "script": "用空间望远镜看向浩瀚宇宙，远方的星球远比科幻故事还要奇妙。最近，NASA Image of the Day报道了一条关于“哈勃研究与银河系相似的星系”的新进展。具体是怎么回事呢？原来，在今天的欧空局/哈勃本月图片中，一个带有银河棒的明亮星系占据了中心舞台。这个星系被称为 NGC 4394，位于后发座（Berenice's Hair）。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？宇宙浩瀚无垠，人类目前读懂的还只是万里星空中的小小一页。保持对夜空的好奇，每次抬头看星星时，你也在和天文学家一起眺望宇宙的历史。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261201-a16b819862.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261201-a16b819862.mp3"
    }
  },
  {
    "id": "daily-20261126-dc6fbeafb8",
    "topic": "太空",
    "title": "天文学家可能发现了一个诞生于第一批恒星之前的黑洞",
    "source": "ScienceDaily Matter & Energy",
    "url": "https://www.sciencedaily.com/releases/2026/11/261122060346.htm",
    "date": "2026-11-26",
    "publishedDate": "2026-11-26",
    "lengthCategory": "medium",
    "durationSec": 92,
    "script": "在距离地球几亿公里甚至几光年外的宇宙深处，天文学家又捕捉到了新的线索。今天我们要深入聊聊来自ScienceDaily Matter & Energy的一篇特别报道：天文学家可能发现了一个诞生于第一批恒星之前的黑洞。故事要从研究人员观察到的具体线索说起：一个名为菲比的神秘物体，在短暂放大一颗遥远恒星时被发现，它可能是大爆炸后形成的原始黑洞。据估计，它的质量仅为月球的三倍，它可能是一个 130 亿年前的宇宙遗迹，为解开暗物质之谜提供了新的线索。把这条线索放到整个太空的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？宇宙浩瀚无垠，人类目前读懂的还只是万里星空中的小小一页。保持对夜空的好奇，每次抬头看星星时，你也在和天文学家一起眺望宇宙的历史。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261126-dc6fbeafb8.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261126-dc6fbeafb8.mp3"
    }
  },
  {
    "id": "daily-20261124-10ae625b7c",
    "topic": "太空",
    "title": "天文学家首次观察到恒星吞噬伴星并爆炸的过程",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=85966",
    "date": "2026-11-24",
    "publishedDate": "2026-11-24",
    "lengthCategory": "medium",
    "durationSec": 83,
    "script": "用空间望远镜看向浩瀚宇宙，远方的星球远比科幻故事还要奇妙。最近，Solidot 奇客科学报道了一条关于“天文学家首次观察到恒星吞噬伴星并爆炸的过程”的新进展。具体是怎么回事呢？原来，天文学家利用韦伯望远镜首次直接观察到仙女座的一颗巨大恒星吞噬伴星并爆炸的过程。当恒星演化至生命晚期，体积会急剧膨胀，可能吞噬附近轨道上的任何天体，在一个双星系统中，这被称为“共有包层阶段”。第一颗恒星外层会将自己的核心与第二颗恒星共同包裹，第二颗恒星不断损失轨道能量和角动量，释放的能量可加热并抛射包层。系统要么留下紧密双星，要么两颗恒星彻底并合。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？宇宙浩瀚无垠，人类目前读懂的还只是万里星空中的小小一页。保持对夜空的好奇，每次抬头看星星时，你也在和天文学家一起眺望宇宙的历史。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261124-10ae625b7c.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261124-10ae625b7c.mp3"
    }
  },
  {
    "id": "daily-20261123-d1e96f4988",
    "topic": "太空",
    "title": "一个神秘的间隙暗示从未爆炸的恒星诞生了黑洞",
    "source": "ScienceDaily Matter & Energy",
    "url": "https://www.sciencedaily.com/releases/2026/11/261121221126.htm",
    "date": "2026-11-23",
    "publishedDate": "2026-11-23",
    "lengthCategory": "medium",
    "durationSec": 87,
    "script": "在距离地球几亿公里甚至几光年外的宇宙深处，天文学家又捕捉到了新的线索。今天我们要深入聊聊来自ScienceDaily Matter & Energy的一篇特别报道：一个神秘的间隙暗示从未爆炸的恒星诞生了黑洞。故事要从研究人员观察到的具体线索说起：大质量恒星可能会悄悄塌缩成黑洞，而不会产生科学家通常预期的壮观的超新星爆炸。257 次黑洞合并的令人惊讶的模式表明，这些神秘的恒星消失可以解释整个宇宙中大量黑洞的起源。把这条线索放到整个太空的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？从太阳系的行星风暴到遥远星系的脉冲信号，每一束穿越太空来到地球的光，都在告诉我们地球家园是多么独特而珍贵。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261123-d1e96f4988.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261123-d1e96f4988.mp3"
    }
  },
  {
    "id": "daily-20261122-901fc926ae",
    "topic": "太空",
    "title": "地球捕获了一颗迷你月球",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=85957",
    "date": "2026-11-22",
    "publishedDate": "2026-11-22",
    "lengthCategory": "long",
    "durationSec": 130,
    "script": "今天我们的太空望远镜对准了宇宙深处，去看看那里的星辰与行星。今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：地球捕获了一颗迷你月球。故事要从研究人员观察到的具体线索说起：地球引力在今年四月捕获了一颗迷你小行星。这颗直径约 2 米的迷你月球将在地球轨道上一直停留到 12 月初，之后它将摆脱地球引力继续沿着绕太阳的轨道运行。由于其极其微小且暗淡，天文学家花了数周时间才确认它并非报废的人造卫星或卫星碎片。负责跟踪太阳系内小行星、彗星等天体的国际天文学联合会小行星中心在 10 月下旬将其命名为 2026 QQ8。地球其实并不缺乏迷你月球，天文学家曾多次用该名称描述被地球引力捕获的小行星：在地球轨道上停留约一年的 2006 RH120，绕地球运行约三年 2020 CD3。小行星中心主任 Matthew Payne 表示， 平均而言，在任何给定时刻，地球附近很可能存在类似的天体，它们通常会停留几周或几个月。把这条线索放到整个太空的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？从太阳系的行星风暴到遥远星系的脉冲信号，每一束穿越太空来到地球的光，都在告诉我们地球家园是多么独特而珍贵。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261122-901fc926ae.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261122-901fc926ae.mp3"
    }
  },
  {
    "id": "daily-20261121-3e6c400ff3",
    "topic": "太空",
    "title": "地球 28 光年外发现一个三星系统",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=85955",
    "date": "2026-11-21",
    "publishedDate": "2026-11-21",
    "lengthCategory": "short",
    "durationSec": 41,
    "script": "今天我们的太空望远镜对准了宇宙深处，去看看那里的星辰与行星。根据Solidot 奇客科学的最新分享，地球 28 光年外发现一个三星系统。天文学家在距离地球 28 光年处发现了一个三星系统，挑战了对恒星演化的现有观念。该系统被命名为 Welopōʻa，包括两颗白矮星和一颗红矮星。为什么这件事值得我们留意呢？因为它展示了太空领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261121-3e6c400ff3.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261121-3e6c400ff3.mp3"
    }
  },
  {
    "id": "daily-20261120-90aae4b26a",
    "topic": "太空",
    "title": "美国宇航局好奇号火星探测器收集样本",
    "source": "NASA Image of the Day",
    "url": "https://www.nasa.gov/image-detail/pia26804/",
    "date": "2026-11-20",
    "publishedDate": "2026-11-20",
    "lengthCategory": "short",
    "durationSec": 36,
    "script": "用空间望远镜看向浩瀚宇宙，远方的星球远比科幻故事还要奇妙。根据NASA Image of the Day的最新分享，美国宇航局好奇号火星探测器收集样本。这幅拼贴画展示了 NASA 好奇号火星探测器截至 2026 年 11 月捕获的 49 个钻孔。为什么这件事值得我们留意呢？因为它展示了太空领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261120-90aae4b26a.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261120-90aae4b26a.mp3"
    }
  },
  {
    "id": "daily-20261203-d5c6d121f9",
    "topic": "AI",
    "title": "OpenAI 基金会拥有 1670 亿美元资产，为美国资产最雄厚的慈善机构",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86063",
    "date": "2026-12-03",
    "publishedDate": "2026-12-03",
    "lengthCategory": "short",
    "durationSec": 54,
    "script": "当计算机拥有了向海量数据学习的本领，它会怎样帮人类观察世界呢？根据Solidot 奇客科学的最新分享，OpenAI 基金会拥有 1670 亿美元资产，为美国资产最雄厚的慈善机构。OpenAI 去年完成了公司架构调整，转变为一家营利性公司以方便筹集资金，原来的非营利组织则变成了 OpenAI 基金会，持有营利性公司 26% 的股权。根据 OpenAI 最新的税务申报文件，基金会所持股份的价值约为 1670 亿美元。为什么这件事值得我们留意呢？因为它展示了AI领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261203-d5c6d121f9.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261203-d5c6d121f9.mp3"
    }
  },
  {
    "id": "daily-20261202-7392534e36",
    "topic": "AI",
    "title": "您的电子邮件可能会由人工智能代理而不是人类来阅读。你应该为机器写作吗？",
    "source": "TechXplore AI",
    "url": "https://techxplore.com/news/2026-12-email-ai-agent-human-machine.html",
    "date": "2026-12-02",
    "publishedDate": "2026-12-02",
    "lengthCategory": "short",
    "durationSec": 68,
    "script": "当计算机拥有了向海量数据学习的本领，它会怎样帮人类观察世界呢？最近，TechXplore AI报道了一条关于“您的电子邮件可能会由人工智能代理而不是人类来阅读。你应该为机器写作吗？”的新进展。具体是怎么回事呢？原来，在过去的几个月里，我的工作收件箱焕发了活力。Emails are more polished, and typos are gone. Colleagues who once misspelled their own names in a rushed sign-off now send long, well-organized messages with bullet points, bold headings and flawless punctuation.。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261202-7392534e36.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261202-7392534e36.mp3"
    }
  },
  {
    "id": "daily-20261202-56b5965f35",
    "topic": "AI",
    "title": "牛津的 2026 年年度单词是 slopaganda",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86041",
    "date": "2026-12-02",
    "publishedDate": "2026-12-02",
    "lengthCategory": "medium",
    "durationSec": 78,
    "script": "今天我们来看看人工智能实验室里刚刚发生的一件新鲜事。最近，Solidot 奇客科学报道了一条关于“牛津的 2026 年年度单词是 slopaganda”的新进展。具体是怎么回事呢？原来，2026 年的牛津年度单词是 slopaganda。牛津语言专家从四个候选单词——doomerism、microdrama、post-literate和 slopaganda——中间挑选出 slopaganda，它的定义是利用生成式 AI 制作、通过网络——尤其是社交媒体——广泛传播的低质量宣传内容。它由 slop 和 propaganda 两个单词组合而成。slopaganda 以前被用于比喻粗制滥造、缺乏深度思考与分析的内容。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261202-56b5965f35.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261202-56b5965f35.mp3"
    }
  },
  {
    "id": "daily-20261201-97c545b0d1",
    "topic": "AI",
    "title": "运营 SAT 考试的非营利组织表示，其部分学生账户遭到黑客攻击",
    "source": "TechXplore AI",
    "url": "https://techxplore.com/news/2026-12-nonprofit-sat-student-accounts-hacked.html",
    "date": "2026-12-01",
    "publishedDate": "2026-12-01",
    "lengthCategory": "medium",
    "durationSec": 88,
    "script": "人工智能不仅能聊天和画画，科学家正教它学习解决真正的科学难题。今天我们要深入聊聊来自TechXplore AI的一篇特别报道：运营 SAT 考试的非营利组织表示，其部分学生账户遭到黑客攻击。故事要从研究人员观察到的具体线索说起：负责 SAT 和其他标准化考试的非营利组织美国大学理事会 (College Board) 表示，其系统遭到了“复杂的人工智能工具”的黑客攻击——这一漏洞发生在充满焦虑的大学招生季的高峰期。把这条线索放到整个AI的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261201-97c545b0d1.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261201-97c545b0d1.mp3"
    }
  },
  {
    "id": "daily-20261201-0c478b2766",
    "topic": "AI",
    "title": "你的写作方式会影响人工智能对你的评价吗？研究发现隐藏的偏见",
    "source": "TechXplore AI",
    "url": "https://techxplore.com/news/2026-11-affect-ai-hidden-biases.html",
    "date": "2026-12-01",
    "publishedDate": "2026-12-01",
    "lengthCategory": "medium",
    "durationSec": 90,
    "script": "当计算机拥有了向海量数据学习的本领，它会怎样帮人类观察世界呢？今天我们要深入聊聊来自TechXplore AI的一篇特别报道：你的写作方式会影响人工智能对你的评价吗？研究发现隐藏的偏见。故事要从研究人员观察到的具体线索说起：随着大型语言模型 (LLM) 越来越多地参与日常决策——从公司筛选求职者、住房平台选择租户到健康诊所对患者进行分类——达尔豪斯研究人员正在深入研究这些工具是否继承了构建它们的人类的偏见。把这条线索放到整个AI的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？当AI帮科学家处理海量数据时，人类就能腾出更多精力去思考更有创造力的问题。善用工具、独立思考，你也能和AI一起探索未知世界。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261201-0c478b2766.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261201-0c478b2766.mp3"
    }
  },
  {
    "id": "daily-20261130-5be2c5a579",
    "topic": "AI",
    "title": "Signal 将阻止 AI 助手通过屏幕读取消息",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86033",
    "date": "2026-11-30",
    "publishedDate": "2026-11-30",
    "lengthCategory": "long",
    "durationSec": 135,
    "script": "人工智能不仅能聊天和画画，科学家正教它学习解决真正的科学难题。今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：Signal 将阻止 AI 助手通过屏幕读取消息。故事要从研究人员观察到的具体线索说起：越来越多的智能手机内置了 AI 助手，如 Google 的 Gemini 和苹果的 Siri，它们能读取屏幕上显示的所有内容，将获取的任何信息存储起来，至于最终存储在本地数据库还是远程服务器，则取决于操作系统智能体（OS agent）。对于注重隐私的即时通讯应用 Signal 而言，它只能利用有限的手段、竭尽所能限制 AI 助手读取屏幕内容。在 Android 上，Signal 采取的应对措施是当 AI 助手首次尝试读取 Signal 屏幕内容时，自动开启屏幕安全（Screen security）功能。由于 Android 生态差异，不是所有 Android 手机能获得防屏幕读取保护。此外用户需要将 Signal 更新至 v8.35.1 或更高版本。在 iPhone 上，如果运行 iOS 27 和 Signal 8.37 或更高版本，那么 Block Siri AI 功能默认启用了。把这条线索放到整个AI的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261130-5be2c5a579.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261130-5be2c5a579.mp3"
    }
  },
  {
    "id": "daily-20261127-84ae1b817b",
    "topic": "AI",
    "title": "图库平台充斥着生成式 AI 图像",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=85999",
    "date": "2026-11-27",
    "publishedDate": "2026-11-27",
    "lengthCategory": "short",
    "durationSec": 44,
    "script": "今天我们来看看人工智能实验室里刚刚发生的一件新鲜事。根据Solidot 奇客科学的最新分享，图库平台充斥着生成式 AI 图像。根据发表在《The Quarterly Journal of Economics》期刊上的一项研究，今天的大型图库平台充斥着生成式 AI 图像。研究针对了一个在 2022 年 12 月允许创作者销售 GenAI 生成图像的大型图库。为什么这件事值得我们留意呢？因为它展示了AI领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261127-84ae1b817b.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261127-84ae1b817b.mp3"
    }
  },
  {
    "id": "daily-20261127-dd15da10d6",
    "topic": "AI",
    "title": "Take-Two 无法阻止用户利用 AI 将 GTA 6 移植到 PC 上",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86014",
    "date": "2026-11-27",
    "publishedDate": "2026-11-27",
    "lengthCategory": "medium",
    "durationSec": 116,
    "script": "当计算机拥有了向海量数据学习的本领，它会怎样帮人类观察世界呢？今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：Take-Two 无法阻止用户利用 AI 将 GTA 6 移植到 PC 上。故事要从研究人员观察到的具体线索说起：GTA 6 开发商 Rockstar 的母公司 Take-Two 与微软和索尼签署了独占协议，这款备受瞩目的大作目前只有主机版本，PC 版本发布时间未知。但在 AI 工具的帮助下 PC 玩家正以惊人的速度将 GTA 6 移植到 PC 上。Take-Two 已采取行动，试图遏制这一行为：他们通过 DMCA 通知从 GitHub 上删除了逾 3000 个相关库。但这并没有放缓 PC 版本的移植速度。移植者们已经能利用 AMD 中端显卡 9070XT 和 FSR 超分辨率技术在 Linux 上实现稳定运行 30+ FPS。把这条线索放到整个AI的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261127-dd15da10d6.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261127-dd15da10d6.mp3"
    }
  },
  {
    "id": "daily-20261203-447470f544",
    "topic": "科技",
    "title": "NSA 建议立即转向后量子加密",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86060",
    "date": "2026-12-03",
    "publishedDate": "2026-12-03",
    "lengthCategory": "medium",
    "durationSec": 100,
    "script": "一项好的工程与科技，能把实验室里的物理原理变成守护生活的超级工具。今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：NSA 建议立即转向后量子加密。故事要从研究人员观察到的具体线索说起：NSA 发表新闻稿，建议立即加速转向后量子加密技术，否则敏感信息可能面临泄露风险，关键任务系统可能受到干扰。NSA 称，Frontier SI 等公司接触美国政府，披露了目前使用的加密系统的安全问题。现代技术都依赖加密技术去实现安全通信和构建可信系统。当旧的加密系统发现弱点之后，过渡到更安全的后量子加密技术有助于确保长期安全。把这条线索放到整个科技的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？真正优秀的科技，不一定要看起来炫酷复杂，而是能稳稳当当地解决问题，让人们的生活更安全、更环保、更方便。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261203-447470f544.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261203-447470f544.mp3"
    }
  },
  {
    "id": "daily-20261201-74660c33b3",
    "topic": "科技",
    "title": "这种阻止子弹的金属泡沫可以使汽车变得更加安全",
    "source": "ScienceDaily Matter & Energy",
    "url": "https://www.sciencedaily.com/releases/2026/11/261130004225.htm",
    "date": "2026-12-01",
    "publishedDate": "2026-12-01",
    "lengthCategory": "short",
    "durationSec": 48,
    "script": "今天的科技故事，带大家拆开现代工程里的一个巧妙设计。根据ScienceDaily Matter & Energy的最新分享，这种阻止子弹的金属泡沫可以使汽车变得更加安全。轻质金属泡沫可以彻底改变汽车安全性，模拟显示与传统设计相比，碰撞严重程度可降低高达 94%。该材料可以在不增加重量的情况下更有效地吸收冲击能量，还可以帮助保护电动汽车电池免受损坏和火灾。为什么这件事值得我们留意呢？因为它展示了科技领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261201-74660c33b3.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261201-74660c33b3.mp3"
    }
  },
  {
    "id": "daily-20261201-8da7f467bc",
    "topic": "科技",
    "title": "哈佛大学的微型紫外线芯片可以帮助缩小量子计算机的尺寸",
    "source": "ScienceDaily AI & Math",
    "url": "https://www.sciencedaily.com/releases/2026/11/261126063333.htm",
    "date": "2026-12-01",
    "publishedDate": "2026-12-01",
    "lengthCategory": "short",
    "durationSec": 48,
    "script": "今天的科技故事，带大家拆开现代工程里的一个巧妙设计。根据ScienceDaily AI & Math的最新分享，哈佛大学的微型紫外线芯片可以帮助缩小量子计算机的尺寸。哈佛大学领导的研究人员开发了一种微型装置，通过有效地将红光转换为紫外线，产生的紫外线比以前的同类方法多 120 倍。这一突破可以解锁更小的量子计算机、超精密原子钟和紧凑的环境传感器。为什么这件事值得我们留意呢？因为它展示了科技领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261201-8da7f467bc.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261201-8da7f467bc.mp3"
    }
  },
  {
    "id": "daily-20261126-3ab0165421",
    "topic": "科技",
    "title": "IBM量子计算机在短短15分钟内解决了传统计算机无法解决的问题",
    "source": "ScienceDaily AI & Math",
    "url": "https://www.sciencedaily.com/releases/2026/11/261123231244.htm",
    "date": "2026-11-26",
    "publishedDate": "2026-11-26",
    "lengthCategory": "short",
    "durationSec": 69,
    "script": "一项好的工程与科技，能把实验室里的物理原理变成守护生活的超级工具。最近，ScienceDaily AI & Math报道了一条关于“IBM量子计算机在短短15分钟内解决了传统计算机无法解决的问题”的新进展。具体是怎么回事呢？原来，IBM 和芝加哥大学的研究人员证明，量子计算机可以在短短 15 分钟内完成极其复杂的计算，超出了领先的经典计算方法的实际能力。一种新颖的错误检测技术还使科学家能够对结果的准确性建立信心，克服量子计算的主要障碍。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一项大国工程和日常科技背后，都凝结着物理、材料和数学的智慧。留心观察身边的桥梁、列车和屏幕，你会发现科学就在脚下。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261126-3ab0165421.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261126-3ab0165421.mp3"
    }
  },
  {
    "id": "daily-20261123-fb014a1e7e",
    "topic": "科技",
    "title": "星际太阳帆在75%光速时遇到奇怪问题",
    "source": "ScienceDaily Matter & Energy",
    "url": "https://www.sciencedaily.com/releases/2026/11/261120071305.htm",
    "date": "2026-11-23",
    "publishedDate": "2026-11-23",
    "lengthCategory": "short",
    "durationSec": 67,
    "script": "今天的科技故事，带大家拆开现代工程里的一个巧妙设计。最近，ScienceDaily Matter & Energy报道了一条关于“星际太阳帆在75%光速时遇到奇怪问题”的新进展。具体是怎么回事呢？原来，科学家们发现了星际旅行的一个令人惊讶的障碍：在极端速度下，推动未来太阳帆的光实际上可能开始减慢它们的速度。一旦航天器达到光速的 75%，一些散射光就会开始产生阻力，这可能会使人类到达遥远恒星的计划变得复杂。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一项大国工程和日常科技背后，都凝结着物理、材料和数学的智慧。留心观察身边的桥梁、列车和屏幕，你会发现科学就在脚下。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261123-fb014a1e7e.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261123-fb014a1e7e.mp3"
    }
  },
  {
    "id": "daily-20261123-3f6729e1f5",
    "topic": "科技",
    "title": "激光聚焦世界之巅",
    "source": "NASA Earth Observatory",
    "url": "https://science.nasa.gov/earth/earth-observatory/laser-focus-at-the-top-of-the-world/",
    "date": "2026-11-23",
    "publishedDate": "2026-11-23",
    "lengthCategory": "short",
    "durationSec": 52,
    "script": "一项好的工程与科技，能把实验室里的物理原理变成守护生活的超级工具。最近，NASA Earth Observatory报道了一条关于“激光聚焦世界之巅”的新进展。具体是怎么回事呢？原来，美国宇航局开发的下一代大地测量仪器是帮助测量卫星轨道和地球形状的网络的一部分，已在挪威斯瓦尔巴群岛首次亮相。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？真正优秀的科技，不一定要看起来炫酷复杂，而是能稳稳当当地解决问题，让人们的生活更安全、更环保、更方便。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261123-3f6729e1f5.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261123-3f6729e1f5.mp3"
    }
  },
  {
    "id": "daily-20261120-25b27a09eb",
    "topic": "科技",
    "title": "只有一个原子厚的材料揭示了一个奇怪的量子秘密",
    "source": "ScienceDaily Matter & Energy",
    "url": "https://www.sciencedaily.com/releases/2026/11/261115085554.htm",
    "date": "2026-11-20",
    "publishedDate": "2026-11-20",
    "lengthCategory": "short",
    "durationSec": 68,
    "script": "在我们的城市、海洋与天空背后，许多看不见的硬核科技正在安静运转。最近，ScienceDaily Matter & Energy报道了一条关于“只有一个原子厚的材料揭示了一个奇怪的量子秘密”的新进展。具体是怎么回事呢？原来，大阪大学的研究人员发现，在单原子厚度的材料和金属之间的边界处形成了一种显着的量子态。他们观察到电子的行为就好像它们异常重一样，包括超薄层与其下方的铜之间相互作用产生的以前未见过的状态。这一史无前例的观察揭示了一种有前途的控制奇异量子行为的新方法。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？真正优秀的科技，不一定要看起来炫酷复杂，而是能稳稳当当地解决问题，让人们的生活更安全、更环保、更方便。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261120-25b27a09eb.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261120-25b27a09eb.mp3"
    }
  },
  {
    "id": "daily-20261120-f750f2f329",
    "topic": "科技",
    "title": "巴基斯坦太阳能革命如此成功，国家电网却落后了",
    "source": "BBC Science & Environment",
    "url": "https://www.bbc.co.uk/news/articles/ckvg2n2q3103o?at_medium=RSS&at_campaign=rss",
    "date": "2026-11-20",
    "publishedDate": "2026-11-20",
    "lengthCategory": "medium",
    "durationSec": 77,
    "script": "在我们的城市、海洋与天空背后，许多看不见的硬核科技正在安静运转。今天我们要深入聊聊来自BBC Science & Environment的一篇特别报道：巴基斯坦太阳能革命如此成功，国家电网却落后了。故事要从研究人员观察到的具体线索说起：人们安装自己的太阳能电池板帮助巴基斯坦太阳能发电比例从 1% 提高到 28%。把这条线索放到整个科技的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？真正优秀的科技，不一定要看起来炫酷复杂，而是能稳稳当当地解决问题，让人们的生活更安全、更环保、更方便。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261120-f750f2f329.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261120-f750f2f329.mp3"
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
    "id": "daily-20261202-99e40e55a7",
    "topic": "金融",
    "title": "碳定价：船舶估值的新市场信号",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-carbon-pricing-vessel-valuation.html",
    "date": "2026-12-02",
    "publishedDate": "2026-12-02",
    "lengthCategory": "medium",
    "durationSec": 81,
    "script": "用经济学家的眼光看生活，你会发现数字和价格背后有一套好玩的逻辑。最近，Phys.org Earth报道了一条关于“碳定价：船舶估值的新市场信号”的新进展。具体是怎么回事呢？原来，随着国际航运碳排放法规的收紧，节能船舶的经济价值重新引起人们的关注。减少碳排放的技术不仅可以帮助船东遵守环境法规：它们还可以提高船舶的市场价值。船舶需要大量资本投资并持续使用数十年，这使得船舶采购和新造船订单成为主要的长期承诺。生态船舶的购买成本通常比传统船舶更高，因此一个重要的问题是对清洁技术的投资是否不仅可以降低运营成本，而且可以提高转售价值。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？懂得金融和经济知识，不是为了数钱，而是为了明白每一份劳动、每一份信任和每一次选择背后的价值，做自己时间和零花钱的聪明小主人。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261202-99e40e55a7.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261202-99e40e55a7.mp3"
    }
  },
  {
    "id": "daily-20261202-816a7bdcf1",
    "topic": "金融",
    "title": "购物者和工作人员从被洪水淹没的零售公园中获救",
    "source": "BBC Science & Environment",
    "url": "https://www.bbc.co.uk/news/videos/c6rrgk550yn2o?at_medium=RSS&at_campaign=rss",
    "date": "2026-12-02",
    "publishedDate": "2026-12-02",
    "lengthCategory": "short",
    "durationSec": 37,
    "script": "买东西、存零花钱、管理资源，日常生活里的每个选择其实都藏着经济学智慧。根据BBC Science & Environment的最新分享，购物者和工作人员从被洪水淹没的零售公园中获救。严重洪水过后，基尔马诺克皇后大道零售公园的购物者不得不获救。为什么这件事值得我们留意呢？因为它展示了金融领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261202-816a7bdcf1.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261202-816a7bdcf1.mp3"
    }
  },
  {
    "id": "daily-20261201-ab6a375bb9",
    "topic": "金融",
    "title": "朝霞让喜马拉雅山沐浴在金色之中",
    "source": "NASA Earth Observatory",
    "url": "https://science.nasa.gov/earth/earth-observatory/alpenglow-bathes-himalayas-in-gold/",
    "date": "2026-12-01",
    "publishedDate": "2026-12-01",
    "lengthCategory": "short",
    "durationSec": 51,
    "script": "用经济学家的眼光看生活，你会发现数字和价格背后有一套好玩的逻辑。最近，NASA Earth Observatory报道了一条关于“朝霞让喜马拉雅山沐浴在金色之中”的新进展。具体是怎么回事呢？原来，低角度的阳光照亮了最高的山峰，而周围的山谷则陷入了阴影。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？懂得金融和经济知识，不是为了数钱，而是为了明白每一份劳动、每一份信任和每一次选择背后的价值，做自己时间和零花钱的聪明小主人。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261201-ab6a375bb9.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261201-ab6a375bb9.mp3"
    }
  },
  {
    "id": "daily-20261201-b64f0e0f4a",
    "topic": "金融",
    "title": "它正在为您列出清单并检查价格：人工智能假日购物",
    "source": "TechXplore AI",
    "url": "https://techxplore.com/news/2026-11-price-holiday-ai.html",
    "date": "2026-12-01",
    "publishedDate": "2026-12-01",
    "lengthCategory": "short",
    "durationSec": 58,
    "script": "钱和交易是怎么让全世界的人们互相合作的？今天我们来看一个有趣的金融故事。最近，TechXplore AI报道了一条关于“它正在为您列出清单并检查价格：人工智能假日购物”的新进展。具体是怎么回事呢？原来，从销售似乎每年都提早开始，到购物者清晨在大型商店外扎营抢购最优惠商品的愿望逐渐减弱，黑色星期五多年来发生了变化。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？懂得金融和经济知识，不是为了数钱，而是为了明白每一份劳动、每一份信任和每一次选择背后的价值，做自己时间和零花钱的聪明小主人。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261201-b64f0e0f4a.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261201-b64f0e0f4a.mp3"
    }
  },
  {
    "id": "daily-20261130-8e976f85e0",
    "topic": "金融",
    "title": "加纳金融系统在遭网络攻击后限制取款",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86031",
    "date": "2026-11-30",
    "publishedDate": "2026-11-30",
    "lengthCategory": "short",
    "durationSec": 42,
    "script": "钱和交易是怎么让全世界的人们互相合作的？今天我们来看一个有趣的金融故事。根据Solidot 奇客科学的最新分享，加纳金融系统在遭网络攻击后限制取款。在金融系统上周末遭到网络攻击之后，加纳央行宣布暂时限制客户从银行账户和移动钱包取款。发动网络攻击的被认为是智能体集群。为什么这件事值得我们留意呢？因为它展示了金融领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261130-8e976f85e0.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261130-8e976f85e0.mp3"
    }
  },
  {
    "id": "daily-20261127-2852e52abb",
    "topic": "金融",
    "title": "欧盟委员会称浏览器竞争是 DMA 优先事项",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86012",
    "date": "2026-11-27",
    "publishedDate": "2026-11-27",
    "lengthCategory": "short",
    "durationSec": 55,
    "script": "用经济学家的眼光看生活，你会发现数字和价格背后有一套好玩的逻辑。根据Solidot 奇客科学的最新分享，欧盟委员会称浏览器竞争是 DMA 优先事项。欧盟委员会回应了 Open Web Advocacy 的公开信，认可浏览器是互联网的入口，是内容出版商触达读者的主要方式，而浏览器竞争是 DMA（Digital Markets Act）的优先事项。欧盟委员会表示，目前正就相关事宜进行磋商，确保竞争对手的浏览器能在 iPhone 和 iPad 上与 Safari 展开有效竞争。为什么这件事值得我们留意呢？因为它展示了金融领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261127-2852e52abb.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261127-2852e52abb.mp3"
    }
  },
  {
    "id": "daily-20261202-10c4889f62",
    "topic": "地理",
    "title": "英格兰的荒山正在增长。为什么他们如此难以阻止？",
    "source": "BBC Science & Environment",
    "url": "https://www.bbc.co.uk/news/articles/cwrkgljp7gezo?at_medium=RSS&at_campaign=rss",
    "date": "2026-12-02",
    "publishedDate": "2026-12-02",
    "lengthCategory": "medium",
    "durationSec": 77,
    "script": "地图上的每一条海岸线、每一座雪山，都有一段跨越百万年的地理传奇。今天我们要深入聊聊来自BBC Science & Environment的一篇特别报道：英格兰的荒山正在增长。为什么他们如此难以阻止？。故事要从研究人员观察到的具体线索说起：为什么非法倾倒垃圾如此普遍——政府承诺解决这个问题会带来什么影响吗。把这条线索放到整个地理的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？跨越山海的地理故事告诉我们，哪怕相隔万里，不同大陆的气候与生态也紧紧相连。爱护我们身边的环境，就是在守护整颗蓝色星球。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261202-10c4889f62.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261202-10c4889f62.mp3"
    }
  },
  {
    "id": "daily-20261202-c3265a7b18",
    "topic": "地理",
    "title": "为什么化石燃料的最终游戏不需要缔约方会议达成共识",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-fossil-fuel-endgame-doesnt-require.html",
    "date": "2026-12-02",
    "publishedDate": "2026-12-02",
    "lengthCategory": "short",
    "durationSec": 42,
    "script": "地图上的每一条海岸线、每一座雪山，都有一段跨越百万年的地理传奇。根据Phys.org Earth的最新分享，为什么化石燃料的最终游戏不需要缔约方会议达成共识。今年在土耳其安塔利亚举行的联合国气候谈判未能达成协议。近 200 个国家花了两周时间争论最终协议是否可以提及逐步淘汰化石燃料。为什么这件事值得我们留意呢？因为它展示了地理领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261202-c3265a7b18.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261202-c3265a7b18.mp3"
    }
  },
  {
    "id": "daily-20261201-d90eb4ed5d",
    "topic": "地理",
    "title": "地球的构造引擎可能在 25 亿年前就已启动",
    "source": "ScienceDaily Earth & Climate",
    "url": "https://www.sciencedaily.com/releases/2026/11/261128193114.htm",
    "date": "2026-12-01",
    "publishedDate": "2026-12-01",
    "lengthCategory": "medium",
    "durationSec": 88,
    "script": "旋转地球仪，高山、深海、沙漠和季风正在地球表面上演跨越千里的联动。今天我们要深入聊聊来自ScienceDaily Earth & Climate的一篇特别报道：地球的构造引擎可能在 25 亿年前就已启动。故事要从研究人员观察到的具体线索说起：隐藏在古代岩石中的神秘化学指纹揭示了大约 25 亿年前地球地质历史的根本转变。科学家发现，地球最早地壳的痕迹突然从地质记录中消失，这标志着地球表面演化的巨大变化。把这条线索放到整个地理的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？跨越山海的地理故事告诉我们，哪怕相隔万里，不同大陆的气候与生态也紧紧相连。爱护我们身边的环境，就是在守护整颗蓝色星球。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261201-d90eb4ed5d.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261201-d90eb4ed5d.mp3"
    }
  },
  {
    "id": "daily-20261201-80d925ea49",
    "topic": "地理",
    "title": "科学家表示，最近发生的许多地震更多的是巧合，而不是令人担忧",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-earthquakes-coincidence-scientists.html",
    "date": "2026-12-01",
    "publishedDate": "2026-12-01",
    "lengthCategory": "medium",
    "durationSec": 89,
    "script": "地图上的每一条海岸线、每一座雪山，都有一段跨越百万年的地理传奇。今天我们要深入聊聊来自Phys.org Earth的一篇特别报道：科学家表示，最近发生的许多地震更多的是巧合，而不是令人担忧。故事要从研究人员观察到的具体线索说起：过去 11 天内发生了 15 次强烈地震，其中两次相对较大的地震在周日至周一之间仅相隔 10.5 小时。地震学家表示，虽然这似乎不常见，但这并不意外，也不是即将发生更大地震的迹象。把这条线索放到整个地理的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？地球不是一块块孤立拼图的堆砌，沙漠的风、大洋的流、高山的雪都在互相影响。读懂了地理，你手里的地图就会变成一部立体的地球百科全书。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261201-80d925ea49.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261201-80d925ea49.mp3"
    }
  },
  {
    "id": "daily-20261126-91374f1def",
    "topic": "地理",
    "title": "科学家在红海下方一英里多处发现神秘湖泊",
    "source": "ScienceDaily Plants & Animals",
    "url": "https://www.sciencedaily.com/releases/2026/11/261125045259.htm",
    "date": "2026-11-26",
    "publishedDate": "2026-11-26",
    "lengthCategory": "short",
    "durationSec": 68,
    "script": "旋转地球仪，高山、深海、沙漠和季风正在地球表面上演跨越千里的联动。最近，ScienceDaily Plants & Animals报道了一条关于“科学家在红海下方一英里多处发现神秘湖泊”的新进展。具体是怎么回事呢？原来，在红海表面一英里多的地方，科学家们发现了罕见的水下湖泊，这些湖泊可以揭示有关地球古代海洋的秘密以及外星生命的可能性。这些极咸、无氧的环境被称为盐水池，令人惊讶地充满了微生物，挑战了我们对生物体可以生存的理解。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？地球不是一块块孤立拼图的堆砌，沙漠的风、大洋的流、高山的雪都在互相影响。读懂了地理，你手里的地图就会变成一部立体的地球百科全书。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261126-91374f1def.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261126-91374f1def.mp3"
    }
  },
  {
    "id": "daily-20261126-cfea6ef40c",
    "topic": "地理",
    "title": "在决议岛寻求庇护",
    "source": "NASA Earth Observatory",
    "url": "https://science.nasa.gov/earth/earth-observatory/seeking-refuge-on-resolution-island/",
    "date": "2026-11-26",
    "publishedDate": "2026-11-26",
    "lengthCategory": "short",
    "durationSec": 51,
    "script": "今天我们跟着地理学家的脚步，去探索地球上一个奇特的角落。最近，NASA Earth Observatory报道了一条关于“在决议岛寻求庇护”的新进展。具体是怎么回事呢？原来，新西兰人长期以来一直希望该岛成为本地鸟类的无捕食者区域，但游泳的白鼬也表现出了自己的决心。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？跨越山海的地理故事告诉我们，哪怕相隔万里，不同大陆的气候与生态也紧紧相连。爱护我们身边的环境，就是在守护整颗蓝色星球。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261126-cfea6ef40c.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261126-cfea6ef40c.mp3"
    }
  },
  {
    "id": "daily-20261124-23e31b5322",
    "topic": "地理",
    "title": "越来越多的年轻远足者因过于依赖 Google Maps 迷路或遇险",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=85970",
    "date": "2026-11-24",
    "publishedDate": "2026-11-24",
    "lengthCategory": "short",
    "durationSec": 54,
    "script": "地图上的每一条海岸线、每一座雪山，都有一段跨越百万年的地理传奇。根据Solidot 奇客科学的最新分享，越来越多的年轻远足者因过于依赖 Google Maps 迷路或遇险。救援人员表示，越来越多的年轻远足者因过于依赖 Google Maps 导航而迷路或遇险。救援组织 Wasdale Mountain Rescue Team 在一次救援行动后指出，Google Maps 并非为山区设计的，与纸质地图不同，地图应用无法显示陡峭的突出岩石、山间小径以及能呈现地形三维形态的等高线。为什么这件事值得我们留意呢？因为它展示了地理领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261124-23e31b5322.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261124-23e31b5322.mp3"
    }
  },
  {
    "id": "daily-20261123-d3a6954b34",
    "topic": "地理",
    "title": "科学史上的今天（2007年）：探索者号成为第一艘在南大洋沉没的游轮",
    "source": "维基百科 · 科学史上的今天",
    "url": "https://en.wikipedia.org/wiki/MV_Explorer_(1969)",
    "date": "2026-11-23",
    "publishedDate": "2026-11-23",
    "lengthCategory": "medium",
    "durationSec": 92,
    "script": "旋转地球仪，高山、深海、沙漠和季风正在地球表面上演跨越千里的联动。今天我们要深入聊聊来自维基百科 · 科学史上的今天的一篇特别报道：科学史上的今天（2007年）：探索者号成为第一艘在南大洋沉没的游轮。故事要从研究人员观察到的具体线索说起：MS Explorer 或 MV Explorer 是一艘在利比里亚注册的游轮，用于南极洲巡航。2007 年 11 月 23 日，她与南极浮冰撞击后，成为第一艘在那里沉没的游轮。所有乘客和船员均获救。把这条线索放到整个地理的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？跨越山海的地理故事告诉我们，哪怕相隔万里，不同大陆的气候与生态也紧紧相连。爱护我们身边的环境，就是在守护整颗蓝色星球。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261123-d3a6954b34.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261123-d3a6954b34.mp3"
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
    "id": "daily-20261123-0ac3b8d6d8",
    "topic": "发明",
    "title": "巴西慈善领袖表示：“我们必须彻底改造这个系统”",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/2026/11/we-had-to-reinvent-the-system-completely-brazilian-philanthropy-leader-says/",
    "date": "2026-11-23",
    "publishedDate": "2026-11-23",
    "lengthCategory": "short",
    "durationSec": 49,
    "script": "许多改变世界的伟大发明，最初都来自一次不经意的观察，或者对大自然本领的模仿。根据Mongabay Wildlife的最新分享，巴西慈善领袖表示：“我们必须彻底改造这个系统”。2025 年 11 月，原住民和非洲人后裔、前线捍卫者和民间社会运动在巴西贝伦以前所未有的人数动员起来，在第 30 届联合国气候变化大会 (COP30) 上倡导他们的要求。关键需求之一是直接获得气候融资。为什么这件事值得我们留意呢？因为它展示了发明领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261123-0ac3b8d6d8.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261123-0ac3b8d6d8.mp3"
    }
  },
  {
    "id": "daily-20261121-c6fd4e1582",
    "topic": "发明",
    "title": "测量草莓皮强度的设备将为育种者提供帮助",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-11-device-strawberry-skin-strength-aid.html",
    "date": "2026-11-21",
    "publishedDate": "2026-11-21",
    "lengthCategory": "short",
    "durationSec": 45,
    "script": "今天我们要认识一项聪明又好玩的发明，看看它背后的灵感是从哪儿来的。根据Phys.org Biology的最新分享，测量草莓皮强度的设备将为育种者提供帮助。得益于昆士兰大学工程系学生开发的工具，有弹性的草莓品种将更容易识别。该原型测量草莓皮的强度，这是昆士兰州第一产业部澳大利亚草莓育种计划的一个关键育种考虑因素。为什么这件事值得我们留意呢？因为它展示了发明领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261121-c6fd4e1582.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261121-c6fd4e1582.mp3"
    }
  },
  {
    "id": "daily-20261121-13c3774efe",
    "topic": "发明",
    "title": "科学历史的今天（1877年）：托马斯·爱迪生宣布发明留声机，这是一种能够录…",
    "source": "维基百科 · 科学史上的今天",
    "url": "https://en.wikipedia.org/wiki/Thomas_Edison",
    "date": "2026-11-21",
    "publishedDate": "2026-11-21",
    "lengthCategory": "short",
    "durationSec": 52,
    "script": "当工程师遇到卡脖子的难题时，一个巧妙的小点子往往能打开全新的大门。根据维基百科 · 科学史上的今天的最新分享，科学历史的今天（1877年）：托马斯·爱迪生宣布发明留声机，这是一种能够录…。托马斯·阿尔瓦·爱迪生是一位美国发明家和商人，以其在白炽灯泡、留声机、电力分配和早期电影方面的研究而闻名。爱迪生通用电气公司与竞争对手汤姆森-休斯顿电气公司合并，成立了通用电气。为什么这件事值得我们留意呢？因为它展示了发明领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261121-13c3774efe.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261121-13c3774efe.mp3"
    }
  },
  {
    "id": "daily-20261120-d52fe17139",
    "topic": "发明",
    "title": "全球专利申请量创新高",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=85933",
    "date": "2026-11-20",
    "publishedDate": "2026-11-20",
    "lengthCategory": "short",
    "durationSec": 45,
    "script": "今天我们要认识一项聪明又好玩的发明，看看它背后的灵感是从哪儿来的。根据Solidot 奇客科学的最新分享，全球专利申请量创新高。世界知识产权组织公布的年度《世界知识产权指标》（WIPI）报告显示，2025 年全球专利申请量 394 万件，同比增长 6%，创近十年来最快增速。这可能与利用 AI 加快专利申请相关。为什么这件事值得我们留意呢？因为它展示了发明领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261120-d52fe17139.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261120-d52fe17139.mp3"
    }
  },
  {
    "id": "daily-20261120-807000b746",
    "topic": "发明",
    "title": "Vint Cerf 谈 TCP/IP 为何从未申请专利",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=85944",
    "date": "2026-11-20",
    "publishedDate": "2026-11-20",
    "lengthCategory": "medium",
    "durationSec": 117,
    "script": "今天我们要认识一项聪明又好玩的发明，看看它背后的灵感是从哪儿来的。今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：Vint Cerf 谈 TCP/IP 为何从未申请专利。故事要从研究人员观察到的具体线索说起：现年 83 岁的 Vint Cerf 因在 1970 年代与 Bob Kahn 合作设计了 TCP/IP 协议而被誉为互联网之父，他在今年早些时候卸任 Google 首席互联网布道官一职，但并没停止工作，他正参与创办名为 Tolero 的公司，为星际 互联网构建软件。他接受采访时开玩笑的说，光速太慢了。Vint Cerf 谈论了当年设计 TCP/IP 协议时为什么没有为其申请专利。他说，1970 年代初在开发 TCP/IP 项目时，曾反复思考几个问题：是否应该为它申请专利。是否应该设置其它限制。是否应该将其作为一项需要获得许可才能使用的技术。把这条线索放到整个发明的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？大发明家并不是永远不犯错的超人，他们只是比别人更善于观察细节，甚至能从一次实验失误或一只小动物身上找到灵感。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261120-807000b746.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261120-807000b746.mp3"
    }
  },
  {
    "id": "daily-20261119-9ddcace2dd",
    "topic": "发明",
    "title": "美国和欧洲聚乙烯包装和替代品的新生命周期评估",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-11-life-polyethylene-packaging-alternatives-europe.html",
    "date": "2026-11-19",
    "publishedDate": "2026-11-19",
    "lengthCategory": "short",
    "durationSec": 42,
    "script": "当工程师遇到卡脖子的难题时，一个巧妙的小点子往往能打开全新的大门。根据Phys.org Earth的最新分享，美国和欧洲聚乙烯包装和替代品的新生命周期评估。一项新的研究评估了五种主要的 PE 包装应用，并围绕三个密切相关的当前问题进行了分析。PE 与纸张、玻璃和金属替代品相比如何。为什么这件事值得我们留意呢？因为它展示了发明领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261119-9ddcace2dd.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261119-9ddcace2dd.mp3"
    }
  },
  {
    "id": "daily-20261202-0ed82950a2",
    "topic": "生物",
    "title": "当局在秘鲁机场查获 677 只野生动物。两名中国公民被捕",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/short-article/2026/12/authorities-seize-677-wild-animals-at-airport-in-peru-two-chinese-nationals-arrested/",
    "date": "2026-12-02",
    "publishedDate": "2026-12-02",
    "lengthCategory": "medium",
    "durationSec": 72,
    "script": "今天我们走进奇妙的生物圈，去认识一位身怀绝技的生命朋友。最近，Mongabay Wildlife报道了一条关于“当局在秘鲁机场查获 677 只野生动物。两名中国公民被捕”的新进展。具体是怎么回事呢？原来，On Nov. 27, Peruvian authorities announced the seizure of 677 live wild animals — including tarantulas, centipedes, scorpions and lizards — hidden inside two suitcases at Lima’s Jorge Chávez International Airport.将动物用湿纸巾包裹并装在自封袋和塑料容器中。货物正在运往中国的途中，并且。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？从深海到森林，生命总能找到令人惊叹的出路。去公园或郊外时，带着安静和礼貌去观察小生物，你会发现一个热闹非凡的微观世界。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261202-0ed82950a2.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261202-0ed82950a2.mp3"
    }
  },
  {
    "id": "daily-20261202-35f059a0b7",
    "topic": "生物",
    "title": "精确放置的信号诱导干细胞形成人类腹部的开始",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-precisely-coax-stem-cells-human.html",
    "date": "2026-12-02",
    "publishedDate": "2026-12-02",
    "lengthCategory": "short",
    "durationSec": 41,
    "script": "生命世界远比我们想象的更聪明，每一种生物身体里都藏着精妙的科学密码。根据Phys.org Biology的最新分享，精确放置的信号诱导干细胞形成人类腹部的开始。哈佛大学的科学家们发现了一种诱导干细胞形成人体上腹部的方法，为阐明疾病的原因和有朝一日培育替代器官开辟了一条潜在途径。为什么这件事值得我们留意呢？因为它展示了生物领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261202-35f059a0b7.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261202-35f059a0b7.mp3"
    }
  },
  {
    "id": "daily-20261201-4a20a0001a",
    "topic": "生物",
    "title": "只饲养健康的狗可能会适得其反——从长远来看，预防腊肠犬疾病的努力会带来怎样…",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-11-healthy-dogs-backfire-efforts-disease.html",
    "date": "2026-12-01",
    "publishedDate": "2026-12-01",
    "lengthCategory": "short",
    "durationSec": 48,
    "script": "生命世界远比我们想象的更聪明，每一种生物身体里都藏着精妙的科学密码。根据Phys.org Biology的最新分享，只饲养健康的狗可能会适得其反——从长远来看，预防腊肠犬疾病的努力会带来怎样…。如果你在狗身上发现了遗传病，那么显而易见的解决方案难道不是只培育最健康的动物吗。理论上，这样做可以尽快消除致病基因，因为父母都不会将该基因遗传给后代。为什么这件事值得我们留意呢？因为它展示了生物领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261201-4a20a0001a.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261201-4a20a0001a.mp3"
    }
  },
  {
    "id": "daily-20261201-e96a2bd9c4",
    "topic": "生物",
    "title": "科学家在1000年前的瓜子中发现了意想不到的东西",
    "source": "ScienceDaily Plants & Animals",
    "url": "https://www.sciencedaily.com/releases/2026/11/261128014306.htm",
    "date": "2026-12-01",
    "publishedDate": "2026-12-01",
    "lengthCategory": "short",
    "durationSec": 66,
    "script": "在地球数十亿年的生命演化中，动物、植物和微生物练就了令人惊叹的生存绝活。最近，ScienceDaily Plants & Animals报道了一条关于“科学家在1000年前的瓜子中发现了意想不到的东西”的新进展。具体是怎么回事呢？原来，从中世纪中国港口发现的古代瓜子表明，几个世纪前种植的瓜子可能远不如现代品种甜，而且起源于南亚。它们翠绿的果肉也暗示了农作物的进化与中国古代艺术传统之间的显着联系。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一种生物都是历经千万年自然选择留下的生命奇迹。尊重生命、保护生物多样性，不仅是在保护动物和植物，也是在留住大自然最宝贵的智慧库。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261201-e96a2bd9c4.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261201-e96a2bd9c4.mp3"
    }
  },
  {
    "id": "daily-20261130-e4263d14cf",
    "topic": "生物",
    "title": "罕见基因突变对身高影响最多高达 17 厘米",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86032",
    "date": "2026-11-30",
    "publishedDate": "2026-11-30",
    "lengthCategory": "medium",
    "durationSec": 77,
    "script": "今天我们走进奇妙的生物圈，去认识一位身怀绝技的生命朋友。最近，Solidot 奇客科学报道了一条关于“罕见基因突变对身高影响最多高达 17 厘米”的新进展。具体是怎么回事呢？原来，美国再生元制药公司旗下基因组研究机构在对 140 万人的遗传学数据展开深度分析后发现，某些罕见的基因突变会对人类身高产生巨大影响。成年人身高的差异约有 80%-90% 由遗传决定。此前针对常见基因突变的研究已绘制出数千个可能影响身高的 DNA 变异图谱。然而罕见基因突变如何影响身高，此前尚未得到充分研究。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？从深海到森林，生命总能找到令人惊叹的出路。去公园或郊外时，带着安静和礼貌去观察小生物，你会发现一个热闹非凡的微观世界。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261130-e4263d14cf.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261130-e4263d14cf.mp3"
    }
  },
  {
    "id": "daily-20261127-c08efae596",
    "topic": "生物",
    "title": "基因编辑猪肾在人体内正常工作一年",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86003",
    "date": "2026-11-27",
    "publishedDate": "2026-11-27",
    "lengthCategory": "medium",
    "durationSec": 115,
    "script": "今天我们走进奇妙的生物圈，去认识一位身怀绝技的生命朋友。今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：基因编辑猪肾在人体内正常工作一年。故事要从研究人员观察到的具体线索说起：基因编辑猪肾在人体内正常工作一年。58 岁的美国新罕布什尔州居民 Molly Falco 迎来了接受猪肾移植一周年的重要时刻。去年 11 月 22 日，她在麻省总医院接受了基因编辑猪肾移植手术。过去一年里，猪肾持续承担清除体内毒素、产生尿液及调节体液平衡等功能，让长期饱受肾病困扰的她逐渐恢复正常生活。如今她重新开起了汽车，能够为家人做饭，甚至计划恢复滑雪。美国约 9 万人正在等待肾脏移植，而 2025 年实际完成的肾移植手术不足 2.6 万例。把这条线索放到整个生物的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？每一种生物都是历经千万年自然选择留下的生命奇迹。尊重生命、保护生物多样性，不仅是在保护动物和植物，也是在留住大自然最宝贵的智慧库。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261127-c08efae596.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261127-c08efae596.mp3"
    }
  },
  {
    "id": "daily-20261127-a25c35016f",
    "topic": "生物",
    "title": "中国发现新古人类支系",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86002",
    "date": "2026-11-27",
    "publishedDate": "2026-11-27",
    "lengthCategory": "medium",
    "durationSec": 90,
    "script": "生命世界远比我们想象的更聪明，每一种生物身体里都藏着精妙的科学密码。最近，Solidot 奇客科学报道了一条关于“中国发现新古人类支系”的新进展。具体是怎么回事呢？原来，中科院研究人员针对在南宁隆安穿山洞和柳州鹿寨龙船洞两处地点获得的 4 颗人类牙齿化石（分别距今至少 10.1 万年和 10.5 万年—4.3 万年）开展了古蛋白质组学和形态学综合分析。研究人员将穿山洞和龙船洞发现的牙齿，与其他人属标本进行比较。结果显示，两个组合呈现出截然不同的表型特征。研究人员对龙船洞以及穿山洞样本进行了古蛋白质提取，发现龙船洞样本可能代表华南地区一支具有丹尼索瓦亲缘关系的谱系，而穿山洞牙齿可能属于华南地区一支不同于丹尼索瓦人的独立谱系。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？从深海到森林，生命总能找到令人惊叹的出路。去公园或郊外时，带着安静和礼貌去观察小生物，你会发现一个热闹非凡的微观世界。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261127-a25c35016f.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261127-a25c35016f.mp3"
    }
  },
  {
    "id": "daily-20261126-9226f07978",
    "topic": "生物",
    "title": "思想是由什么构成的？为什么人类意识可能超出人工智能的范围",
    "source": "ScienceDaily AI & Math",
    "url": "https://www.sciencedaily.com/releases/2026/11/261124055712.htm",
    "date": "2026-11-26",
    "publishedDate": "2026-11-26",
    "lengthCategory": "medium",
    "durationSec": 72,
    "script": "今天我们走进奇妙的生物圈，去认识一位身怀绝技的生命朋友。最近，ScienceDaily AI & Math报道了一条关于“思想是由什么构成的？为什么人类意识可能超出人工智能的范围”的新进展。具体是怎么回事呢？原来，一项新理论表明，大脑可以通过化学方式编码和检索记忆，而不是仅仅依赖电信号。研究人员提出，脑细胞与其周围分子之间的相互作用可以帮助解释记忆、情感和思想之间的密切联系。他们的发现挑战了越来越强大的计算机最终能够发展出类人意识的假设。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一种生物都是历经千万年自然选择留下的生命奇迹。尊重生命、保护生物多样性，不仅是在保护动物和植物，也是在留住大自然最宝贵的智慧库。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261126-9226f07978.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261126-9226f07978.mp3"
    }
  },
  {
    "id": "daily-20261202-12af99f025",
    "topic": "大自然",
    "title": "观看：风暴给南加州带来暴雨和山洪",
    "source": "BBC Science & Environment",
    "url": "https://www.bbc.co.uk/news/videos/cwdd15ye27gyo?at_medium=RSS&at_campaign=rss",
    "date": "2026-12-02",
    "publishedDate": "2026-12-02",
    "lengthCategory": "short",
    "durationSec": 36,
    "script": "今天的大自然探索，带大家去看看地球生态圈里的一场奇妙变化。根据BBC Science & Environment的最新分享，观看：风暴给南加州带来暴雨和山洪。美国国家气象局表示，一些地区可能在短短 24 小时内就会遭遇一个月的降雨量。为什么这件事值得我们留意呢？因为它展示了大自然领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261202-12af99f025.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261202-12af99f025.mp3"
    }
  },
  {
    "id": "daily-20261202-92738b0332",
    "topic": "大自然",
    "title": "野生猴子根据天气和食物供应的变化调整生物钟",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-wild-monkeys-adjust-body-clocks.html",
    "date": "2026-12-02",
    "publishedDate": "2026-12-02",
    "lengthCategory": "short",
    "durationSec": 60,
    "script": "只要停下脚步仔细倾听和观察，森林、海洋和天空就会给你讲一段动人的自然故事。最近，Phys.org Biology报道了一条关于“野生猴子根据天气和食物供应的变化调整生物钟”的新进展。具体是怎么回事呢？原来，一项揭示生物钟如何在自然世界不可预测的条件下运作的新研究表明，野生猴子会根据不断变化的天气、日光和季节性食物供应来调整每日体温节律的时间。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？不用等到去遥远的保护区，窗外的云朵、雨后的泥土和迁徙的候鸟，每天都在上演大自然的纪录片，等着细心的你去发现。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261202-92738b0332.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261202-92738b0332.mp3"
    }
  },
  {
    "id": "daily-20261201-b39753607e",
    "topic": "大自然",
    "title": "降雨仍在继续，零售公园被淹近 200 人获救",
    "source": "BBC Science & Environment",
    "url": "https://www.bbc.co.uk/news/articles/cmgreqerdz75o?at_medium=RSS&at_campaign=rss",
    "date": "2026-12-01",
    "publishedDate": "2026-12-01",
    "lengthCategory": "short",
    "durationSec": 53,
    "script": "只要停下脚步仔细倾听和观察，森林、海洋和天空就会给你讲一段动人的自然故事。最近，BBC Science & Environment报道了一条关于“降雨仍在继续，零售公园被淹近 200 人获救”的新进展。具体是怎么回事呢？原来，经过一天的暴雨和洪水之后，苏格兰部分地区的道路和铁路仍然中断。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？大自然里的每一滴雨、每一只鸟、每一棵树都处在微妙的平衡之中。当我们学会像生态学家一样思考，就会更加懂得如何与自然温柔相处。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261201-b39753607e.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261201-b39753607e.mp3"
    }
  },
  {
    "id": "daily-20261201-abde05bdc8",
    "topic": "大自然",
    "title": "法官命令巴西加强扑灭森林火灾",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-brazil-forest.html",
    "date": "2026-12-01",
    "publishedDate": "2026-12-01",
    "lengthCategory": "short",
    "durationSec": 38,
    "script": "只要停下脚步仔细倾听和观察，森林、海洋和天空就会给你讲一段动人的自然故事。根据Phys.org Earth的最新分享，法官命令巴西加强扑灭森林火灾。巴西最高法院法官周一命令政府加大对亚马逊地区森林火灾的扑灭力度，那里的烟雾笼罩着整个城市。为什么这件事值得我们留意呢？因为它展示了大自然领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261201-abde05bdc8.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261201-abde05bdc8.mp3"
    }
  },
  {
    "id": "daily-20261130-8dae21c3cc",
    "topic": "大自然",
    "title": "全世界 20 年内净减少 1.77 亿公顷天然林",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86026",
    "date": "2026-11-30",
    "publishedDate": "2026-11-30",
    "lengthCategory": "medium",
    "durationSec": 111,
    "script": "只要停下脚步仔细倾听和观察，森林、海洋和天空就会给你讲一段动人的自然故事。今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：全世界 20 年内净减少 1.77 亿公顷天然林。故事要从研究人员观察到的具体线索说起：天然林具有难以替代的生态价值，但目前正面临严重损失。武汉大学的研究人员在《nature communications》上发表了一项研究，基于卫星遥感数据估算出 2001-2020 年间全球天然林净损失面积达 1.77 亿公顷。不同地区的天然林损失的模式并不同，热带和北方森林地区主要是野火，森林区域边缘地带主要是砍伐，温带主要是天然林被人工林所取代。森林砍伐和森林退化导致地上生物量分别亏损 170 亿吨和 50 亿吨。把这条线索放到整个大自然的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？大自然里的每一滴雨、每一只鸟、每一棵树都处在微妙的平衡之中。当我们学会像生态学家一样思考，就会更加懂得如何与自然温柔相处。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261130-8dae21c3cc.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261130-8dae21c3cc.mp3"
    }
  },
  {
    "id": "daily-20261126-5ee00321b7",
    "topic": "大自然",
    "title": "龙舌兰酒的宿醉：这种饮料的成功如何导致了墨西哥的森林砍伐",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/2026/11/tequilas-hangover-how-the-drinks-success-drove-deforestation-in-mexico/",
    "date": "2026-11-26",
    "publishedDate": "2026-11-26",
    "lengthCategory": "medium",
    "durationSec": 91,
    "script": "今天的大自然探索，带大家去看看地球生态圈里的一场奇妙变化。今天我们要深入聊聊来自Mongabay Wildlife的一篇特别报道：龙舌兰酒的宿醉：这种饮料的成功如何导致了墨西哥的森林砍伐。故事要从研究人员观察到的具体线索说起：几十年来，曼努埃尔·加西亚·卡斯特罗种植玉米、南瓜和豆类来养活家人和牲畜。2019年，他追随当地富裕农民的脚步，将自己位于墨西哥西部哈利斯科州高地的一部分土地用于种植蓝色龙舌兰，用于酿造龙舌兰酒。把这条线索放到整个大自然的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？大自然里的每一滴雨、每一只鸟、每一棵树都处在微妙的平衡之中。当我们学会像生态学家一样思考，就会更加懂得如何与自然温柔相处。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261126-5ee00321b7.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261126-5ee00321b7.mp3"
    }
  },
  {
    "id": "daily-20261126-f340aa54b5",
    "topic": "大自然",
    "title": "5G 干扰可能会改变影响较大的天气预报",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-11-5g-high-impact-weather.html",
    "date": "2026-11-26",
    "publishedDate": "2026-11-26",
    "lengthCategory": "short",
    "durationSec": 45,
    "script": "只要停下脚步仔细倾听和观察，森林、海洋和天空就会给你讲一段动人的自然故事。根据Phys.org Earth的最新分享，5G 干扰可能会改变影响较大的天气预报。未来 5G 网络的泄漏是否会干扰卫星气象测量并可能改变预测。这是来自美国新泽西州和马里兰州的一组研究人员的担忧，其中主要作者是来自新泽西州罗格斯大学的 Behzad Golparvar。为什么这件事值得我们留意呢？因为它展示了大自然领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261126-f340aa54b5.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261126-f340aa54b5.mp3"
    }
  },
  {
    "id": "daily-20261124-fa08ffb315",
    "topic": "大自然",
    "title": "Firefox 161 释出",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=85979",
    "date": "2026-11-24",
    "publishedDate": "2026-11-24",
    "lengthCategory": "medium",
    "durationSec": 77,
    "script": "只要停下脚步仔细倾听和观察，森林、海洋和天空就会给你讲一段动人的自然故事。根据Solidot 奇客科学的最新分享，Firefox 161 释出。Mozilla 释出了 Firefox 161。主要新特性包括：对常用功能如复制当前标签页网址等设置快捷键，方法是在地址栏输入 about:keyboard；主题区域新增经典主题，可选择早期版本的 Proton 主题或 Firefox OLED 主题；支持 JPEG XL 图像格式，允许下载前预览完整图像；Windows 版本支持播放 HDR 视频；内置 VPN 功能支持对特定网站设置开启或关闭，允许用户在全局启用 VPN 时将特定网站排除在外；开发者功能包括支持 random() CSS 函数，支持嵌套任意替换函数，支持 CSS Typed Object Model 等等。为什么这件事值得我们留意呢？因为它展示了大自然领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261124-fa08ffb315.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261124-fa08ffb315.mp3"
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
  },
  {
    "id": "daily-20261127-96c1b34048",
    "topic": "简单政治",
    "title": "文明的历史是小麦的历史",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86013",
    "date": "2026-11-27",
    "publishedDate": "2026-11-27",
    "lengthCategory": "medium",
    "durationSec": 77,
    "script": "几百万人住在一起的城市和地球村，怎样才能既公平又温暖地运转？这离不开公共规则的智慧。最近，Solidot 奇客科学报道了一条关于“文明的历史是小麦的历史”的新进展。具体是怎么回事呢？原来，根据苏美尔神话，世界之初即无耕种也无畜牧和纺织，原神们生活窘迫，为此他们创造了谷之女神 Ashnan 和羊之神 Lahar，将他们派去帮助人类。Ashnan 和 Lahar 合作为神祇们提供了面包、酒、奶和兽皮。但众神们又争执起了谁的贡献更大。智慧之神 Enki 裁定谷之女神 Ashnan 贡献更大，理由是无谷物就没有面包和酒。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？好的规则既有尺度又有温度，既讲公平又照顾弱者。从班级里的一次分工到城市里的一条坡道，每个人都能为更友善的世界出一份力。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261127-96c1b34048.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261127-96c1b34048.mp3"
    }
  },
  {
    "id": "daily-20261124-91521d5372",
    "topic": "简单政治",
    "title": "英伟达重新任命黄仁勋为 CEO",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=85969",
    "date": "2026-11-24",
    "publishedDate": "2026-11-24",
    "lengthCategory": "short",
    "durationSec": 50,
    "script": "今天我们来聊聊社区与公共生活里的一个好办法，看看大家是如何商量着把事情办好的。根据Solidot 奇客科学的最新分享，英伟达重新任命黄仁勋为 CEO。仅仅过了 10 天，英伟达宣布重新任命黄仁勋为总裁兼 CEO，重返董事会。董事会主席 Harvey C. Jones 在声明中称，董事会认为黄仁勋是领导英伟达的合适人选，他的复职符合股东、员工、合作伙伴和客户的最大利益。为什么这件事值得我们留意呢？因为它展示了简单政治领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261124-91521d5372.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261124-91521d5372.mp3"
    }
  },
  {
    "id": "daily-20261124-e75a87b1c5",
    "topic": "简单政治",
    "title": "GrapheneOS 指责 Google 恐吓其合作伙伴",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=85968",
    "date": "2026-11-24",
    "publishedDate": "2026-11-24",
    "lengthCategory": "long",
    "durationSec": 128,
    "script": "几百万人住在一起的城市和地球村，怎样才能既公平又温暖地运转？这离不开公共规则的智慧。今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：GrapheneOS 指责 Google 恐吓其合作伙伴。故事要从研究人员观察到的具体线索说起：Android 安全加固发行版项目 GrapheneOS 指责 Google 恐吓其合作伙伴。摩托罗拉最近与 GrapheneOS 合作推出了首款支持 GrapheneOS 的高端智能手机 Signature 27。GrapheneOS 通过其社交媒体账号指责 Google 向 Android 手机厂商施压，手机厂商因与其合作而受到质询，甚至还遭到了撤销 Google 应用授权的威胁。GrapheneOS 认为 Google 正针对其采取阻挠行动，且打压态势可能会进一步升级。GrapheneOS 认为，Google 的部分行为已触犯美国刑法，其违反反垄断的行为可能导致相关个人面临入狱。该项目希望与美国司法部进行沟通，指出此前针对 Google 的反垄断诉讼未触及该公司最严重的违规行为。把这条线索放到整个简单政治的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？公共生活不是只有大人才能关心的话题。学会倾听别人的需要、遵守共同的规则、用有条理的建议让学校和社区变得更好，就是最棒的公民素养。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261124-e75a87b1c5.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261124-e75a87b1c5.mp3"
    }
  },
  {
    "id": "daily-20261123-cfeb5a58b6",
    "topic": "简单政治",
    "title": "美国租赁美属萨摩亚海底采矿，拍卖被法院视为非法",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/2026/11/us-leases-american-samoan-seabed-for-mining-in-auction-deemed-illegal-by-court/",
    "date": "2026-11-23",
    "publishedDate": "2026-11-23",
    "lengthCategory": "short",
    "durationSec": 50,
    "script": "几百万人住在一起的城市和地球村，怎样才能既公平又温暖地运转？这离不开公共规则的智慧。根据Mongabay Wildlife的最新分享，美国租赁美属萨摩亚海底采矿，拍卖被法院视为非法。尽管公众反对，而且联邦法院裁定拍卖非法，美国政府还是拍卖了 1,270 万公顷（3,150 万英亩）的美属萨摩亚海底。此次拍卖标志着一个国家首次完成海底矿产租赁拍卖，授予勘探权。为什么这件事值得我们留意呢？因为它展示了简单政治领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261123-cfeb5a58b6.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261123-cfeb5a58b6.mp3"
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
