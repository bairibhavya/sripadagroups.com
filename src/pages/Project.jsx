export default function Project() {
  return (<>
{"\n"}
<a className={"skip"} href={"#amenities"}>{"Skip to content"}</a>{"\n"}
<header className={"nav project-nav"} id={"nav"}>{"\n  "}
<a href={"/"} className={"brand"} aria-label={"Sripada Capital Avenue home"}><span className={"brand-icon"}><img src={"/assets/logo-transparent.webp"} alt={""} /></span><span>{"Sripada "}<em>{"Capital Avenue"}</em></span></a>{"\n  "}
<button className={"menu-toggle"} type={"button"} aria-controls={"main-links"} aria-expanded={"false"}>{"Menu"}</button>{"\n  "}
<nav id={"main-links"} aria-label={"Main navigation"}><a href={"/"}>{"Home"}</a><a href={"/projects/"}>{"Projects"}</a><a href={"/contact/"}>{"Contact"}</a></nav>{"\n  "}
<a className={"button gold nav-cta"} href={"/contact/#book"}>{"Schedule Visit "}<i data-icon={"chevron"}></i></a>{"\n"}
</header>{"\n"}
<main>{"\n"}
<section className={"detail-hero"}><img src={"/assets/gate.webp"} alt={"Capital Avenue entrance"} fetchPriority={"high"} /><div className={"container"}><p className={"kicker hero-kicker"}>{"Chevitikallu–Kanchikacherla"}</p><h1>{"Sripada"}<br /><em>{"Capital Avenue"}</em></h1><p>{"Residential plots in Chevitikallu–Kanchikacherla."}</p><div className={"actions detail-hero-actions"}><a href={"#amenities"} className={"button gold"}>{"Amenities"}</a><a href={"#location"} className={"button glass"}>{"Location Highlights"}</a><a href={"/assets/sripada-capital-avenue-brochure.pdf"} download className={"button glass"}>{"Download Brochure"}</a></div></div></section>{"\n"}
<section className={"section white"} id={"amenities"}>{"\n  "}
<div className={"container"}>{"\n    "}
<div className={"section-heading"} data-reveal={""}><h2>{"Capital Avenue "}<em>{"amenities."}</em></h2></div>{"\n    "}
<div className={"amenity-grid"}>{"\n      "}
<article data-reveal={""}><span className={"icon-tile"}><i data-icon={"road"}></i></span><h3>{"40 ft. & 30 ft. CC Roads"}</h3></article>{"\n      "}
<article data-reveal={""} style={{"--delay": "90ms"}}><span className={"icon-tile"}><i data-icon={"water"}></i></span><h3>{"Drainage System"}</h3></article>{"\n      "}
<article data-reveal={""} style={{"--delay": "180ms"}}><span className={"icon-tile"}><i data-icon={"power"}></i></span><h3>{"Power Line"}</h3></article>{"\n      "}
<article data-reveal={""} style={{"--delay": "270ms"}}><span className={"icon-tile"}><i data-icon={"drop"}></i></span><h3>{"Water Connection"}</h3></article>{"\n      "}
<article data-reveal={""}><span className={"icon-tile"}><i data-icon={"tree"}></i></span><h3>{"Park"}</h3></article>{"\n      "}
<article data-reveal={""} style={{"--delay": "90ms"}}><span className={"icon-tile"}><i data-icon={"shield"}></i></span><h3>{"Security"}</h3></article>{"\n      "}
<article data-reveal={""} style={{"--delay": "180ms"}}><span className={"icon-tile"}><i data-icon={"wall"}></i></span><h3>{"Compound Wall"}</h3></article>{"\n      "}
<article data-reveal={""} style={{"--delay": "270ms"}}><span className={"icon-tile"}><i data-icon={"walk"}></i></span><h3>{"Walking Track"}</h3></article>{"\n    "}
</div>{"\n  "}
</div>{"\n"}
</section>{"\n"}
<section className={"section cream"} id={"location"}>{"\n  "}
<div className={"container"}>{"\n    "}
<div className={"section-heading"} data-reveal={""}><h2>{"Location "}<em>{"highlights."}</em></h2><p>{"Chevitikallu–Kanchikacherla, near the Krishna River."}</p></div>{"\n    "}
<div className={"location-grid"}>{"\n      "}
<figure className={"map-sheet"} data-reveal={""}><button type={"button"} className={"image-trigger"} data-expand={"/assets/route.webp"} data-caption={"Capital Avenue location map from the brochure"}><img src={"/assets/route.webp"} loading={"lazy"} alt={"Brochure route map showing Chevitikallu, Kanchikacherla, Paritala, Vijayawada and the Krishna River"} /></button><figcaption><span>{"Brochure location map"}</span><a href={"https://scan.page/6ljzGT"} target={"_blank"} rel={"noopener noreferrer"}>{"Open site location "}<i data-icon={"external"}></i></a></figcaption></figure>{"\n      "}
<div className={"location-list"} aria-label={"Travel times and distances from the brochure"}>{"\n        "}
<article data-reveal={""}><span className={"icon-tile"}><i data-icon={"road"}></i></span><div><h3>{"Outer Ring Road"}</h3><p>{"2 min drive · Proposed ORR on the map"}</p></div></article>{"\n        "}
<article data-reveal={""} style={{"--delay": "60ms"}}><span className={"icon-tile"}><i data-icon={"road"}></i></span><div><h3>{"Greenfield Highway"}</h3><p>{"0.5 km · Proposed"}</p></div></article>{"\n        "}
<article data-reveal={""} style={{"--delay": "120ms"}}><span className={"icon-tile"}><i data-icon={"pin"}></i></span><div><h3>{"Amaravati Capital City"}</h3><p>{"7 km drive"}</p></div></article>{"\n        "}
<article data-reveal={""} style={{"--delay": "180ms"}}><span className={"icon-tile"}><i data-icon={"plane"}></i></span><div><h3>{"International Airport at Ravela"}</h3><p>{"10 min drive · Proposed"}</p></div></article>{"\n        "}
<article data-reveal={""}><span className={"icon-tile"}><i data-icon={"water"}></i></span><div><h3>{"Vykuntapuram Barrage"}</h3><p>{"3 km away"}</p></div></article>{"\n        "}
<article data-reveal={""} style={{"--delay": "60ms"}}><span className={"icon-tile"}><i data-icon={"road"}></i></span><div><h3>{"NH–65"}</h3><p>{"3 km · Hyderabad–Vijayawada Highway"}</p></div></article>{"\n        "}
<article data-reveal={""} style={{"--delay": "120ms"}}><span className={"icon-tile"}><i data-icon={"train"}></i></span><div><h3>{"Paritala Railway Junction"}</h3><p>{"2 km · Proposed"}</p></div></article>{"\n        "}
<article data-reveal={""} style={{"--delay": "180ms"}}><span className={"icon-tile"}><i data-icon={"box"}></i></span><div><h3>{"Paritala Logistic Hub"}</h3><p>{"5 km drive"}</p></div></article>{"\n      "}
</div>{"\n    "}
</div>{"\n    "}
<p className={"source-note"}>{"Distances and drive times are as listed in the brochure."}</p>{"\n    "}
<div className={"actions detail-actions"} id={"brochure"}><a className={"button midnight"} href={"/assets/sripada-capital-avenue-brochure.pdf"} download>{"Download Brochure "}<i data-icon={"download"}></i></a><a className={"button gold"} href={"/contact/#book"}>{"Schedule a Visit "}<i data-icon={"calendar"}></i></a></div>{"\n  "}
</div>{"\n"}
</section>{"\n"}
<section className={"section dark"} id={"highlights"}>{"\n  "}
<div className={"container"}>{"\n    "}
<div className={"section-heading"} data-reveal={""}><p className={"kicker"}>{"Project highlights"}</p><h2>{"Planned from "}<em>{"the ground up."}</em></h2><p>{"Features listed in the venture brochure, which also displays an APCRDA approval mark."}</p></div>{"\n    "}
<div className={"highlight-grid"}>{"\n      "}
<article className={"highlight"} data-reveal={""}><span className={"icon-tile"}><i data-icon={"shield"}></i></span><h3>{"Clear Title"}</h3><p>{"Clear title is listed among the project highlights."}</p></article>{"\n      "}
<article className={"highlight"} data-reveal={""} style={{"--delay": "95ms"}}><span className={"icon-tile"}><i data-icon={"compass"}></i></span><h3>{"100% Vasthu"}</h3><p>{"The brochure describes the plotted layout as 100% Vasthu."}</p></article>{"\n      "}
<article className={"highlight"} data-reveal={""} style={{"--delay": "190ms"}}><span className={"icon-tile"}><i data-icon={"bank"}></i></span><h3>{"Bank Loan Facility"}</h3><p>{"Ask the project office about lender and eligibility details."}</p></article>{"\n      "}
<article className={"highlight"} data-reveal={""} style={{"--delay": "285ms"}}><span className={"icon-tile"}><i data-icon={"pin"}></i></span><h3>{"Highway Access"}</h3><p>{"NH–65 is listed 3 km from the venture."}</p></article>{"\n    "}
</div>{"\n  "}
</div>{"\n"}
</section>{"\n"}
</main>{"\n"}
<footer className={"footer"}><div className={"container"}><div className={"footer-grid"}><div><a className={"brand"} href={"/"}><span className={"brand-icon"}><img src={"/assets/logo-transparent.webp"} alt={""} /></span><span>{"Sripada "}<em>{"Capital Avenue"}</em></span></a><p>{"A residential plotted venture by Sripada Constructions & Developers."}</p></div><div><h2>{"Quick links"}</h2><a href={"/"}>{"Home"}</a><a href={"/projects/"}>{"Projects"}</a><a href={"/contact/"}>{"Contact"}</a></div><div><h2>{"Office"}</h2><address>{"Flat No. 101, 1st Floor, Vega Enclave"}<br />{"Near GRT Hotel, Labbipet, Vijayawada-10."}</address><a href={"https://qr-codes.io/71st9W"} target={"_blank"} rel={"noopener noreferrer"}>{"Office directions "}<i data-icon={"external"}></i></a></div></div><p className={"footer-note"}>{"Sripada Constructions & Developers · Chevitikallu–Kanchikacherla"}</p></div></footer>{"\n"}
<aside className={"float"} aria-label={"Quick actions"}><a href={"/contact/#book"} className={"float-message"} aria-label={"Prepare a visit enquiry"}><i data-icon={"chat"}></i></a><a href={"https://scan.page/6ljzGT"} target={"_blank"} rel={"noopener noreferrer"} className={"float-map"} aria-label={"Open site location"}><i data-icon={"pin"}></i></a></aside>{"\n"}
<dialog className={"lightbox"} aria-label={"Expanded project image"}><button className={"close"} type={"button"} aria-label={"Close image"}>{"×"}</button><figure><img alt={""} /><figcaption></figcaption></figure></dialog>{"\n"}

  </>);
}
