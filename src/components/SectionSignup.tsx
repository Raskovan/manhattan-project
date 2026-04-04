import { useEffect } from "react";
import { publicAsset } from "../publicAsset";

declare global {
  interface Window {
    FB?: { XFBML: { parse: (el?: HTMLElement) => void } };
  }
}

function FacebookLike() {
  useEffect(() => {
    const existing = document.getElementById("facebook-jssdk");
    if (!existing) {
      const js = document.createElement("script");
      js.id = "facebook-jssdk";
      js.src = "https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v2.9";
      js.async = true;
      document.body.appendChild(js);
    } else if (window.FB?.XFBML) {
      window.FB.XFBML.parse();
    }
  }, []);

  return (
    <div className="fbbutton">
      <div
        className="fb-like"
        data-href="http://www.diamondway.org/manhattan-project/"
        data-layout="button"
        data-action="like"
        data-size="large"
        data-show-faces="false"
        data-share="true"
      />
    </div>
  );
}

export function SectionSignup() {
  return (
    <section className="section section-signup" id="4thPage" data-nav-anchor="4thPage">
      <div className="intro">
        <h1>
          SIGN UP FOR OUR NEWSLETTER <br />
          AND GET INVOLVED!
        </h1>

        <div className="signupform">
          <form action="https://new-york-cm.diamondway.org/t/t/s/qtduhh/" method="post" id="subForm">
            <input id="fieldName" placeholder="Your Name" name="cm-name" type="text" autoComplete="name" />
            <input id="fieldEmail" placeholder="Your Email" name="cm-qtduhh-qtduhh" type="email" required autoComplete="email" />
            <button type="submit">SUBSCRIBE</button>
          </form>
        </div>
        <ul id="links">
          <li>
            <a href="https://www.diamondway-buddhism.org/" target="_blank" rel="noreferrer">
              <img src={publicAsset("imgs/dwblogo.png")} alt="DWB Logo" />
            </a>
          </li>
          <li>
            <a href="http://www.lama-ole-nydahl.org/" target="_blank" rel="noreferrer">
              <img src={publicAsset("imgs/logo-ole.png")} alt="Logo Ole Nydahl" />
            </a>
          </li>
          <li>
            <a href="http://karmapa.org" target="_blank" rel="noreferrer">
              <img src={publicAsset("imgs/logo-17th-karmapa.png")} alt="Logo Karmapa" />
            </a>
          </li>
        </ul>
        <FacebookLike />
      </div>
    </section>
  );
}
