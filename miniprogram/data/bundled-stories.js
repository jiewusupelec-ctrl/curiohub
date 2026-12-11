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
    "id": "daily-20261210-a3b9376472",
    "topic": "科学",
    "title": "上海公司称其超导托卡马克装置等离子体稳态运行三小时",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86130",
    "date": "2026-12-10",
    "publishedDate": "2026-12-10",
    "lengthCategory": "short",
    "durationSec": 58,
    "script": "在奇妙的科学世界里，往往藏着让人意想不到的真相。根据Solidot 奇客科学的最新分享，上海公司称其超导托卡马克装置等离子体稳态运行三小时。总部位于上海的能量奇点发表新闻稿称，“全球首台全高温超导托卡马克洪荒70取得重大实验进展，成功实现 1000 万度、11339 秒稳态长脉冲等离子体运行。该结果在洪荒70第 10534 次实验中取得：等离子体连续运行约 3 小时 9 分钟，等离子体电子温度约 0.9keV，相当于 1000 万摄氏度。为什么这件事值得我们留意呢？因为它展示了科学领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261210-a3b9376472.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261210-a3b9376472.mp3"
    }
  },
  {
    "id": "daily-20261209-324814bada",
    "topic": "科学",
    "title": "科学家发现一种隐藏生物钟与月球相关",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86116",
    "date": "2026-12-09",
    "publishedDate": "2026-12-09",
    "lengthCategory": "short",
    "durationSec": 38,
    "script": "在奇妙的科学世界里，往往藏着让人意想不到的真相。根据Solidot 奇客科学的最新分享，科学家发现一种隐藏生物钟与月球相关。人体生物钟被普遍认为是在演化压力下形成的。根据发表在 PNAS 期刊上的一项研究，一个隐藏生物钟与月球相关。为什么这件事值得我们留意呢？因为它展示了科学领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261209-324814bada.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261209-324814bada.mp3"
    }
  },
  {
    "id": "daily-20261208-358d487e18",
    "topic": "科学",
    "title": "AI 平台填充缺失切片并锐化 3D 电子显微镜图像",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-ai-platform-slices-sharpens-3d.html",
    "date": "2026-12-08",
    "publishedDate": "2026-12-08",
    "lengthCategory": "short",
    "durationSec": 43,
    "script": "今天我们来聊一个既有趣又可以跟家人一起讨论的科学新发现。根据Phys.org Biology的最新分享，AI 平台填充缺失切片并锐化 3D 电子显微镜图像。根据 11 月 25 日发表在《Structure》杂志上的一项新研究，名为 IsoVEM 的深度学习平台可提高体积电子显微镜 (vEM) 中的轴向分辨率并重建缺失的部分。为什么这件事值得我们留意呢？因为它展示了科学领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261208-358d487e18.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261208-358d487e18.mp3"
    }
  },
  {
    "id": "daily-20261208-7ac549db07",
    "topic": "科学",
    "title": "流行的关节疼痛补充剂葡萄糖胺与阿尔茨海默病的加速进展有关",
    "source": "ScienceDaily All",
    "url": "https://www.sciencedaily.com/releases/2026/12/261203012316.htm",
    "date": "2026-12-08",
    "publishedDate": "2026-12-08",
    "lengthCategory": "short",
    "durationSec": 70,
    "script": "在奇妙的科学世界里，往往藏着让人意想不到的真相。最近，ScienceDaily All报道了一条关于“流行的关节疼痛补充剂葡萄糖胺与阿尔茨海默病的加速进展有关”的新进展。具体是怎么回事呢？原来，研究人员发现，葡萄糖胺（一种流行的关节保健补充剂）与轻度认知障碍发展为痴呆症的可能性增加 25% 之间存在令人不安的联系。研究结果指出，一种隐藏的代谢功能障碍可能会导致阿尔茨海默病的进展，并可能提供新的治疗目标。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？科学最迷人的地方，就是不把任何现象当成理所当然。下次在厨房、操场或雨后的路边看到奇怪的现象，不妨先提出一个猜想，再像科学家一样找证据验证它。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261208-7ac549db07.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261208-7ac549db07.mp3"
    }
  },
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
    "id": "daily-20261210-088f4e037a",
    "topic": "AI",
    "title": "Valve 更新 Steam 客户端支持后量子加密",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86128",
    "date": "2026-12-10",
    "publishedDate": "2026-12-10",
    "lengthCategory": "medium",
    "durationSec": 77,
    "script": "当计算机拥有了向海量数据学习的本领，它会怎样帮人类观察世界呢？最近，Solidot 奇客科学报道了一条关于“Valve 更新 Steam 客户端支持后量子加密”的新进展。具体是怎么回事呢？原来，Valve 公司对 NSA 以及 AI 公司发出的警告和建议迅速做出反应，它释出了 Steam 客户端的 Beta 版本，主要变化是更新了加密算法，在持久客户端连接中支持后量子 ML-KEM 密钥交换算法。这是进行中的 Steam 向后量子密码学过渡工作的一部分。NSA 建议加快过渡到后量子加密算法，原因可能是广泛使用的椭圆曲线加密算法存在弱点。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261210-088f4e037a.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261210-088f4e037a.mp3"
    }
  },
  {
    "id": "daily-20261210-2854f165fa",
    "topic": "AI",
    "title": "纽约时报起诉 SpaceX 以阻止 Grok 实时窃取其新闻",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86126",
    "date": "2026-12-10",
    "publishedDate": "2026-12-10",
    "lengthCategory": "short",
    "durationSec": 59,
    "script": "当计算机拥有了向海量数据学习的本领，它会怎样帮人类观察世界呢？根据Solidot 奇客科学的最新分享，纽约时报起诉 SpaceX 以阻止 Grok 实时窃取其新闻。《纽约时报》起诉 SpaceX，指控其聊天机器人 Grok 实时窃取其新闻并重构文章，以损害《纽约时报》的利益留住 X 平台用户。SpaceX CEO 马斯克（Elon Musk）今年早些时候在 X 上曾公开指责 Anthropic 大规模窃取训练数据，而当马斯克承认自己的公司在做同样的事时辩解说“至少不会表现得自鸣得意、道貌岸然或虚伪”。为什么这件事值得我们留意呢？因为它展示了AI领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261210-2854f165fa.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261210-2854f165fa.mp3"
    }
  },
  {
    "id": "daily-20261209-c2f83c2b89",
    "topic": "AI",
    "title": "Paradox 承认《Crusader Kings 3》DLC 包含 AI…",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86114",
    "date": "2026-12-09",
    "publishedDate": "2026-12-09",
    "lengthCategory": "medium",
    "durationSec": 87,
    "script": "今天我们来看看人工智能实验室里刚刚发生的一件新鲜事。最近，Solidot 奇客科学报道了一条关于“Paradox 承认《Crusader Kings 3》DLC 包含 AI…”的新进展。具体是怎么回事呢？原来，Paradox 最近发布的《Crusader Kings 3》DLC《Silk and Silver》 在玩家中间引发了争议，原因是其文本被怀疑是 LLM 撰写的。上周五游戏总监 Alexander Oltner 在官方论坛承认在 AI 帮助下撰写了游戏文本，导致内容质量未能达到标准。Oltner 称，《Crusader Kings 3》大多数内容通常首先由设计团队在他指导下撰写，经过内部审核流程，最后由他定稿。但在《Silk and Silver》DLC 中，Oltner 在 AI 帮助下亲自撰写了文本，直接予以批准，没有经过二次审批环节。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？当AI帮科学家处理海量数据时，人类就能腾出更多精力去思考更有创造力的问题。善用工具、独立思考，你也能和AI一起探索未知世界。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261209-c2f83c2b89.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261209-c2f83c2b89.mp3"
    }
  },
  {
    "id": "daily-20261209-c90a2336ca",
    "topic": "AI",
    "title": "调查显示八成科技从业者认为 AI 增加了工作量和工作压力",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86112",
    "date": "2026-12-09",
    "publishedDate": "2026-12-09",
    "lengthCategory": "medium",
    "durationSec": 83,
    "script": "人工智能不仅能聊天和画画，科学家正教它学习解决真正的科学难题。最近，Solidot 奇客科学报道了一条关于“调查显示八成科技从业者认为 AI 增加了工作量和工作压力”的新进展。具体是怎么回事呢？原来，非营利组织 TechEquity 的一项调查显示，近八成科技从业者认为 AI 增加了工作量和工作压力。TechEquity 调查了 373 名科技行业从业者，半数在职，三分之一经历过裁员。调查显示，AI 在科技行业已广泛使用，64% 的受访者表示 AI 显著改变了其所在职场的工作方式。在职受访者中逾半数（54%）表示雇主会追踪他们对 AI 工具的使用情况。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？当AI帮科学家处理海量数据时，人类就能腾出更多精力去思考更有创造力的问题。善用工具、独立思考，你也能和AI一起探索未知世界。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261209-c90a2336ca.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261209-c90a2336ca.mp3"
    }
  },
  {
    "id": "daily-20261208-7c7528a8fd",
    "topic": "AI",
    "title": "为什么太空数据中心无法推动人工智能的繁荣",
    "source": "TechXplore AI",
    "url": "https://techxplore.com/news/2026-12-space-centers-fuel-ai-boom.html",
    "date": "2026-12-08",
    "publishedDate": "2026-12-08",
    "lengthCategory": "short",
    "durationSec": 63,
    "script": "当计算机拥有了向海量数据学习的本领，它会怎样帮人类观察世界呢？最近，TechXplore AI报道了一条关于“为什么太空数据中心无法推动人工智能的繁荣”的新进展。具体是怎么回事呢？原来，包括谷歌、SpaceX 和 NVIDIA 支持的 Starcloud 在内的主要科技公司现在正在竞相将人工智能数据中心发射到轨道上，声称它们将允许人工智能继续发展，而不会给地球上的电网带来压力或侵占社区。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？当AI帮科学家处理海量数据时，人类就能腾出更多精力去思考更有创造力的问题。善用工具、独立思考，你也能和AI一起探索未知世界。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261208-7c7528a8fd.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261208-7c7528a8fd.mp3"
    }
  },
  {
    "id": "daily-20261208-1fdc0f24b1",
    "topic": "AI",
    "title": "算得快不如不要算 - SonicBoom-0.1.0 发布",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86106",
    "date": "2026-12-08",
    "publishedDate": "2026-12-08",
    "lengthCategory": "medium",
    "durationSec": 98,
    "script": "当计算机拥有了向海量数据学习的本领，它会怎样帮人类观察世界呢？最近，Solidot 奇客科学报道了一条关于“算得快不如不要算 - SonicBoom-0.1.0 发布”的新进展。具体是怎么回事呢？原来，Nala Ginrut 写道：SonicBoom 是 HardenedLinux 社区开源的基于 AI 编译器的 Pytorch 平替，目标是完全去除 Pytorch 以减轻部署的痛苦以及冗长的SBOM攻击链，同时提供更好的 AI 训练和推理性能。更重要的是，它同时还提供可复现的输出，也就是在相同release版本，相同系统，相同prompt，相同的随机种子，结果永远不变。这种可复现性使得它能够有更高效率的抽卡，并且容易做安全审计。0.1.0 带来的性能变化是，在 RTX3050 8G 下，gemma4 Q5 和 Qwen 7B的模型在最常见的code edit场景下跑出 600 tok/s 和 512 tok/s 的效果。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？人工智能是人类造出的强大助手，但它依然需要人类的好奇心、判断力和责任感来引导。学会提出好问题、核实真证据，才是未来最重要的本领。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261208-1fdc0f24b1.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261208-1fdc0f24b1.mp3"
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
    "id": "daily-20261208-20dd245dec",
    "topic": "科技",
    "title": "一种奇怪金属中的微小缺陷解开了一个世纪之久的量子之谜",
    "source": "ScienceDaily Matter & Energy",
    "url": "https://www.sciencedaily.com/releases/2026/12/261201200727.htm",
    "date": "2026-12-08",
    "publishedDate": "2026-12-08",
    "lengthCategory": "short",
    "durationSec": 68,
    "script": "今天的科技故事，带大家拆开现代工程里的一个巧妙设计。最近，ScienceDaily Matter & Energy报道了一条关于“一种奇怪金属中的微小缺陷解开了一个世纪之久的量子之谜”的新进展。具体是怎么回事呢？原来，哥伦比亚大学的科学家首次将电子波捕获在金属内，证实了近一个世纪前的量子预测。尽管有无数可能的逃逸路线，但电子仍然受到限制，因为它们的波相互干扰并相互抵消。此前曾用光证明过，这种非凡的现象可以开启操纵电子的强大新方法。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？每一项大国工程和日常科技背后，都凝结着物理、材料和数学的智慧。留心观察身边的桥梁、列车和屏幕，你会发现科学就在脚下。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261208-20dd245dec.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261208-20dd245dec.mp3"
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
    "id": "daily-20261210-577ed82d15",
    "topic": "地理",
    "title": "Toba 超级火山部分区域有再次喷发潜力",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86131",
    "date": "2026-12-10",
    "publishedDate": "2026-12-10",
    "lengthCategory": "short",
    "durationSec": 59,
    "script": "今天我们跟着地理学家的脚步，去探索地球上一个奇特的角落。根据Solidot 奇客科学的最新分享，Toba 超级火山部分区域有再次喷发潜力。大约 7.4 万年前，苏门答腊岛 Toba 火山口发生了一次导致地球温度下降数摄氏度的超级火山喷发，这次喷发被认为是过去 260 万年规模最大的一次火山喷发。这次喷发喷出了约 5,300 立方公里的岩浆，东南亚大部分地区被火山灰和火山岩浮石覆盖，它留下了一个 100 公里长、30 公里宽的浅坑——今天这里是地球上最大的火山湖 Toba 湖。为什么这件事值得我们留意呢？因为它展示了地理领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261210-577ed82d15.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261210-577ed82d15.mp3"
    }
  },
  {
    "id": "daily-20261208-6321bf4050",
    "topic": "地理",
    "title": "科学家发现 1800 年代的鱼仍在美国河流中游动",
    "source": "ScienceDaily Plants & Animals",
    "url": "https://www.sciencedaily.com/releases/2026/12/261201200715.htm",
    "date": "2026-12-08",
    "publishedDate": "2026-12-08",
    "lengthCategory": "short",
    "durationSec": 48,
    "script": "今天我们跟着地理学家的脚步，去探索地球上一个奇特的角落。根据ScienceDaily Plants & Animals的最新分享，科学家发现 1800 年代的鱼仍在美国河流中游动。科学家发现，在蒙大拿州密苏里河中游泳的蓝吸盘可以活 130 多年，是北美最长寿的脊椎动物之一。值得注意的是，其中一些鱼自汽车出现以来就一直活着，但它们非凡的寿命可能掩盖了繁殖能力下降的危险。为什么这件事值得我们留意呢？因为它展示了地理领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261208-6321bf4050.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261208-6321bf4050.mp3"
    }
  },
  {
    "id": "daily-20261208-7f74c6f586",
    "topic": "地理",
    "title": "地球土壤价值 325 万亿美元，但我们却像对待泥土一样对待它",
    "source": "ScienceDaily Earth & Climate",
    "url": "https://www.sciencedaily.com/releases/2026/11/261129014718.htm",
    "date": "2026-12-08",
    "publishedDate": "2026-12-08",
    "lengthCategory": "short",
    "durationSec": 70,
    "script": "今天我们跟着地理学家的脚步，去探索地球上一个奇特的角落。最近，ScienceDaily Earth & Climate报道了一条关于“地球土壤价值 325 万亿美元，但我们却像对待泥土一样对待它”的新进展。具体是怎么回事呢？原来，地球土壤是一个巨大的、相互关联的行星系统，价值估计达 325 万亿美元，但它缺乏对海洋和大气的国际保护。由于广泛的退化威胁着生态系统、粮食安全和全球经济，科学家们正在推动制定一项具有里程碑意义的全球条约，以保护这一被忽视的资源。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？跨越山海的地理故事告诉我们，哪怕相隔万里，不同大陆的气候与生态也紧紧相连。爱护我们身边的环境，就是在守护整颗蓝色星球。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261208-7f74c6f586.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261208-7f74c6f586.mp3"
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
    "id": "daily-20261209-7ecf9af8a4",
    "topic": "生物",
    "title": "美国可再生能源新增发电量十倍于化石燃料和核能",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86108",
    "date": "2026-12-09",
    "publishedDate": "2026-12-09",
    "lengthCategory": "short",
    "durationSec": 56,
    "script": "在地球数十亿年的生命演化中，动物、植物和微生物练就了令人惊叹的生存绝活。根据Solidot 奇客科学的最新分享，美国可再生能源新增发电量十倍于化石燃料和核能。据美国能源信息署的最新数据，今年前九个月美国天然气、核能和煤炭发电量增长了 9,561 GWh，仅为可再生能源发电增长量的十分之一。可再生能源发电量比 2025 年同期增长了近 11%，占总发电量的 27.6%，而一年前是 25.7%。为什么这件事值得我们留意呢？因为它展示了生物领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261209-7ecf9af8a4.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261209-7ecf9af8a4.mp3"
    }
  },
  {
    "id": "daily-20261208-ddc9ccdd65",
    "topic": "生物",
    "title": "揭开孔雀羽毛的虹彩：遗传学如何影响纳米结构",
    "source": "Phys.org Biology",
    "url": "https://phys.org/news/2026-12-unraveling-iridescence-peacock-feathers-genetics.html",
    "date": "2026-12-08",
    "publishedDate": "2026-12-08",
    "lengthCategory": "short",
    "durationSec": 41,
    "script": "生命世界远比我们想象的更聪明，每一种生物身体里都藏着精妙的科学密码。根据Phys.org Biology的最新分享，揭开孔雀羽毛的虹彩：遗传学如何影响纳米结构。众所周知，鸟类鲜艳的色彩是羽毛本身的纳米结构造成的。但基因变化如何影响这些纳米结构的形成并产生如此绚丽的色彩呢。为什么这件事值得我们留意呢？因为它展示了生物领域里一个正在发生的具体变化，让我们看到科学家和研究者是如何一步步用真实数据解开谜题的。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261208-ddc9ccdd65.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261208-ddc9ccdd65.mp3"
    }
  },
  {
    "id": "daily-20261208-18aca3ae54",
    "topic": "生物",
    "title": "栖息地恢复后首尔迎来越来越多的水獭",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/2026/12/seoul-welcomes-back-growing-number-of-otters-after-habitat-rehabilitation/",
    "date": "2026-12-08",
    "publishedDate": "2026-12-08",
    "lengthCategory": "short",
    "durationSec": 64,
    "script": "生命世界远比我们想象的更聪明，每一种生物身体里都藏着精妙的科学密码。最近，Mongabay Wildlife报道了一条关于“栖息地恢复后首尔迎来越来越多的水獭”的新进展。具体是怎么回事呢？原来，首尔——2025 年 2 月的一个冬夜，凯特和丈夫沿着韩国首都白雪覆盖的城内溪散步，城内溪是流入汉江的一条支流。但他们的漫步被突然溅起的水花打断了。经过进一步调查，夫妻俩得知，其中存在无害的情况。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？从深海到森林，生命总能找到令人惊叹的出路。去公园或郊外时，带着安静和礼貌去观察小生物，你会发现一个热闹非凡的微观世界。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261208-18aca3ae54.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261208-18aca3ae54.mp3"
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
    "id": "daily-20261209-c888d6718d",
    "topic": "大自然",
    "title": "香港首次在 12 月录得雷暴",
    "source": "Solidot 奇客科学",
    "url": "https://www.solidot.org/story?sid=86124",
    "date": "2026-12-09",
    "publishedDate": "2026-12-09",
    "lengthCategory": "medium",
    "durationSec": 76,
    "script": "今天的大自然探索，带大家去看看地球生态圈里的一场奇妙变化。最近，Solidot 奇客科学报道了一条关于“香港首次在 12 月录得雷暴”的新进展。具体是怎么回事呢？原来，香港星期三出现罕见的冬季雷暴天气，香港天文台发出黄色暴雨警告信号，并提醒民众提防山洪暴发。这是香港天文台总部自 1947 年有完整记录以来，首次在 12 月录得雷暴。香港上星期四（12月3日）录得 28.9 摄氏度的高温，刷新 1884 年有记录以来的 12 月最高气温纪录。今年 9 月至 11 月，香港平均气温为 26.6 摄氏度。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？大自然里的每一滴雨、每一只鸟、每一棵树都处在微妙的平衡之中。当我们学会像生态学家一样思考，就会更加懂得如何与自然温柔相处。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261209-c888d6718d.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261209-c888d6718d.mp3"
    }
  },
  {
    "id": "daily-20261208-14ba324c66",
    "topic": "大自然",
    "title": "如何发挥活屋顶的优势",
    "source": "Phys.org Earth",
    "url": "https://phys.org/news/2026-12-benefits-roofs.html",
    "date": "2026-12-08",
    "publishedDate": "2026-12-08",
    "lengthCategory": "medium",
    "durationSec": 81,
    "script": "今天的大自然探索，带大家去看看地球生态圈里的一场奇妙变化。今天我们要深入聊聊来自Phys.org Earth的一篇特别报道：如何发挥活屋顶的优势。故事要从研究人员观察到的具体线索说起：古代世界七大奇迹之一是活屋顶，可能建于 2,500 多年前。历史学家仍在争论巴比伦空中花园是否真实存在，但描述描述了头顶上的植物和下面阴凉芬芳的走道。把这条线索放到整个大自然的大地图里来看，你会发现科学研究从来不是一蹴而就的。在得出结论之前，科研人员往往要先设计对照实验或者长期观测方案，把可能干扰结果的因素一个个排除掉，还要把测量数据公开出来，请世界各地的同行一起检验。对于我们十岁左右的小读者来说，理解这条新发现最好的办法，就是先抓住它最核心的那个变化：它到底解决了什么旧难题，或者推翻了哪一个过去的猜想？不用等到去遥远的保护区，窗外的云朵、雨后的泥土和迁徙的候鸟，每天都在上演大自然的纪录片，等着细心的你去发现。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261208-14ba324c66.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261208-14ba324c66.mp3"
    }
  },
  {
    "id": "daily-20261208-c9e6b78da7",
    "topic": "大自然",
    "title": "寒流席卷东南欧，塞尔维亚学校因冰雪关闭",
    "source": "Mongabay Wildlife",
    "url": "https://news.mongabay.com/short-article/2026/12/ice-shuts-schools-in-serbia-as-cold-snap-grips-southeastern-europe/",
    "date": "2026-12-08",
    "publishedDate": "2026-12-08",
    "lengthCategory": "short",
    "durationSec": 66,
    "script": "今天的大自然探索，带大家去看看地球生态圈里的一场奇妙变化。最近，Mongabay Wildlife报道了一条关于“寒流席卷东南欧，塞尔维亚学校因冰雪关闭”的新进展。具体是怎么回事呢？原来，塞尔维亚贝尔格莱德（美联社）——周末寒冷的天气造成数百起交通事故，并导致整个巴尔干国家的急诊室挤满了人，因此塞尔维亚的许多学校和大学院系周一取消了课程。寒流还使波斯尼亚的一个湖泊结冰，并给雅典周围的山丘带来了降雪，其中包括帕尼萨山。看到这样的发现，研究团队并没有只停留在表面现象上，而是进一步追问背后的原理：这个现象需要满足什么样的条件？如果换一个环境，结果还会一样吗？不用等到去遥远的保护区，窗外的云朵、雨后的泥土和迁徙的候鸟，每天都在上演大自然的纪录片，等着细心的你去发现。",
    "audio": {
      "female": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/female/daily-20261208-c9e6b78da7.mp3",
      "male": "https://jiewusupelec-ctrl.github.io/curiohub/audio/clips/male/daily-20261208-c9e6b78da7.mp3"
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
