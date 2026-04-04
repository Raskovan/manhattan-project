export function SectionSupport() {
  const year = new Date().getFullYear();

  return (
    <section className="section section-support" id="lastPage" data-nav-anchor="lastPage">
      <div className="intro">
        <h1>SUPPORT</h1>
        <div className="donationsbox">
          <div className="donationtext">
            <a href="https://horatio.herokuapp.com/forms/67" target="_blank" rel="noreferrer">
              Make a Donation
            </a>
            <br />
            <p className="dontilda">~</p>
          </div>
        </div>
      </div>

      <span className="footer">
        Diamond Way Buddhism, New York, {year} |{" "}
        <a href="mailto:manhattanproject@diamondway.org?subject=Manhattan-Project">manhattanproject@diamondway.org</a>
      </span>
    </section>
  );
}
