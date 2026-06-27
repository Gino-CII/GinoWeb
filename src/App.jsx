import './App.css'

function App() {
  return (
    <div className="site">
      <header className="header">
        <div className="brand">Gino Liu</div>

        <nav className="nav">
          <a href="#about">關於我</a>
          <a href="#courses">課程</a>
          <a href="#knowledge">知識分享</a>
          <a href="#cases">成果案例</a>
          <a href="#contact">聯絡我</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow">數位生產力教育者與轉型顧問</p>

          <h1>
            從 Excel 到 AI，
            <br />
            讓效率成為可以被學會的能力
          </h1>

          <p className="hero-text">
            協助個人與企業善用數位科技、資料分析與生成式 AI，
            提升工作效率，建立可持續成長的數位能力。
          </p>

          <p className="hero-slogan">
            科技改善工作，時間留給人生。
          </p>

          <div className="hero-actions">
            <a href="#courses" className="button primary">了解課程與服務</a>
            <a href="#contact" className="button secondary">聯絡合作</a>
          </div>
        </section>

        <section id="about" className="section">
          <h2>關於我</h2>

          <p>
            我是 Gino Liu，一位數位生產力教育者與轉型顧問。
            我協助上班族與企業，將 Excel、Power BI、流程自動化與生成式 AI，
            轉化成可以真正改善工作的實用能力。
          </p>

          <ul className="feature-list">
            <li>將複雜技術變簡單</li>
            <li>重視實務落地與可操作方法</li>
            <li>用教學與陪伴協助持續成長</li>
          </ul>
        </section>

        <section id="courses" className="section">
          <h2>課程與服務</h2>

          <p>
            以實務問題為核心，提供適合企業內訓、職場學習與數位轉型的課程與顧問服務。
          </p>

          <div className="card-grid">
            <div className="card">
              <h3>AI 職場應用</h3>
              <p>學會將生成式 AI 應用在日常工作、資料整理、文件撰寫與流程改善。</p>
            </div>

            <div className="card">
              <h3>Excel 資料分析</h3>
              <p>從資料整理、函數、樞紐分析到報表設計，建立可落地的分析能力。</p>
            </div>

            <div className="card">
              <h3>Power BI</h3>
              <p>建立互動式儀表板，讓資料轉化為主管與團隊可以理解的決策資訊。</p>
            </div>

            <div className="card">
              <h3>Power Query</h3>
              <p>處理重複性資料清理任務，讓報表更新更快速、更穩定。</p>
            </div>

            <div className="card">
              <h3>流程自動化</h3>
              <p>運用 VBA、Power Automate 與 PAD，減少重複作業與人工作業錯誤。</p>
            </div>

            <div className="card">
              <h3>AI 數位轉型</h3>
              <p>協助企業將 AI、資料分析與流程優化整合到實際工作流程中。</p>
            </div>
          </div>
        </section>

        <section id="knowledge" className="section">
          <h2>知識分享</h2>

          <p>
            分享數位工具、資料分析、自動化與 AI 應用的實務觀念，協助學習者把工具真正用在工作中。
          </p>

          <div className="card-grid">
            <div className="card">
              <h3>如何用 AI 改善日常工作</h3>
              <p>從文件整理、會議摘要到資料分析，認識生成式 AI 在職場中的基本應用方式。</p>
            </div>

            <div className="card">
              <h3>Excel 報表自動化入門</h3>
              <p>理解如何從重複整理資料開始，逐步建立可更新、可檢查、可維護的報表流程。</p>
            </div>

            <div className="card">
              <h3>Power BI 儀表板設計思維</h3>
              <p>學習如何把資料轉換成主管看得懂、團隊能採取行動的決策資訊。</p>
            </div>
          </div>
        </section>

        <section id="resources" className="section">
          <h2>資源</h2>

          <p>
            提供適合自學、課後練習與企業內訓延伸使用的工具範本與學習素材。
          </p>

          <div className="card-grid">
            <div className="card">
              <h3>Excel 範例檔</h3>
              <p>提供資料整理、函數、樞紐分析與報表設計的練習資料。</p>
            </div>

            <div className="card">
              <h3>Power BI 練習資料</h3>
              <p>提供儀表板設計、資料模型與 KPI 分析的範例資料。</p>
            </div>

            <div className="card">
              <h3>AI Prompt 範本</h3>
              <p>提供工作應用、資料分析、教學設計與流程優化的 Prompt 範例。</p>
            </div>
          </div>
        </section>

        <section id="cases" className="section">
          <h2>成果案例</h2>

          <p>
            透過教學、顧問與實作輔導，協助學習者與企業將工具轉化為實際工作成果。
          </p>

          <div className="card-grid">
            <div className="card">
              <h3>企業內訓</h3>
              <p>協助企業員工學習 Excel、Power BI、AI 工具與流程自動化，提升日常工作效率。</p>
            </div>

            <div className="card">
              <h3>報表自動化</h3>
              <p>協助團隊改善重複性報表整理流程，降低人工處理時間與錯誤風險。</p>
            </div>

            <div className="card">
              <h3>資料分析導入</h3>
              <p>協助企業將資料整理、KPI 與視覺化報表整合為可支援決策的分析流程。</p>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <h2>聯絡我</h2>

          <p>
            歡迎洽詢企業內訓、顧問輔導、課程邀約與數位轉型相關合作。
          </p>

          <div className="contact-box">
            <h3>適合合作的方向</h3>

            <ul className="feature-list">
              <li>企業內訓與工作坊</li>
              <li>Excel、Power BI、AI 應用課程</li>
              <li>報表自動化與流程優化顧問</li>
            </ul>

            <p className="contact-note">
              Email：請先填入你的 Email
            </p>
          </div>
        </section>
      </main>
      <footer className="footer">
        <p>© 2026 Gino Liu｜科技改善工作，時間留給人生。</p>
      </footer>
    </div>
  )
}

export default App