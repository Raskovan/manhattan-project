import { publicAsset } from "../publicAsset";

export function SectionHero() {
  return (
    <section className="section section-hero" id="firstPage" data-nav-anchor="firstPage">
      <div className="topPart" aria-hidden="true" />
      <div className="bottomPart">
        <div className="bottomLeft">
          <img className="roundedImg" src={publicAsset("imgs/guru.jpg")} alt="16th Karmapa" />
        </div>
        <div className="bottomCenter">
          &quot;You Are Free, You Are Really Free, and Everything Is Possible.&quot; <br />
          —Lama Ole Nydahl
        </div>
        <div className="bottomRight">
          <img className="roundedImgOle" src={publicAsset("imgs/ole1.jpg")} alt="Lama Ole" />
        </div>
      </div>
    </section>
  );
}
