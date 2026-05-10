import BookingForm from "./BookingForm";

export default function Home() {
  return (
    <>
      <header className="topbar">
        <nav className="nav" aria-label="主导航">
          <a className="brand" href="#">
            <span className="brand-mark" aria-hidden="true">
              爪
            </span>
            <span>茸茸间宠物洗护</span>
          </a>
          <div className="nav-links">
            <a href="#services">洗护服务</a>
            <a href="#prices">套餐价格</a>
            <a href="#environment">店内环境</a>
            <a href="#reviews">客户评价</a>
            <a href="#location">门店位置</a>
          </div>
          <a className="btn" href="#booking">
            预约洗护
          </a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-inner">
            <div>
              <span className="eyebrow">温和洗护 · 透明护理 · 预约到店</span>
              <h1>把毛孩子洗得干净，也照顾得安心。</h1>
              <p className="hero-copy">
                茸茸间为猫咪和狗狗提供基础洗护、造型修剪、皮毛护理和幼宠适应洗护。全程一宠一消毒，护理师会根据性格、毛量和皮肤状态调整流程。
              </p>
              <div className="hero-actions">
                <a className="btn" href="#booking">
                  立即预约
                </a>
                <a className="btn secondary" href="#prices">
                  查看价格
                </a>
              </div>
              <div className="stats" aria-label="门店数据">
                <div className="stat">
                  <strong>3800+</strong>
                  <span>累计服务宠物</span>
                </div>
                <div className="stat">
                  <strong>45min</strong>
                  <span>小型犬基础洗护起</span>
                </div>
                <div className="stat">
                  <strong>1:1</strong>
                  <span>护理师专属看护</span>
                </div>
              </div>
            </div>

            <div className="hero-gallery" aria-label="洗护后的宠物、主人陪伴和店内环境照片">
              <figure className="hero-photo main" data-caption="洗护后回到主人怀里，干净、放松、被好好接住">
                <img src="/assets/hero-groomed-dog.png" alt="刚洗护完成的狗狗在店内放松" />
                <div className="floating-note">
                  <span className="bubble-icon" aria-hidden="true">
                    泡
                  </span>
                  <div>
                    <strong>今日可预约 10:30、14:00、17:30</strong>
                    <span>到店前可先发送宠物照片，护理师提前评估毛量与打结情况。</span>
                  </div>
                </div>
              </figure>
              <figure className="hero-photo side" data-caption="明亮洗护区">
                <img src="/assets/hero-salon-interior.png" alt="明亮整洁的宠物洗护区域" />
              </figure>
              <figure className="hero-photo side" data-caption="护理师陪伴安抚">
                <img src="/assets/hero-groomer-care.png" alt="护理师温柔照顾洗护后的狗狗" />
              </figure>
            </div>
          </div>
        </section>

        <section className="inside-preview" id="environment" aria-label="店内环境与洗护完成后的幸福时刻">
          <div className="wrap inside-grid">
            <article className="inside-card">
              <img
                src="https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&w=1100&q=82"
                alt="主人抱着洗护后的狗狗"
              />
              <div className="inside-caption">
                <strong>干净清爽后，第一时间回到主人身边</strong>
                <span>我们会留出交接时间，让宠物在熟悉的人怀里慢慢放松。</span>
              </div>
            </article>
            <article className="inside-card">
              <img src="/assets/hero-salon-interior.png" alt="宠物洗护店内整洁环境" />
              <div className="inside-caption">
                <strong>明亮整洁的店内环境</strong>
                <span>分区清洁、通风明亮，减少等待时的紧张感。</span>
              </div>
            </article>
            <article className="inside-card">
              <img src="/assets/cute-groomed-cat.png" alt="可爱猫咪看向镜头" />
              <div className="inside-caption">
                <strong>猫咪也能被温柔照顾</strong>
                <span>护理结束后拍照反馈，记录毛孩子放松可爱的一刻。</span>
              </div>
            </article>
          </div>
        </section>

        <section id="services">
          <div className="wrap">
            <div className="section-head">
              <h2>常用洗护项目</h2>
              <p>从日常清洁到精修造型，流程会按宠物年龄、体型、毛发和情绪状态做调整。</p>
            </div>
            <div className="service-grid">
              <article className="card service-card">
                <div>
                  <div className="service-icon" aria-hidden="true">
                    洗
                  </div>
                  <h3>基础洗护</h3>
                  <p>沐浴、吹干、梳毛、耳道清洁、指甲修剪、脚底毛处理。</p>
                </div>
              </article>
              <article className="card service-card">
                <div>
                  <div className="service-icon" aria-hidden="true">
                    剪
                  </div>
                  <h3>造型精修</h3>
                  <p>圆脸、泰迪装、短毛清爽装等，根据脸型和毛量沟通方案。</p>
                </div>
              </article>
              <article className="card service-card">
                <div>
                  <div className="service-icon" aria-hidden="true">
                    护
                  </div>
                  <h3>皮毛护理</h3>
                  <p>针对干燥、浮毛、轻度打结，搭配温和护理浴液和深层梳理。</p>
                </div>
              </article>
              <article className="card service-card">
                <div>
                  <div className="service-icon" aria-hidden="true">
                    猫
                  </div>
                  <h3>猫咪专场</h3>
                  <p>低噪设备、独立时段、减少等待，适合胆小或首次洗护猫咪。</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="price-band" id="prices">
          <div className="wrap price-layout">
            <div className="price-intro">
              <div>
                <span className="eyebrow">明码标价</span>
                <h2>按体型与毛量报价，到店前先说明。</h2>
                <p>严重打结、特殊造型、长毛犬猫会先评估再确认价格。不会在护理过程中临时加项。</p>
              </div>
              <a className="btn secondary" href="#booking">
                咨询适合套餐
              </a>
            </div>
            <div className="price-list">
              {[
                ["小型犬基础洗护", "适合 8kg 以下，含常规清洁与护理。", "¥88 起"],
                ["中大型犬基础洗护", "按体重、毛量和吹干时间分档报价。", "¥158 起"],
                ["猫咪温和洗护", "独立预约时段，减少陌生宠物带来的压力。", "¥168 起"],
                ["造型修剪套餐", "含基础洗护与造型沟通，适合贵宾、比熊、雪纳瑞等。", "¥198 起"],
              ].map(([title, detail, price]) => (
                <article className="price-item" key={title}>
                  <div>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                  <div className="price">{price}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="team">
          <div className="wrap team-row">
            <div className="photo-strip" aria-label="门店护理环境照片">
              <img
                src="https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?auto=format&fit=crop&w=800&q=80"
                alt="护理师给狗狗梳理毛发"
              />
              <img
                src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80"
                alt="洗护后干净放松的狗狗"
              />
            </div>
            <div>
              <div className="section-head">
                <h2>护理过程更可见，宠物状态更稳定。</h2>
              </div>
              <div className="feature-list">
                {[
                  ["一宠一清洁", "浴缸、梳具、毛巾分区消毒，减少交叉接触。"],
                  ["低压安抚流程", "不赶时间、不强拉硬拽，胆小宠物会先熟悉环境再开始。"],
                  ["护理记录反馈", "洗护结束后告知耳道、皮肤、牙龈、趾甲等观察情况。"],
                ].map(([title, detail]) => (
                  <div className="feature" key={title}>
                    <span className="check" aria-hidden="true">
                      ✓
                    </span>
                    <div>
                      <strong>{title}</strong>
                      <span>{detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="reviews">
          <div className="wrap">
            <div className="section-head">
              <h2>主人们的反馈</h2>
              <p>每次护理都希望宠物干净，也希望主人真正放心。</p>
            </div>
            <div className="reviews">
              {[
                ["我家比熊很怕吹风，这次护理师边休息边吹，回家以后状态很好，造型也很清爽。", "林", "林小姐 · 比熊豆包"],
                ["价格提前说得很清楚，洗完还拍了皮肤小红点给我看，感觉不是只做表面功夫。", "陈", "陈先生 · 柯基可乐"],
                ["第一次带猫洗澡，店里安排了单独时段，过程比想象中顺利很多，猫回家没有应激。", "周", "周女士 · 英短糯米"],
              ].map(([text, avatar, reviewer]) => (
                <article className="card review-card" key={reviewer}>
                  <div className="stars" aria-label="五星评价">
                    ★★★★★
                  </div>
                  <p>{text}</p>
                  <div className="reviewer">
                    <span className="avatar">{avatar}</span> {reviewer}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="location-band" id="location">
          <div className="wrap location-layout">
            <div className="pet-map" aria-label="上海市浦东南路1969号中锦滨江大厦附近的可爱宠物风格地图">
              <img
                src="/assets/pet-shop-map-cartoon.png"
                alt="卡通清新风格地图，标记茸茸间宠物洗护位于上海市浦东新区浦东南路1969号中锦滨江大厦附近"
              />
            </div>

            <aside className="location-panel">
              <div>
                <span className="eyebrow">门店位置</span>
                <h2>就在浦东南路 1969 号，中锦滨江大厦附近。</h2>
                <p>
                  按照你给的位置标记，门店靠近浦东南路与宁阳路一带。到店前可把宠物状态发给我们，护理师会提前预留更合适的洗护时段。
                </p>
                <div className="address-card">
                  <div className="address-line">
                    <span className="address-icon" aria-hidden="true">
                      址
                    </span>
                    <div>
                      <strong>上海市浦东新区浦东南路 1969 号</strong>
                      <span>中锦滨江大厦 · 茸茸间宠物洗护</span>
                    </div>
                  </div>
                  <div className="address-line">
                    <span className="address-icon" aria-hidden="true">
                      达
                    </span>
                    <div>
                      <strong>建议导航至“中锦滨江大厦”</strong>
                      <span>到楼下后联系门店，工作人员会告诉你最近入口。</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="nearby-tags" aria-label="附近地标">
                <span>浦东南路</span>
                <span>宁阳路</span>
                <span>塘桥</span>
                <span>中锦滨江大厦</span>
              </div>
            </aside>
          </div>
        </section>

        <section className="booking" id="booking">
          <div className="wrap booking-box">
            <div>
              <h2>预约一次清爽洗护</h2>
              <p>留下宠物信息和期望时间，我们会尽快确认档期。紧急洗护可直接电话联系。</p>
              <div className="contact-lines">
                <span>电话：021-6688 0921</span>
                <span>地址：上海市浦东新区浦东南路 1969 号中锦滨江大厦</span>
                <span>营业：周二至周日 10:00-20:00</span>
              </div>
            </div>
            <BookingForm />
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-row">
          <span>© 2026 茸茸间宠物洗护店</span>
          <span>洗护前请确认疫苗状态，皮肤病或术后恢复期请先咨询医生。</span>
        </div>
      </footer>
    </>
  );
}
