import './Research.css';

function Research() {
  return (
    <main className="research-page">
      <div className="research-container">
        <h1>Research</h1>
        <div className="research-panel research-summary">
          <h2>Summary</h2>
          <p>
            I am currently working on AI foundations and safety research with <a href="https://psarkar.github.io/">Dr. Purnamrita Sarkar</a> at UT Austin.
          </p>
        </div>

        <div className="research-panel research-publications">
          <h2>Publications</h2>
          <p><a href="https://arxiv.org/abs/2612.19030v1">EigenMark: Robust and Undetectable Image Watermarking.</a> (Preprint)</p>
          <p><a href="https://syamantakk.github.io/">Syamantak Kumar</a>, Brian Jiang, Purnamrita Sarkar, <a href="https://noahgol.github.io/">Noah Golowich</a>.</p>
        </div>
      </div>
    </main>
  );
}

export default Research;
