import React, { useEffect } from 'react';
import { assetUrl, PHONE_DISPLAY, PHONE_HREF } from '../data/siteData';

export default function RecruitPage({ onNavigate }) {
  useEffect(() => {
    document.title = '인재채용 | 리안헤어 원흥역점 디자이너·파트너 모집';
  }, []);

  const handleNav = (e, path) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <main>
      <div className="page-head">
        <div className="wrap">
          <div className="eyebrow">Recruit</div>
          <h1>리안헤어 원흥역점 인재채용</h1>
          <p>
            2,000명 이상의 디자이너가 선택한 브랜드에서, 함께 성장할 분을
            찾습니다.
          </p>
          <nav className="breadcrumb" aria-label="현재 위치">
            <a href="/" onClick={(e) => handleNav(e, '/')}>
              홈
            </a>
            <span className="sep">/</span>
            <span>인재채용</span>
          </nav>
        </div>
      </div>

      {/* Why RIAHN */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Why RIAHN</div>
            <h2>왜 리안헤어인가</h2>
            <p>혼자 버티는 미용이 아니라, 본사가 함께 밀어주는 성장입니다.</p>
          </div>
          <div className="card-grid cols-3">
            <article className="card recruit-benefit">
              <div className="card-body">
                <div className="step">01</div>
                <h3>유명 인플루언서 초청 교육</h3>
                <p>현장에서 바로 통하는 트렌드 기술을 본사가 직접 연결합니다.</p>
              </div>
            </article>
            <article className="card recruit-benefit">
              <div className="card-body">
                <div className="step">02</div>
                <h3>미용업 특화 SNS 교육</h3>
                <p>
                  네이버·인스타그램 운영과 촬영 기법까지 실무 중심으로 배웁니다.
                </p>
              </div>
            </article>
            <article className="card recruit-benefit">
              <div className="card-body">
                <div className="step">03</div>
                <h3>복지 지원</h3>
                <p>해외여행, 휴양시설, 상조서비스를 본사 차원에서 지원합니다.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Positions */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Positions</div>
            <h2>모집 부문</h2>
            <p>성별·나이·경력 무관으로 지원하실 수 있습니다.</p>
          </div>

          <div className="recruit-post">
            <div className="recruit-post-title">
              <h3>디자이너</h3>
              <span>DESIGNER</span>
            </div>
            <table className="price-table recruit-table">
              <thead>
                <tr>
                  <th>항목</th>
                  <th>내용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>자격요건</td>
                  <td>성별 무관 / 나이 무관 / 경력 무관</td>
                </tr>
                <tr>
                  <td>근무시간</td>
                  <td>10:00 ~ 20:00 (근무시간 및 조 협의 가능)</td>
                </tr>
                <tr>
                  <td>근무일</td>
                  <td>주 4일 또는 주 5일 (협의 가능)</td>
                </tr>
                <tr>
                  <td>급여</td>
                  <td>입사수당 230~250만원 (면접 후 결정)</td>
                </tr>
                <tr>
                  <td>복지</td>
                  <td>
                    4대보험, 퇴직금, 경조사 휴가, 장기근속자 휴가 지원, 가족 할인
                  </td>
                </tr>
                <tr>
                  <td>교육</td>
                  <td>본사 교육 및 내·외부 교육</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="recruit-post">
            <div className="recruit-post-title">
              <h3>파트너</h3>
              <span>PARTNER</span>
            </div>
            <table className="price-table recruit-table">
              <thead>
                <tr>
                  <th>항목</th>
                  <th>내용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>자격요건</td>
                  <td>성별 무관 / 나이 무관 / 경력 무관</td>
                </tr>
                <tr>
                  <td>근무시간</td>
                  <td>10:00 ~ 20:00 (근무시간 및 조 협의 가능)</td>
                </tr>
                <tr>
                  <td>근무일</td>
                  <td>주 4일 또는 주 5일 (협의 가능)</td>
                </tr>
                <tr>
                  <td>급여</td>
                  <td>220만~240만원</td>
                </tr>
                <tr>
                  <td>복지</td>
                  <td>
                    4대보험, 퇴직금, 경조사 휴가, 장기근속자 휴가 지원, 가족 할인
                  </td>
                </tr>
                <tr>
                  <td>교육</td>
                  <td>본사 교육 및 내·외부 교육</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Education & Who We Want */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap recruit-box">
          <div className="sec-head">
            <div className="eyebrow">Education</div>
            <h2>교육 시스템</h2>
          </div>
          <p className="recruit-lead">
            리안헤어는 LEVEL 1~5 단계별 자격 시스템으로 성장 경로를 제공합니다.
          </p>
          <div className="recommend-box">
            <h3>제공되는 교육</h3>
            <ul>
              <li>해외 기술 연수 및 해외 유명 강사 초청 세미나</li>
              <li>유명 인플루언서 초청 트렌드 교육</li>
              <li>네이버·인스타그램 온라인 마케팅 교육</li>
              <li>헤어스타일 촬영 기법 교육</li>
            </ul>
          </div>

          <div className="sec-head" style={{ marginTop: '56px' }}>
            <div className="eyebrow">Who We Want</div>
            <h2>이런 분을 찾습니다</h2>
          </div>
          <div className="recommend-box">
            <h3>인재상</h3>
            <ul>
              <li>배우려는 열정을 지닌 분</li>
              <li>고객 응대에 진심인 분</li>
              <li>팀워크의 가치를 아는 분</li>
              <li>미용을 오래 하고 싶은 분</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Workplace (PDF Page 15, 16) */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Workplace</div>
            <h2>근무 환경</h2>
            <p>
              3호선 원흥역 1번 출구 도보 3분, 센트럴푸르지오 상가 B동 218,219호입니다.
            </p>
          </div>
          <div className="service-photos">
            <img
              src={assetUrl('/images/store-1.jpg')}
              alt="리안헤어 원흥역점 매장 외관"
              width="800"
              height="600"
              loading="lazy"
            />
            <img
              src={assetUrl('/images/store-2.jpg')}
              alt="리안헤어 원흥역점 매장 내부 시술 공간"
              width="800"
              height="600"
              loading="lazy"
            />
            <img
              src={assetUrl('/images/store-3.jpg')}
              alt="리안헤어 원흥역점 매장 내부 인테리어"
              width="800"
              height="600"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Apply (PDF Page 15: 채용담당자 번호 031-926-3129) */}
      <div className="service-cta">
        <div className="wrap">
          <div className="sec-head" style={{ marginBottom: '18px' }}>
            <div className="eyebrow">Apply</div>
            <h2>지원 방법</h2>
            <p>전화 또는 방문 문의로 상시 지원 가능합니다.</p>
          </div>

          <div className="recruit-contact">
            <div className="label">채용담당</div>
            <a className="tel" href={PHONE_HREF}>
              {PHONE_DISPLAY}
            </a>
            <div className="doc">준비서류: 간단한 이력서 또는 프로필</div>
          </div>

          <div className="recruit-cta-btns">
            <a className="btn btn-recruit" href={PHONE_HREF}>
              전화 지원하기
            </a>
          </div>
        </div>
      </div>

      {/* PDF Page 16: 근무지 주소 및 오시는 길 링크 수정 */}
      <div className="recruit-loc">
        근무지는 경기 고양시 덕양구 원흥 5로 25 센트럴푸르지오 상가 B동 218,219호입니다.
        자세한 교통·주차 안내는{' '}
        <a href="/location/" onClick={(e) => handleNav(e, '/location/')}>
          오시는 길
        </a>
        에서 확인하실 수 있습니다.
      </div>
    </main>
  );
}
