export default function Contact() {
  return (<>
{"\n"}
<a className={"skip"} href={"#book"}>{"Skip to content"}</a>{"\n"}
<header className={"nav project-nav"} id={"nav"}>{"\n  "}
<a href={"/"} className={"brand"} aria-label={"Sripada Capital Avenue home"}><span className={"brand-icon"}><img src={"/assets/logo-transparent.webp"} alt={""} /></span><span>{"Sripada "}<em>{"Capital Avenue"}</em></span></a>{"\n  "}
<button className={"menu-toggle"} type={"button"} aria-controls={"main-links"} aria-expanded={"false"}>{"Menu"}</button>{"\n  "}
<nav id={"main-links"} aria-label={"Main navigation"}><a href={"/"}>{"Home"}</a><a href={"/projects/"}>{"Projects"}</a><a href={"/contact/"} aria-current={"page"}>{"Contact"}</a></nav>{"\n  "}
<a className={"button gold nav-cta"} href={"/contact/#book"}>{"Schedule Visit "}<span data-icon={"chevron"}></span></a>{"\n"}
</header>{"\n"}
<main>{"\n"}
<section className={"section cream inner-page"} id={"book"}>{"\n  "}
<div className={"container visit-grid"}>{"\n    "}
<div className={"visit-copy"} data-reveal={""}><p className={"kicker"}>{"Schedule a visit"}</p><h1>{"Plan a "}<em>{"site visit."}</em></h1><p>{"Plan your site visit and send your enquiry directly to Sripada on WhatsApp."}</p><ul><li><i data-icon={"download"}></i><a href={"/assets/sripada-capital-avenue-brochure.pdf"} download>{"Download the brochure"}</a></li><li><i data-icon={"office"}></i><a href={"https://qr-codes.io/71st9W"} target={"_blank"} rel={"noopener noreferrer"}>{"Find the Sripada office"}</a></li></ul></div>{"\n    "}
<form id={"visit-form"} className={"visit-form"} data-reveal={""} style={{"--delay": "100ms"}}>{"\n      "}
<h3>{"Plan Your Visit"}</h3><p>{"Choose your preferred date and send a visit enquiry."}</p>{"\n      "}
<label>{"Full name"}<input name={"fullname"} autoComplete={"name"} required maxLength={"100"} /></label>{"\n      "}
<label>{"Phone number"}<input name={"phone"} type={"tel"} autoComplete={"tel"} inputMode={"tel"} maxLength={"20"} required /></label>{"\n      "}
<label>{"Preferred date"}<input name={"date"} type={"date"} required /></label>{"\n      "}
<label>{"Message"}<textarea name={"message"} rows={"3"} maxLength={"500"}></textarea></label>{"\n      "}
<button className={"button gold"} type={"submit"}>{"Send Visit Enquiry "}<i data-icon={"send"}></i></button>{"\n      "}
<p className={"form-note"}>{"Review and send your message in WhatsApp."}</p>{"\n      "}
<div id={"visit-share"} hidden><a className={"button midnight"} id={"whatsapp"} target={"_blank"} rel={"noopener noreferrer"}>{"Open WhatsApp "}<i data-icon={"external"}></i></a><button type={"button"} className={"copy-button"} id={"copy"}>{"Copy message"}</button><span role={"status"} id={"copy-status"}></span></div>{"\n    "}
</form>{"\n  "}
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
