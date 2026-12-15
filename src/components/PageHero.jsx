import { Fragment } from "react";
import { Link } from "react-router-dom";

/* Inner-page hero. `crumbs` = [{ to, label }, …, { label }] — the last item is the current page. */
export default function PageHero({ img, alt, crumbs, eyebrow, children, lead, style, containerStyle }) {
  return (
    <section className="page-hero" style={style}>
      <img src={img} alt={alt} />
      <div className="container" style={containerStyle}>
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((c, i) => (
            <Fragment key={i}>
              <span aria-hidden="true">/</span>
              {c.to ? <Link to={c.to}>{c.label}</Link> : <span>{c.label}</span>}
            </Fragment>
          ))}
        </nav>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{children}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}
