export default function Home() {
  return (<>
{"\n"}
<a className={"skip"} href={"#top"}>{"Skip to content"}</a>{"\n"}
<header className={"nav"} id={"nav"}>{"\n  "}
<a href={"/"} className={"brand"} aria-label={"Sripada Capital Avenue home"}><span className={"brand-icon"}><img src={"/assets/logo-transparent.webp"} alt={""} /></span><span>{"Sripada "}<em>{"Capital Avenue"}</em></span></a>{"\n  "}
<button className={"menu-toggle"} type={"button"} aria-controls={"main-links"} aria-expanded={"false"}>{"Menu"}</button>{"\n  "}
<nav id={"main-links"} aria-label={"Main navigation"}><a href={"/"} aria-current={"page"}>{"Home"}</a><a href={"/projects/"}>{"Projects"}</a><a href={"/contact/"}>{"Contact"}</a></nav>{"\n  "}
<a className={"button gold nav-cta"} href={"/contact/#book"}>{"Schedule Visit "}<span data-icon={"chevron"}></span></a>{"\n"}
</header>{"\n"}
<main>{"\n"}
<section className={"hero"} id={"top"} aria-labelledby={"title"}>{"\n  "}
<img className={"hero-image"} src={"/assets/aerial.webp"} alt={""} fetchPriority={"high"} width={"1536"} height={"1024"} />{"\n  "}
<div className={"hero-shade"}></div>{"\n  "}
<div className={"container hero-inner"}>{"\n    "}
<div className={"hero-copy"}>{"\n      "}
<p className={"kicker hero-kicker"}>{"Sripada Constructions & Developers"}</p>{"\n      "}
<h1 id={"title"}>{"Sripada Capital Avenue"}<br /><em>{"The Gateway of Future"}</em></h1>{"\n      "}
<p className={"hero-description"}>{"Explore our residential ventures, starting with Capital Avenue in Chevitikallu–Kanchikacherla."}</p>{"\n      "}
<div className={"actions"}><a className={"button gold"} href={"#projects"}>{"Explore Projects "}<span data-icon={"arrow"}></span></a><a className={"button glass"} href={"/contact/#book"}>{"Schedule Site Visit "}<span data-icon={"calendar"}></span></a></div>{"\n    "}
</div>{"\n    "}
<dl className={"metrics"}>{"\n      "}
<div><dt>{"Plot options"}</dt><dd><span className={"sr-only"}>{"167 sq. yd."}</span><span aria-hidden={"true"} data-count={"167"}>{"167"}</span>{" "}<small aria-hidden={"true"}>{"sq. yd."}</small></dd></div>{"\n      "}
<div><dt>{"Numbered plots"}</dt><dd><span className={"sr-only"}>{"154"}</span><span aria-hidden={"true"} data-count={"154"}>{"154"}</span></dd></div>{"\n      "}
<div><dt>{"Featured venture"}</dt><dd><span className={"sr-only"}>{"1"}</span><span aria-hidden={"true"} data-count={"1"}>{"1"}</span></dd></div>{"\n    "}
</dl>{"\n  "}
</div>{"\n  "}
<a href={"#projects"} className={"scroll-cue"}>{"Scroll"}<span data-icon={"chevron"}></span></a>{"\n\n"}
</section>{"\n"}
<section className={"section cream home-projects"} id={"projects"}>{"\n  "}
<div className={"container"}>{"\n    "}
<div className={"section-heading"} data-reveal={""}><h2>{"Our "}<em>{"projects."}</em></h2><p>{"Explore Capital Avenue and see what’s coming next."}</p></div>{"\n    "}
<div className={"project-cards"}>{"\n      "}
<article className={"project-card"} data-reveal={""} style={{"--delay": "0ms"}}>{"\n        "}
<a href={"/project/"} className={"card-photo"} data-transition={"gate"}><img loading={"lazy"} src={"/assets/gate.webp"} alt={"Sripada Capital Avenue entrance"} /><span className={"badge"}>{"Project overview"}</span><span className={"card-caption"}><span><i data-icon={"pin"}></i>{" Chevitikallu–Kanchikacherla"}</span><strong>{"Capital Avenue"}</strong></span></a>{"\n        "}
<div className={"card-body"}><div className={"card-facts"}><div><small>{"Plot options"}</small><span>{"167 sq. yd."}</span></div><div><small>{"Brochure"}</small><em>{"APCRDA marked"}</em></div></div><a className={"button midnight"} href={"/project/"} data-transition={"gate"}>{"View Project "}<i data-icon={"arrow"}></i></a></div>{"\n      "}
</article>{"\n      "}
<article className={"project-card upcoming"} data-reveal={""} style={{"--delay": "110ms"}}>{"\n        "}
<div className={"card-photo upcoming-photo"}><span className={"upcoming-mark"}><img src={"/assets/logo-transparent.webp"} alt={""} /></span><span className={"card-caption"}><strong>{"Coming Soon Ventures"}</strong></span></div>{"\n        "}
<div className={"card-body"}><p>{"Venture details will be announced here."}</p></div>{"\n      "}
</article>{"\n      "}
<article className={"project-card upcoming"} data-reveal={""} style={{"--delay": "220ms"}}>{"\n        "}
<div className={"card-photo upcoming-photo"}><span className={"upcoming-mark"}><img src={"/assets/logo-transparent.webp"} alt={""} /></span><span className={"card-caption"}><strong>{"Coming Soon Ventures"}</strong></span></div>{"\n        "}
<div className={"card-body"}><p>{"Venture details will be announced here."}</p></div>{"\n      "}
</article>{"\n    "}
</div>{"\n    "}
<div className={"actions home-projects-action"}><a className={"button midnight"} href={"/projects/"}>{"All Projects"}</a></div>{"\n  "}
</div>{"\n"}
</section>{"\n"}
</main>{"\n"}
<footer className={"footer"}>{"\n  "}
<div className={"container"}>{"\n    "}
<div className={"footer-grid"}><div><a className={"brand"} href={"/"}><span className={"brand-icon"}><img src={"/assets/logo-transparent.webp"} alt={""} /></span><span>{"Sripada "}<em>{"Capital Avenue"}</em></span></a><p>{"A residential plotted venture by Sripada Constructions & Developers."}</p></div><div><h2>{"Quick links"}</h2><a href={"/"}>{"Home"}</a><a href={"/projects/"}>{"Projects"}</a><a href={"/contact/"}>{"Contact"}</a></div><div><h2>{"Office"}</h2><address>{"Flat No. 101, 1st Floor, Vega Enclave"}<br />{"Near GRT Hotel, Labbipet, Vijayawada-10."}</address><a href={"https://qr-codes.io/71st9W"} target={"_blank"} rel={"noopener noreferrer"}>{"Office directions "}<i data-icon={"external"}></i></a></div></div>{"\n    "}
<p className={"footer-note"}>{"Sripada Constructions & Developers · Chevitikallu–Kanchikacherla"}</p>{"\n  "}
</div>{"\n"}
</footer>{"\n"}
<aside className={"float"} aria-label={"Quick actions"}><a href={"/contact/#book"} className={"float-message"} aria-label={"Prepare a visit enquiry"}><i data-icon={"chat"}></i></a><a href={"https://qr-codes.io/71st9W"} target={"_blank"} rel={"noopener noreferrer"} className={"float-map"} aria-label={"Open office location"}><i data-icon={"pin"}></i></a></aside>{"\n"}
<dialog className={"lightbox"} aria-label={"Expanded project image"}><button className={"close"} type={"button"} aria-label={"Close image"}>{"×"}</button><figure><img alt={""} /><figcaption></figcaption></figure></dialog>{"\n"}

  </>);
}
