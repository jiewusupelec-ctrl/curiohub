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
    "id": "daily-20261207-f12529a918",
    "topic": "科学",
    "title": "LibreOffice 过去半年周平均下载量逾百万",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86100",
    "date": "2026-12-07",
    "publishedDate": "2026-12-07",
    "lengthCategory": "short",
    "durationSec": 66,
    "script": "如果把日常习以为常的现象放到放大镜下，你会发现一个好玩的科学问题。根据Solidot 奇客科学的最新分享，LibreOffice 过去半年周平均下载量逾百万。负责开源办公软件套件 LibreOffice 项目的基金会 The Document Foundation 披露，LibreOffice 26.8 发布之后下载量出现激增，周平均下载量逾百万，认为世界各国都认识到过于依赖少数几家美国公司所带来的问题，正通过拥抱开源软件、开放标准和数字主权去纠正以前犯下的错误。LibreOffice 在 7 月和 8 月月下载量接近 400 万次，9 月突破 450 万次，10 月和 11 月达到 550 万次，逼近 600 万次大关。为什么这件事值得我们留意呢？因为它展示了科学领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261207-f12529a918.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261207-f12529a918.mp3"
    }
  },
  {
    "id": "daily-20261207-ffa9cd9da3",
    "topic": "科学",
    "title": "腾讯用开放权重模型解决 65 道数学开放问题",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86095",
    "date": "2026-12-07",
    "publishedDate": "2026-12-07",
    "lengthCategory": "short",
    "durationSec": 43,
    "script": "如果把日常习以为常的现象放到放大镜下，你会发现一个好玩的科学问题。根据Solidot 奇客科学的最新分享，腾讯用开放权重模型解决 65 道数学开放问题。腾讯使用其开放权重模型混元 Hy4 解决了 65 道数学开放问题，并公布了相关原始思维链轨迹。腾讯称：“大模型已经开始给出颠覆性的数学成果。为什么这件事值得我们留意呢？因为它展示了科学领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261207-ffa9cd9da3.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261207-ffa9cd9da3.mp3"
    }
  },
  {
    "id": "daily-20261206-f73a0c4dca",
    "topic": "科学",
    "title": "光揭示了下一代半导体中看不见的缺陷",
    "source": "ScienceDaily AI & Math",
    "url": "https://www.sciencedaily.com/releases/2026/12/261201010141.htm",
    "date": "2026-12-06",
    "publishedDate": "2026-12-06",
    "lengthCategory": "short",
    "durationSec": 63,
    "script": "今天我们来聊一个既有趣又可以跟家人一起讨论的科学新发现。最近，ScienceDaily AI & Math报道了一条关于“光揭示了下一代半导体中看不见的缺陷”的新进展。具体是怎么回事呢？原来，一种新的分析技术通过解码超薄半导体发出的光的微妙模式来揭示超薄半导体中隐藏的缺陷。这一发现可以帮助科学家为先进电子、光学设备和量子技术设计更可靠的材料。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？科学最迷人的地方，就是不把任何现象当成理所当然。下次在厨房、操场或雨后的路边看到奇怪的现象，不妨先提出一个猜想，再像科学家一样找证据验证它。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261206-f73a0c4dca.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261206-f73a0c4dca.mp3"
    }
  },
  {
    "id": "daily-20261206-634bd12363",
    "topic": "科学",
    "title": "蝎子毛启发了一种检测呼吸问题的设备",
    "source": "Science News Explores",
    "url": "https://www.snexplores.org/article/scorpion-hair-detect-breathing-problems",
    "date": "2026-12-06",
    "publishedDate": "2026-12-06",
    "lengthCategory": "short",
    "durationSec": 36,
    "script": "今天我们来聊一个既有趣又可以跟家人一起讨论的科学新发现。根据Science News Explores的最新分享，蝎子毛启发了一种检测呼吸问题的设备。通过复制帮助蝎子在黑暗中捕猎的超灵敏毛发，这种传感器可以从一次呼吸中发现肺部疾病的迹象。为什么这件事值得我们留意呢？因为它展示了科学领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261206-634bd12363.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261206-634bd12363.mp3"
    }
  },
  {
    "id": "daily-20261205-68157c2a53",
    "topic": "科学",
    "title": "加州居民有权要求与大公司的真人客服对话",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86086",
    "date": "2026-12-05",
    "publishedDate": "2026-12-05",
    "lengthCategory": "medium",
    "durationSec": 89,
    "script": "今天我们来聊一个既有趣又可以跟家人一起讨论的科学新发现。最近，Solidot 奇客科学报道了一条关于“加州居民有权要求与大公司的真人客服对话”的新进展。具体是怎么回事呢？原来，根据名为《The Right to Human Customer Service Act》的法律，从 2027 年 1 月 1 日起，加州居民将有权要求与真人客服进行通话。企业必须在用户提出与人工客服对话请求后的 15 分钟内给予响应，或者在随后的一个工作日内安排通话。这项新法律仅适用于年营收至少 5 亿美元的大型公司，它使加州居民能绕过纯 AI 聊天机器人。法律还规定，在加州运营的企业不得将客服聊天机器人伪装成真人；而聊天机器人必须清晰且显著告知用户，该客服系统是由 AI 生成的。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？你看，无论是大实验还是小观察，只要多问一句“为什么会这样”，平平无奇的生活角落也会变成你的科学实验室。今天听到的小原理，晚上吃饭时可以考考爸爸妈妈哦！",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261205-68157c2a53.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261205-68157c2a53.mp3"
    }
  },
  {
    "id": "daily-20261204-5eb5fa27a8",
    "topic": "科学",
    "title": "耶鲁大学科学家开发脑机接口，让你用意念玩视频游戏",
    "source": "ScienceDaily AI & Math",
    "url": "https://www.sciencedaily.com/releases/2026/11/261128193140.htm",
    "date": "2026-12-04",
    "publishedDate": "2026-12-04",
    "lengthCategory": "medium",
    "durationSec": 72,
    "script": "今天我们来聊一个既有趣又可以跟家人一起讨论的科学新发现。最近，ScienceDaily AI & Math报道了一条关于“耶鲁大学科学家开发脑机接口，让你用意念玩视频游戏”的新进展。具体是怎么回事呢？原来，耶鲁大学的研究人员开发了一种技术，可以让人们在不到一个小时的训练中用意念控制视频游戏。这一突破性的成果是利用了大脑的自然活动模式，与那些不利于大脑自然活动的方法相比，它大大加快了学习速度。科学家还发现，当用户掌握技术时，大脑会自我重组。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？科学最迷人的地方，就是不把任何现象当成理所当然。下次在厨房、操场或雨后的路边看到奇怪的现象，不妨先提出一个猜想，再像科学家一样找证据验证它。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261204-5eb5fa27a8.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261204-5eb5fa27a8.mp3"
    }
  },
  {
    "id": "daily-20261204-0db703b010",
    "topic": "科学",
    "title": "科学家在模拟月球土壤中种植土豆，效果显着",
    "source": "ScienceDaily Plants & Animals",
    "url": "https://www.sciencedaily.com/releases/2026/12/261201005903.htm",
    "date": "2026-12-04",
    "publishedDate": "2026-12-04",
    "lengthCategory": "medium",
    "durationSec": 98,
    "script": "在奇妙的科学世界里，往往藏着让人意想不到的真相。今天我们要深入聊聊来自ScienceDaily Plants & Animals的一篇特别报道：科学家在模拟月球土壤中种植土豆，效果显着。故事要从研究人员观察到的具体线索说起：未来的宇航员可以在月球上种植自己的土豆，只需要使用月球土壤和回收的有机废物即可。美国宇航局资助的研究人员发现，在模拟月球土壤中添加 30% 的蚯蚓堆肥，可以使土豆与在地球土壤中种植的土豆一样成功生长。马铃薯保持了其营养品质，并且自然产生的毒素没有显着增加。把这条线索放到整个科学的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？科学最迷人的地方，就是不把任何现象当成理所当然。下次在厨房、操场或雨后的路边看到奇怪的现象，不妨先提出一个猜想，再像科学家一样找证据验证它。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261204-0db703b010.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261204-0db703b010.mp3"
    }
  },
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
    "id": "daily-20261207-de2ce18180",
    "topic": "AI",
    "title": "Linux 5.x 系列内核终止支持",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86089",
    "date": "2026-12-07",
    "publishedDate": "2026-12-07",
    "lengthCategory": "long",
    "durationSec": 155,
    "script": "当计算机拥有了向海量数据学习的本领，它会怎样帮人类观察世界呢？今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：Linux 5.x 系列内核终止支持。故事要从研究人员观察到的具体线索说起：稳定版内核维护者 Greg Kroah-Hartman 宣布释出了 Linux 5.x 系列长期支持内核的最后两个版本 5.15.227 和 5.10.276。Linux 5.x 系列于 2019 年 3 月释出，该系列的最后两个长期支持版本 Linux 5.10 LTS 于 2020 年 12 月释出，引入了 ARMv8.5 内存标记扩展、SM2 数字签名算法、ISO 15765-2:2016 CAN 传输协议、IGMPv3/MLDv2 等的支持；Linux 5.15 LTS 于 2021 年 10 月释出，引入了新的 NTFS 文件系统实现、内核 SMB3 服务器 ksmbd，修正 XFS 文件系统的 2038 年问题，支持将内存页迁移至持久内存，等等。两个 LTS 版本都于 2026 年 12 月 1 日释出最后一个版本，之后停止更新。剩下的四个仍然维护的 LTS 版本都属于 Linux 6.x 系列：Linux 6.1 LTS、Linux 6.6 LTS、Linux 6.12 LTS 和 Linux 6.18 LTS。Linux 7.x 系列即将迎来第一个 LTS 版本。把这条线索放到整个AI的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261207-de2ce18180.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261207-de2ce18180.mp3"
    }
  },
  {
    "id": "daily-20261207-7cf9543cb4",
    "topic": "AI",
    "title": "椭圆曲线加密标准 ECC P-256 确认存在弱点",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86085",
    "date": "2026-12-07",
    "publishedDate": "2026-12-07",
    "lengthCategory": "medium",
    "durationSec": 76,
    "script": "人工智能不仅能聊天和画画，科学家正教它学习解决真正的科学难题。最近，Solidot 奇客科学报道了一条关于“椭圆曲线加密标准 ECC P-256 确认存在弱点”的新进展。具体是怎么回事呢？原来，知名加密技术和隐私专家 Bruce Schneier 称他从可靠来源确认，椭圆曲线加密标准 ECC P-256 存在弱点。所谓存在弱点即其安全性低于预期，比预计的更容易破解。Google Chrome 已经宣布从 2027 年 3 月 15 日起不再信任使用 ECC P-256 签名的证书。它已经通知了使用 ECC P-256 算法的 CA 机构。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？当AI帮科学家处理海量数据时，人类就能腾出更多精力去思考更有创造力的问题。善用工具、独立思考，你也能和AI一起探索未知世界。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261207-7cf9543cb4.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261207-7cf9543cb4.mp3"
    }
  },
  {
    "id": "daily-20261206-eef5851f4e",
    "topic": "AI",
    "title": "亚马逊押注于信任，让企业使用人工智能代理",
    "source": "TechXplore AI",
    "url": "https://techxplore.com/news/2026-12-amazon-businesses-ai-agents.html",
    "date": "2026-12-06",
    "publishedDate": "2026-12-06",
    "lengthCategory": "medium",
    "durationSec": 81,
    "script": "人工智能不仅能聊天和画画，科学家正教它学习解决真正的科学难题。今天我们要深入聊聊来自TechXplore AI的一篇特别报道：亚马逊押注于信任，让企业使用人工智能代理。故事要从研究人员观察到的具体线索说起：科技公司承诺人工智能代理现在几乎可以处理任何任务，但安全担忧使许多企业不再信任他们承担真正的责任。把这条线索放到整个AI的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261206-eef5851f4e.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261206-eef5851f4e.mp3"
    }
  },
  {
    "id": "daily-20261206-f175788b5f",
    "topic": "AI",
    "title": "研究人员如何使自动驾驶车辆在恶劣天气下更安全",
    "source": "TechXplore AI",
    "url": "https://techxplore.com/news/2026-12-vehicles-safer-severe-weather.html",
    "date": "2026-12-06",
    "publishedDate": "2026-12-06",
    "lengthCategory": "short",
    "durationSec": 69,
    "script": "当计算机拥有了向海量数据学习的本领，它会怎样帮人类观察世界呢？最近，TechXplore AI报道了一条关于“研究人员如何使自动驾驶车辆在恶劣天气下更安全”的新进展。具体是怎么回事呢？原来，乘坐没有司机的车辆曾经仅限于科幻小说。现在，随着自动驾驶汽车开始与人类驾驶员共享佛罗里达州的道路，南佛罗里达大学的弹性、自主、网络控制系统 (RANCS) 实验室正在使用虚拟模拟来帮助该技术应对其最大的挑战之一：恶劣的天气。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？当AI帮科学家处理海量数据时，人类就能腾出更多精力去思考更有创造力的问题。善用工具、独立思考，你也能和AI一起探索未知世界。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261206-f175788b5f.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261206-f175788b5f.mp3"
    }
  },
  {
    "id": "daily-20261205-0bbb1162fb",
    "topic": "AI",
    "title": "全球暖化增加闪电的频率",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86081",
    "date": "2026-12-05",
    "publishedDate": "2026-12-05",
    "lengthCategory": "long",
    "durationSec": 124,
    "script": "当计算机拥有了向海量数据学习的本领，它会怎样帮人类观察世界呢？今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：全球暖化增加闪电的频率。故事要从研究人员观察到的具体线索说起：根据发表在《Earth’s Future》期刊上的一项研究，随着全球暖化闪电的频率可能会增至原来的两倍以上。而闪电会增加火灾、基础设施受损以及人被雷击的风险。研究人员借助机器学习技术，利用历史天气数据，预测了随着气候变暖，落地闪电的频率将会如何变化。数据显示，20 世纪落地闪电的发生频率增加了 11%；到本世纪末，这一增幅最高达到 140%，即全球每升温 1 摄氏度，闪电频率增加 30%。热带地区预计将会出现总量上的最大增幅；而高纬度地区——目前闪电较为罕见——则会出现比例上最大的增幅，其中阿拉斯加地区的闪电频率预计会增加 500%。把这条线索放到整个AI的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261205-0bbb1162fb.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261205-0bbb1162fb.mp3"
    }
  },
  {
    "id": "daily-20261205-03c0210af6",
    "topic": "AI",
    "title": "英国 AI 大臣建议英国人开设两个银行账号",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86080",
    "date": "2026-12-05",
    "publishedDate": "2026-12-05",
    "lengthCategory": "medium",
    "durationSec": 84,
    "script": "人工智能不仅能聊天和画画，科学家正教它学习解决真正的科学难题。最近，Solidot 奇客科学报道了一条关于“英国 AI 大臣建议英国人开设两个银行账号”的新进展。具体是怎么回事呢？原来，英国 AI 大臣 Kanishka Narayan 建议英国民众开设第二个银行账号以应对 AI 辅助的网络攻击或由此导致的 IT 故障，避免出问题后无法取款。Narayan 称他自己就有两个银行账号去增强应对风险的能力，建议其他人也这么做。问题是如果两个银行使用相同的 IT 系统，那么一家银行发生问题，显然另一家银行也会出现相同问题。如果一个人持有的两个账号所属银行有关联关系，他们应对风险的能力并未因此增强。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？当AI帮科学家处理海量数据时，人类就能腾出更多精力去思考更有创造力的问题。善用工具、独立思考，你也能和AI一起探索未知世界。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261205-03c0210af6.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261205-03c0210af6.mp3"
    }
  },
  {
    "id": "daily-20261204-c5b7ab478f",
    "topic": "AI",
    "title": "从单口喜剧到虚拟歌手，人工智能正在重塑中国的娱乐业",
    "source": "TechXplore AI",
    "url": "https://techxplore.com/news/2026-12-virtual-singers-ai-reshaping-china.html",
    "date": "2026-12-04",
    "publishedDate": "2026-12-04",
    "lengthCategory": "medium",
    "durationSec": 85,
    "script": "人工智能不仅能聊天和画画，科学家正教它学习解决真正的科学难题。今天我们要深入聊聊来自TechXplore AI的一篇特别报道：从单口喜剧到虚拟歌手，人工智能正在重塑中国的娱乐业。故事要从研究人员观察到的具体线索说起：在抖音（中国版 TikTok）上发布的一段视频中，一位年轻女子在聚光灯下拿着麦克风，讲述了她母亲在得知她辞去工作去做单口喜剧后的反应。把这条线索放到整个AI的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261204-c5b7ab478f.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261204-c5b7ab478f.mp3"
    }
  },
  {
    "id": "daily-20261204-b8979c5ae2",
    "topic": "AI",
    "title": "人工智能的短期帮助可能会带来长期成本",
    "source": "Science News Explores",
    "url": "https://www.snexplores.org/article/ai-help-long-term-costs",
    "date": "2026-12-04",
    "publishedDate": "2026-12-04",
    "lengthCategory": "short",
    "durationSec": 55,
    "script": "当计算机拥有了向海量数据学习的本领，它会怎样帮人类观察世界呢？最近，Science News Explores报道了一条关于“人工智能的短期帮助可能会带来长期成本”的新进展。具体是怎么回事呢？原来，使用人工智能作为简单的捷径会让以后在没有帮助的情况下完成任务变得更加困难——而且更有可能我们会放弃。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？当AI帮科学家处理海量数据时，人类就能腾出更多精力去思考更有创造力的问题。善用工具、独立思考，你也能和AI一起探索未知世界。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261204-b8979c5ae2.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261204-b8979c5ae2.mp3"
    }
  },
  {
    "id": "daily-20261207-4313e3354e",
    "topic": "科技",
    "title": "LG 新能源因勒索软件攻击停产",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86098",
    "date": "2026-12-07",
    "publishedDate": "2026-12-07",
    "lengthCategory": "short",
    "durationSec": 43,
    "script": "在我们的城市、海洋与天空背后，许多看不见的硬核科技正在安静运转。根据Solidot 奇客科学的最新分享，LG 新能源因勒索软件攻击停产。韩国电池制造商 LG 新能源遭到网络攻击后，于 12 月 6 日起暂停分布于全球各地的生产设施。韩企因网络攻击而在全球范围内全面暂停生产活动，实属罕见。为什么这件事值得我们留意呢？因为它展示了科技领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261207-4313e3354e.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261207-4313e3354e.mp3"
    }
  },
  {
    "id": "daily-20261206-f5bc81d090",
    "topic": "科技",
    "title": "两条量子线索有望破解高温超导之谜",
    "source": "ScienceDaily Matter & Energy",
    "url": "https://www.sciencedaily.com/releases/2026/11/261130075038.htm",
    "date": "2026-12-06",
    "publishedDate": "2026-12-06",
    "lengthCategory": "short",
    "durationSec": 61,
    "script": "今天的科技故事，带大家拆开现代工程里的一个巧妙设计。最近，ScienceDaily Matter & Energy报道了一条关于“两条量子线索有望破解高温超导之谜”的新进展。具体是怎么回事呢？原来，中国科学家发现了两条关键线索，有助于解开数十年来的高温超导之谜。在研究镍基材料时，研究人员发现了独特的超导能隙和相互作用的证据，可以解释电子如何配对在一起。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一项大国工程和日常科技背后，都凝结着物理、材料和数学的智慧。留心观察身边的桥梁、列车和屏幕，你会发现科学就在脚下。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261206-f5bc81d090.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261206-f5bc81d090.mp3"
    }
  },
  {
    "id": "daily-20261204-ca94874816",
    "topic": "科技",
    "title": "牛津大学科学家发现了一种打破太阳能基本规则的材料",
    "source": "ScienceDaily Matter & Energy",
    "url": "https://www.sciencedaily.com/releases/2026/12/261202080901.htm",
    "date": "2026-12-04",
    "publishedDate": "2026-12-04",
    "lengthCategory": "short",
    "durationSec": 49,
    "script": "一项好的工程与科技，能把实验室里的物理原理变成守护生活的超级工具。根据ScienceDaily Matter & Energy的最新分享，牛津大学科学家发现了一种打破太阳能基本规则的材料。科学家们发现了一种不寻常的半导体，它能强烈吸收阳光，同时与具有类似光吸收能力的传统材料相比，电荷损失率降低约 75%。这一突破挑战了太阳能的根本限制，并可能解锁新一代更高效的太阳能电池板。为什么这件事值得我们留意呢？因为它展示了科技领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261204-ca94874816.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261204-ca94874816.mp3"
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
    "id": "daily-20261206-22aaa7385d",
    "topic": "地理",
    "title": "中国西南地区“失踪千年”可能是因为缺乏证据，而不是证据不存在",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-southwest-china-millennia-due-absence.html",
    "date": "2026-12-06",
    "publishedDate": "2026-12-06",
    "lengthCategory": "short",
    "durationSec": 65,
    "script": "旋转地球仪，高山、深海、沙漠和季风正在地球表面上演跨越千里的联动。最近，Phys.org Earth报道了一条关于“中国西南地区“失踪千年”可能是因为缺乏证据，而不是证据不存在”的新进展。具体是怎么回事呢？原来，虽然黄河和长江沿岸的文明在全新世中期蓬勃发展，但中国西南部地区似乎几乎被遗弃。没有人十分确定为什么中国西南部这一时期（被称为“失踪的千年”）的考古证据如此之少。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？地球不是一块块孤立拼图的堆砌，沙漠的风、大洋的流、高山的雪都在互相影响。读懂了地理，你手里的地图就会变成一部立体的地球百科全书。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261206-22aaa7385d.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261206-22aaa7385d.mp3"
    }
  },
  {
    "id": "daily-20261206-5f5d791399",
    "topic": "地理",
    "title": "美国国家航空航天局 (NASA) 捕捉到一座在云海上方升起的躁动的俄罗斯火山",
    "source": "ScienceDaily Earth & Climate",
    "url": "https://www.sciencedaily.com/releases/2026/11/261129061042.htm",
    "date": "2026-12-06",
    "publishedDate": "2026-12-06",
    "lengthCategory": "short",
    "durationSec": 51,
    "script": "今天我们跟着地理学家的脚步，去探索地球上一个奇特的角落。根据ScienceDaily Earth & Climate的最新分享，美国国家航空航天局 (NASA) 捕捉到一座在云海上方升起的躁动的俄罗斯火山。NASA 的 Landsat 9 卫星透过云层，看到了俄罗斯高度活跃的什维尤奇火山及其巨大的山顶火山口的壮丽景色。火山不稳定的熔岩穹顶可能会释放出灼热的火山灰和岩石雪崩，而强大的喷发可能会扰乱数千英里外的航空旅行。为什么这件事值得我们留意呢？因为它展示了地理领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261206-5f5d791399.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261206-5f5d791399.mp3"
    }
  },
  {
    "id": "daily-20261204-9917929c8f",
    "topic": "地理",
    "title": "北极藻类可能依靠海冰释放的食物度过极夜",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-arctic-algae-polar-night-food.html",
    "date": "2026-12-04",
    "publishedDate": "2026-12-04",
    "lengthCategory": "medium",
    "durationSec": 92,
    "script": "地图上的每一条海岸线、每一座雪山，都有一段跨越百万年的地理传奇。今天我们要深入聊聊来自Phys.org Biology的一篇特别报道：北极藻类可能依靠海冰释放的食物度过极夜。故事要从研究人员观察到的具体线索说起：MOSAiC探险队将Polarstern研究破冰船带到了北冰洋，从2019年秋天到2020年秋天，它在那里一直冻结成浮冰，并随着海冰漂流。国际研究团队以前所未有的时空分辨率研究了大气、海洋、海冰、生物地球化学过程和生态。把这条线索放到整个地理的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？地球不是一块块孤立拼图的堆砌，沙漠的风、大洋的流、高山的雪都在互相影响。读懂了地理，你手里的地图就会变成一部立体的地球百科全书。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261204-9917929c8f.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261204-9917929c8f.mp3"
    }
  },
  {
    "id": "daily-20261204-71f02bfc36",
    "topic": "地理",
    "title": "随着全球气温上升，创纪录的厄尔尼诺现象加剧了极端现象",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-el-nio-fuels-extremes-global.html",
    "date": "2026-12-04",
    "publishedDate": "2026-12-04",
    "lengthCategory": "short",
    "durationSec": 59,
    "script": "旋转地球仪，高山、深海、沙漠和季风正在地球表面上演跨越千里的联动。最近，Phys.org Earth报道了一条关于“随着全球气温上升，创纪录的厄尔尼诺现象加剧了极端现象”的新进展。具体是怎么回事呢？原来，牲畜在尘土中死去。在全球范围内，前所未有的厄尔尼诺事件正在重塑天气模式，而且其高峰期尚未到来。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？地球不是一块块孤立拼图的堆砌，沙漠的风、大洋的流、高山的雪都在互相影响。读懂了地理，你手里的地图就会变成一部立体的地球百科全书。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261204-71f02bfc36.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261204-71f02bfc36.mp3"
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
    "id": "daily-20261207-e3da4d6754",
    "topic": "生物",
    "title": "巨细胞病毒感染后会终生留在大脑",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86104",
    "date": "2026-12-07",
    "publishedDate": "2026-12-07",
    "lengthCategory": "long",
    "durationSec": 122,
    "script": "生命世界远比我们想象的更聪明，每一种生物身体里都藏着精妙的科学密码。今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：巨细胞病毒感染后会终生留在大脑。故事要从研究人员观察到的具体线索说起：一旦感染巨细胞病毒，它会终生留在大脑且产生影响。根据发表在《Nature Neuroscience》期刊上的一项针对小鼠的研究，即使巨细胞病毒处于休眠状态且未表现出任何外在症状，其存在也可能导致神经损伤。在美国， 50%-80% 的成年人都携带该病毒。在新生儿和弱免疫系统人群中，巨细胞病毒可能引发危险炎症。在最新针对的小鼠的研究中，研究人员发现，即使巨细胞病毒在大脑中处于休眠状态，它也可能持续激活大脑免疫细胞，导致海马体中的神经连接丧失。研究显示，大脑免疫细胞在抑制病毒过程中可能会付出某种代价。把这条线索放到整个生物的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？每一种生物都是历经千万年自然选择留下的生命奇迹。尊重生命、保护生物多样性，不仅是在保护动物和植物，也是在留住大自然最宝贵的智慧库。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261207-e3da4d6754.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261207-e3da4d6754.mp3"
    }
  },
  {
    "id": "daily-20261206-4a6104f027",
    "topic": "生物",
    "title": "古代大脑区域揭示了多种神经干细胞的进化家园",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-ancient-brain-region-reveals-evolutionary.html",
    "date": "2026-12-06",
    "publishedDate": "2026-12-06",
    "lengthCategory": "short",
    "durationSec": 40,
    "script": "生命世界远比我们想象的更聪明，每一种生物身体里都藏着精妙的科学密码。根据Phys.org Biology的最新分享，古代大脑区域揭示了多种神经干细胞的进化家园。哺乳动物大脑的进化并不统一。虽然新皮质在某些谱系中有所扩展，但较旧的区域（例如海马结构）仍然相对保守。为什么这件事值得我们留意呢？因为它展示了生物领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261206-4a6104f027.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261206-4a6104f027.mp3"
    }
  },
  {
    "id": "daily-20261206-fd07df3c77",
    "topic": "生物",
    "title": "一个灭绝的人类物种在科学家认为不可能的地方幸存下来",
    "source": "ScienceDaily Plants & Animals",
    "url": "https://www.sciencedaily.com/releases/2026/12/261201200721.htm",
    "date": "2026-12-06",
    "publishedDate": "2026-12-06",
    "lengthCategory": "short",
    "durationSec": 70,
    "script": "在地球数十亿年的生命演化中，动物、植物和微生物练就了令人惊叹的生存绝活。最近，ScienceDaily Plants & Animals报道了一条关于“一个灭绝的人类物种在科学家认为不可能的地方幸存下来”的新进展。具体是怎么回事呢？原来，古代牙齿化石表明，直立人数十万年前就在茂密的热带雨林中生存，这挑战了长期以来关于早期人类进化的假设。这一发现表明，我们已灭绝的近亲具有非常强的适应性、高度流动性，并且在中国南方的生存时间比之前认为的要长得多。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一种生物都是历经千万年自然选择留下的生命奇迹。尊重生命、保护生物多样性，不仅是在保护动物和植物，也是在留住大自然最宝贵的智慧库。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261206-fd07df3c77.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261206-fd07df3c77.mp3"
    }
  },
  {
    "id": "daily-20261204-a01a7d57ea",
    "topic": "生物",
    "title": "世界最大野生动物通道在加州启用",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86078",
    "date": "2026-12-04",
    "publishedDate": "2026-12-04",
    "lengthCategory": "short",
    "durationSec": 47,
    "script": "生命世界远比我们想象的更聪明，每一种生物身体里都藏着精妙的科学密码。根据Solidot 奇客科学的最新分享，世界最大野生动物通道在加州启用。世界最大的野生动物通道周三在加州 Agoura 山启用。该通道为动物提供了一条跨越了 101 公路（U.S. Highway 101）的安全通道，101 公路日均车流量约 30 万辆，经常发生与野生动物相关的车祸。为什么这件事值得我们留意呢？因为它展示了生物领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261204-a01a7d57ea.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261204-a01a7d57ea.mp3"
    }
  },
  {
    "id": "daily-20261204-1f66128491",
    "topic": "生物",
    "title": "人工智能向研究人员指出博物馆冷冻蝙蝠中的新型冠状病毒",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-ai-coronaviruses-museum-frozen.html",
    "date": "2026-12-04",
    "publishedDate": "2026-12-04",
    "lengthCategory": "short",
    "durationSec": 45,
    "script": "在地球数十亿年的生命演化中，动物、植物和微生物练就了令人惊叹的生存绝活。根据Phys.org Biology的最新分享，人工智能向研究人员指出博物馆冷冻蝙蝠中的新型冠状病毒。剑桥大学领导的一项研究在从安哥拉和刚果民主共和国采集的蝙蝠标本中发现了 16 种冠状病毒变种。此前并不知道其中几种蝙蝠携带冠状病毒。为什么这件事值得我们留意呢？因为它展示了生物领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261204-1f66128491.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261204-1f66128491.mp3"
    }
  },
  {
    "id": "daily-20261203-a28dba38df",
    "topic": "生物",
    "title": "水熊虫如何在无水条件下存活 30 年",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86071",
    "date": "2026-12-03",
    "publishedDate": "2026-12-03",
    "lengthCategory": "medium",
    "durationSec": 120,
    "script": "今天我们走进奇妙的生物圈，去认识一位身怀绝技的生命朋友。今天我们要深入聊聊来自Solidot 奇客科学的一篇特别报道：水熊虫如何在无水条件下存活 30 年。故事要从研究人员观察到的具体线索说起：微生物水熊虫以在极端环境下生存的能力著称，它是已知唯一一种能在太空真空环境生存下来的动物。在缺水或极端温度下，水熊虫能进入被称为 tun 的状态——这是一种假死状态，新陈代谢停滞。在这种状态下，水熊虫能没有水生存数十年。为了解其生存策略，研究人员细致观察了水熊虫负责储存能量、运输养分的储存细胞，分析了细胞的蛋白质组。他们发现，无论细胞处于干燥还是复水状态，其蛋白质水平相近，说明细胞对极端干燥的耐受并不依赖于降解和更换蛋白质。无论含水量如何，储存细胞的膜以及参与水反应的酶均保持一致。把这条线索放到整个生物的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？从深海到森林，生命总能找到令人惊叹的出路。去公园或郊外时，带着安静和礼貌去观察小生物，你会发现一个热闹非凡的微观世界。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261203-a28dba38df.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261203-a28dba38df.mp3"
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
    "id": "daily-20261206-f6b1f242b5",
    "topic": "大自然",
    "title": "迷失：摄入塑料的海鸟雏鸟不太可能返回栖息地繁殖",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/2026/12/lost-seabird-chicks-that-ingest-plastic-less-likely-to-return-to-colony-to-breed/",
    "date": "2026-12-06",
    "publishedDate": "2026-12-06",
    "lengthCategory": "medium",
    "durationSec": 93,
    "script": "今天的大自然探索，带大家去看看地球生态圈里的一场奇妙变化。今天我们要深入聊聊来自Mongabay Wildlife的一篇特别报道：迷失：摄入塑料的海鸟雏鸟不太可能返回栖息地繁殖。故事要从研究人员观察到的具体线索说起：澳大利亚——大约 44,000 只紫貂海鸥在澳大利亚塔斯曼海的豪勋爵岛上繁殖，这是一个受保护的白沙热带天堂。雌性在岛上榕树和肯蒂亚棕榈林的地下洞穴中产下一枚卵。三个月来，父母双方都在地下喂养雏鸟，吐出觅食过程中收集到的食物。把这条线索放到整个大自然的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？大自然里的每一滴雨、每一只鸟、每一棵树都处在微妙的平衡之中。当我们学会像生态学家一样思考，就会更加懂得如何与自然温柔相处。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261206-f6b1f242b5.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261206-f6b1f242b5.mp3"
    }
  },
  {
    "id": "daily-20261206-371f4e5d9b",
    "topic": "大自然",
    "title": "如何拯救刚果盆地的热带森林免遭亚马逊野火的命运",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-congo-basin-tropical-forests-wildfire.html",
    "date": "2026-12-06",
    "publishedDate": "2026-12-06",
    "lengthCategory": "medium",
    "durationSec": 84,
    "script": "大自然是最神奇的设计师，风、雨、雷电和万物生灵每时每刻都在默契配合。今天我们要深入聊聊来自Phys.org Biology的一篇特别报道：如何拯救刚果盆地的热带森林免遭亚马逊野火的命运。故事要从研究人员观察到的具体线索说起：当你在喀麦隆雅温得走下飞机的那一刻，你就会闻到烟味。这里几乎所有事情都用火，从城市里做饭和焚烧垃圾，到旱季结束时清理村庄的农田。把这条线索放到整个大自然的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？不用等到去遥远的保护区，窗外的云朵、雨后的泥土和迁徙的候鸟，每天都在上演大自然的纪录片，等着细心的你去发现。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261206-371f4e5d9b.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261206-371f4e5d9b.mp3"
    }
  },
  {
    "id": "daily-20261204-a4da298818",
    "topic": "大自然",
    "title": "气候可以改变植物性状和生长季节时间之间的联系",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-climate-flip-link-traits-season.html",
    "date": "2026-12-04",
    "publishedDate": "2026-12-04",
    "lengthCategory": "medium",
    "durationSec": 80,
    "script": "今天的大自然探索，带大家去看看地球生态圈里的一场奇妙变化。今天我们要深入聊聊来自Phys.org Biology的一篇特别报道：气候可以改变植物性状和生长季节时间之间的联系。故事要从研究人员观察到的具体线索说起：植物物候学是指生物事件重复发生的时间以及它们如何受到季节和环境条件（特别是温度、降水和日光）的影响。把这条线索放到整个大自然的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？大自然里的每一滴雨、每一只鸟、每一棵树都处在微妙的平衡之中。当我们学会像生态学家一样思考，就会更加懂得如何与自然温柔相处。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261204-a4da298818.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261204-a4da298818.mp3"
    }
  },
  {
    "id": "daily-20261204-b6b7a4fce9",
    "topic": "大自然",
    "title": "2026 年如何成为有记录以来最异常的天气年份之一",
    "source": "BBC Science & Environment",
    "url": "https://www.bbc.co.uk/weather/articles/ck4gn6504462o?at_medium=RSS&at_campaign=rss",
    "date": "2026-12-04",
    "publishedDate": "2026-12-04",
    "lengthCategory": "short",
    "durationSec": 60,
    "script": "大自然是最神奇的设计师，风、雨、雷电和万物生灵每时每刻都在默契配合。最近，BBC Science & Environment报道了一条关于“2026 年如何成为有记录以来最异常的天气年份之一”的新进展。具体是怎么回事呢？原来，正如西蒙·金 (Simon King) 所解释的那样，从严重的风暴、干旱、野火到极端的夏季热浪，2026 年出现了一些异常的天气状况。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？大自然里的每一滴雨、每一只鸟、每一棵树都处在微妙的平衡之中。当我们学会像生态学家一样思考，就会更加懂得如何与自然温柔相处。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261204-b6b7a4fce9.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261204-b6b7a4fce9.mp3"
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
