# -*- coding: utf-8 -*-
"""
리안헤어 원흥역점 (RIAHN HAIR WONHEUNG STATION)
완전 편집 가능한 네이티브 파워포인트 화면정의서 생성기 (.pptx)
- 캡처 이미지가 아닌 실제 PPT 도형, 텍스트 상자, 표(Table), 버튼 요소로 사이트의 전체 9개 페이지를 그대로 재현하여
  파워포인트에서 모든 문구·가격·디자이너·안내 텍스트를 자유롭게 클릭해 수정할 수 있습니다.
"""

import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

# RIAHN Hair Brand Palette (matching style.css / index.css)
C_BG = RGBColor(0xF7, 0xF3, 0xEE)          # #F7F3EE Warm Beige Background
C_BG_CARD = RGBColor(0xFD, 0xFB, 0xF8)     # #FDFBF8 Card Background
C_INK = RGBColor(0x3E, 0x36, 0x2E)         # #3E362E Primary Dark Brown Ink
C_INK_SOFT = RGBColor(0x7A, 0x6F, 0x63)    # #7A6F63 Secondary Muted Ink
C_ACCENT = RGBColor(0xA9, 0x84, 0x67)      # #A98467 Wood Accent
C_ACCENT_DARK = RGBColor(0x8C, 0x6B, 0x50) # #8C6B50 Dark Wood Accent
C_LINE = RGBColor(0xDD, 0xD3, 0xC4)        # #DDD3C4 Border Line
C_LINE_SOFT = RGBColor(0xEA, 0xE3, 0xD8)   # #EAE3D8 Soft Border Line
C_FOOTER = RGBColor(0x33, 0x2C, 0x25)      # #332C25 Footer Deep Espresso
C_HERO_DARK = RGBColor(0x2B, 0x23, 0x1D)   # Hero Overlay Dark
C_WHITE = RGBColor(0xFF, 0xFF, 0xFF)       # #FFFFFF White

FONT_KR = "맑은 고딕"

IMG_DIR = r"C:\Users\gram\Desktop\riahnhair-wonheung\public\images"

def img_path(rel_path):
    p = os.path.join(IMG_DIR, rel_path.replace("/", os.sep))
    return p if os.path.exists(p) else None

def set_font(run, size_pt, bold=False, color=C_INK, font_name=FONT_KR):
    run.font.name = font_name
    run.font.size = Pt(size_pt)
    run.font.bold = bold
    run.font.color.rgb = color

def add_rect(slide, left, top, width, height, fill_color=None, border_color=None, border_pt=0.75):
    shape = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(left), Inches(top), Inches(width), Inches(height))
    if fill_color is not None:
        shape.fill.solid()
        shape.fill.fore_color.rgb = fill_color
    else:
        shape.fill.background()
    if border_color is not None:
        shape.line.color.rgb = border_color
        shape.line.width = Pt(border_pt)
    else:
        shape.line.fill.background()
    return shape

def add_text(slide, left, top, width, height, text, size_pt=9.5, bold=False, color=C_INK,
             align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.TOP, font_name=FONT_KR, line_space_pt=2.5):
    tb = slide.shapes.add_textbox(Inches(left), Inches(top), Inches(width), Inches(height))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = valign
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = Pt(2)
    lines = str(text).split("\n")
    for idx, line in enumerate(lines):
        p = tf.paragraphs[0] if idx == 0 else tf.add_paragraph()
        p.alignment = align
        p.space_after = Pt(line_space_pt)
        r = p.add_run()
        r.text = line
        set_font(r, size_pt, bold=bold, color=color, font_name=font_name)
    return tb

def add_button(slide, left, top, width, height, label, fill_color=C_ACCENT, text_color=C_WHITE,
               border_color=None, size_pt=8.5, bold=True):
    btn = add_rect(slide, left, top, width, height, fill_color=fill_color, border_color=border_color, border_pt=1)
    add_text(slide, left, top, width, height, label, size_pt=size_pt, bold=bold, color=text_color,
             align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)
    return btn

def add_pic_safe(slide, rel_path, left, top, width, height):
    p = img_path(rel_path)
    if p:
        try:
            return slide.shapes.add_picture(p, Inches(left), Inches(top), width=Inches(width), height=Inches(height))
        except Exception:
            pass
    add_rect(slide, left, top, width, height, fill_color=C_LINE_SOFT, border_color=C_LINE)
    add_text(slide, left, top, width, height, f"[이미지: {rel_path}]", size_pt=8, color=C_INK_SOFT,
             align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)

def draw_header(slide, active_menu="홈"):
    """상단 공통 헤더 (로고 + 지점명 + GNB 10개 메뉴 + 언어 전환 버튼)"""
    add_rect(slide, 0, 0, 13.333, 0.52, fill_color=C_BG, border_color=C_LINE, border_pt=0.75)

    # Brand Logo + 원흥역점
    add_text(slide, 0.65, 0.06, 1.35, 0.40, "RIAHN", size_pt=14, bold=True, color=C_INK, valign=MSO_ANCHOR.MIDDLE)
    add_text(slide, 1.52, 0.08, 1.0, 0.38, "원흥역점", size_pt=9.5, bold=True, color=C_INK_SOFT, valign=MSO_ANCHOR.MIDDLE)

    # GNB Links
    menus = ["홈", "커트", "펌", "염색", "클리닉", "디자이너", "갤러리", "FAQ", "오시는길", "채용"]
    mx = 3.15
    for m in menus:
        is_act = (m == active_menu)
        w = 0.68 if len(m) <= 3 else 0.78
        add_text(slide, mx, 0.08, w, 0.36, m, size_pt=9, bold=is_act,
                 color=C_ACCENT_DARK if is_act else C_INK, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)
        if is_act:
            add_rect(slide, mx + 0.08, 0.43, w - 0.16, 0.03, fill_color=C_ACCENT)
        mx += w + 0.05

    # Language Switcher Pill
    lx = 11.15
    langs = [("KO", True), ("EN", False), ("JA", False), ("中文", False)]
    for code, on in langs:
        add_rect(slide, lx, 0.13, 0.36, 0.26, fill_color=C_ACCENT if on else C_BG_CARD, border_color=C_LINE, border_pt=0.5)
        add_text(slide, lx, 0.13, 0.36, 0.26, code, size_pt=7.5, bold=True,
                 color=C_WHITE if on else C_INK_SOFT, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)
        lx += 0.36

def draw_page_head(slide, eyebrow, title, desc, breadcrumb):
    """서브페이지 상단 타이틀 영역 (.page-head)"""
    add_rect(slide, 0, 0.52, 13.333, 1.05, fill_color=C_BG, border_color=C_LINE_SOFT, border_pt=0.75)
    add_text(slide, 1.0, 0.56, 11.333, 0.18, eyebrow, size_pt=8, bold=True, color=C_ACCENT, align=PP_ALIGN.CENTER)
    add_text(slide, 1.0, 0.73, 11.333, 0.34, title, size_pt=16, bold=True, color=C_INK, align=PP_ALIGN.CENTER)
    add_text(slide, 1.0, 1.06, 11.333, 0.24, desc, size_pt=8.8, color=C_INK_SOFT, align=PP_ALIGN.CENTER)
    add_text(slide, 1.0, 1.30, 11.333, 0.20, f"홈  /  {breadcrumb}", size_pt=7.8, color=C_INK_SOFT, align=PP_ALIGN.CENTER)

def draw_booking_banner_and_footer(slide, banner_y=5.62):
    """하단 예약 배너 (.booking-banner) + 푸터 (footer) + 우측 하단 플로팅 예약바 (.fixed-bar)"""
    # Booking Banner
    bh = 0.88
    add_rect(slide, 0, banner_y, 13.333, bh, fill_color=C_ACCENT)
    add_text(slide, 0.65, banner_y + 0.08, 7.5, 0.42,
             "방문 전 예약하시면 기다림 없이 바로 시술받으실 수 있습니다",
             size_pt=11.5, bold=True, color=C_WHITE, valign=MSO_ANCHOR.MIDDLE)
    add_text(slide, 0.65, banner_y + 0.48, 7.8, 0.28,
             "365일 연중무휴 · 영업시간 10:00 – 20:00 · 원흥역 1번출구 도보 3분",
             size_pt=8.5, color=RGBColor(0xF7, 0xF3, 0xEE), valign=MSO_ANCHOR.MIDDLE)

    add_button(slide, 8.65, banner_y + 0.22, 1.85, 0.42, "네이버 예약하기",
               fill_color=C_WHITE, text_color=C_ACCENT_DARK, size_pt=8.5)
    add_button(slide, 10.65, banner_y + 0.22, 2.0, 0.42, "전화 031-926-3129",
               fill_color=C_ACCENT, text_color=C_WHITE, border_color=C_WHITE, size_pt=8.5)

    # Footer
    fy = banner_y + bh
    fh = 7.5 - fy
    add_rect(slide, 0, fy, 13.333, fh, fill_color=C_FOOTER)
    add_text(slide, 0.65, fy + 0.06, 6.2, 0.24, "RIAHN HAIR 원흥역점", size_pt=10, bold=True, color=C_WHITE)
    add_text(slide, 0.65, fy + 0.30, 6.5, 0.42,
             "경기 고양시 덕양구 원흥 5로 25 센트럴푸르지오상가 B동 218,219호\n"
             "전화 031-926-3129 · 365일 연중무휴 · 영업시간 10:00 – 20:00 · 원흥역 1번출구 도보 3분",
             size_pt=7.5, color=RGBColor(0xD8, 0xD0, 0xC5), line_space_pt=1.5)
    add_text(slide, 0.65, fy + 0.72, 6.5, 0.22,
             "커트   |   펌   |   염색   |   클리닉   |   디자이너   |   갤러리   |   FAQ   |   오시는길",
             size_pt=7.2, color=RGBColor(0xB8, 0xAE, 0xA2))

    # Footer Right (네이버 플레이스 단독 + 사업자 정보)
    add_text(slide, 7.2, fy + 0.06, 5.48, 0.22, "네이버 플레이스",
             size_pt=8, bold=True, color=RGBColor(0xE5, 0xD3, 0xBE), align=PP_ALIGN.RIGHT)
    add_text(slide, 6.8, fy + 0.28, 5.88, 0.66,
             "상호: 리안헤어 원흥역점 · 대표: 김현이\n"
             "소재지: 경기 고양시 덕양구 원흥 5로 25 센트럴푸르지오상가 B동 218,219호\n"
             "사업자등록번호: 223-07-37623 · 전화 031-926-3129 · 이메일 gong_ju0902@naver.com\n"
             "© RIAHN Hair Wonheung Station. All rights reserved.",
             size_pt=7, color=RGBColor(0xA8, 0x9E, 0x93), align=PP_ALIGN.RIGHT, line_space_pt=1.2)

def add_price_table(slide, left, top, width, height, rows_data, col_widths):
    """편집 가능한 파워포인트 네이티브 가격표 (.price-table)"""
    r_cnt = len(rows_data)
    c_cnt = len(col_widths)
    t_shape = slide.shapes.add_table(r_cnt, c_cnt, Inches(left), Inches(top), Inches(width), Inches(height))
    table = t_shape.table
    for ci, w in enumerate(col_widths):
        table.columns[ci].width = Inches(w)

    for ri, row in enumerate(rows_data):
        is_head = (ri == 0)
        for ci, val in enumerate(row):
            cell = table.cell(ri, ci)
            cell.vertical_anchor = MSO_ANCHOR.MIDDLE
            cell.fill.solid()
            cell.fill.fore_color.rgb = C_LINE_SOFT if is_head else C_BG_CARD

            tf = cell.text_frame
            tf.word_wrap = True
            tf.margin_left = Pt(6)
            tf.margin_right = Pt(6)
            tf.margin_top = Pt(2)
            tf.margin_bottom = Pt(2)
            p = tf.paragraphs[0]
            p.alignment = PP_ALIGN.RIGHT if (ci == c_cnt - 1) else PP_ALIGN.LEFT
            r = p.add_run()
            r.text = str(val)
            if is_head:
                set_font(r, 8, bold=True, color=C_INK_SOFT)
            elif ci == 0:
                set_font(r, 8.2, bold=True, color=C_INK)
            elif ci == c_cnt - 1:
                set_font(r, 8.2, bold=True, color=C_ACCENT_DARK)
            else:
                set_font(r, 7.8, bold=False, color=C_INK_SOFT)
    return t_shape


def build_editable_riahn_ppt():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank = prs.slide_layouts[6]

    # =========================================================================
    # SLIDE 1: 1페이지 — 메인 홈 화면 (HOME)
    # =========================================================================
    s1 = prs.slides.add_slide(blank)
    add_rect(s1, 0, 0, 13.333, 7.5, fill_color=C_BG)
    draw_header(s1, "홈")

    # Hero Section
    add_rect(s1, 0, 0.52, 13.333, 2.05, fill_color=C_HERO_DARK)
    add_pic_safe(s1, "hero-poster.jpg", 0.0, 0.52, 3.8, 2.05)
    add_text(s1, 4.0, 0.65, 8.8, 0.20, "RIAHN HAIR WONHEUNG", size_pt=8.5, bold=True,
             color=RGBColor(0xE5, 0xD3, 0xBE), align=PP_ALIGN.CENTER)
    add_text(s1, 4.0, 0.85, 8.8, 0.65, "리안헤어 원흥역점\n원흥역 프리미엄 헤어살롱", size_pt=16, bold=True,
             color=C_WHITE, align=PP_ALIGN.CENTER, line_space_pt=2)
    add_text(s1, 4.0, 1.50, 8.8, 0.40,
             "25년 미용 전문 프랜차이즈 RIAHN. 1:1 모발·두피 진단으로 당신에게 최적화된 스타일을 제안합니다.",
             size_pt=8.8, color=RGBColor(0xE8, 0xE0, 0xD5), align=PP_ALIGN.CENTER)
    add_button(s1, 6.45, 1.98, 1.90, 0.38, "네이버 예약 (플레이스)", fill_color=C_ACCENT, text_color=C_WHITE, size_pt=8.5)
    add_button(s1, 8.50, 1.98, 1.55, 0.38, "시술 안내", fill_color=C_HERO_DARK, text_color=C_WHITE, border_color=C_WHITE, size_pt=8.5)

    # About Section (PDF Page 3 수정안 완벽 반영)
    add_rect(s1, 0.65, 2.66, 5.85, 1.42, fill_color=C_BG_CARD, border_color=C_LINE_SOFT)
    add_text(s1, 0.80, 2.70, 5.55, 0.18, "ABOUT", size_pt=7.5, bold=True, color=C_ACCENT)
    add_text(s1, 0.80, 2.88, 5.55, 0.28, "진단이 먼저인 미용실, 리안헤어 원흥역점입니다.", size_pt=11, bold=True, color=C_INK)
    add_text(s1, 0.80, 3.18, 5.55, 0.82,
             "원흥역 1번 출구 도보 3분 거리. 불필요한 시술 권유 없이 고객 한 분 한 분의 모질과 두상, 평소 손질 습관까지 세심하게 진단해 가장 어울리는 스타일을 설계합니다.\n"
             "섬세한 컷과 열펌,염색부터 밀본·아모스 프리미엄 케어까지 — 원흥·도래울·삼송·원당·화정·고양동 인근에서 오래도록 만족스러운 인생 머리를 찾으신다면 리안헤어 원흥역점을 찾아주세요.",
             size_pt=7.8, color=C_INK_SOFT, line_space_pt=2)

    # Services 4 Cards
    svcs = [
        ("CUT", "커트", "두상·모류·얼굴형 분석 후 손질 편한 커트", "18,000원부터"),
        ("PERM", "펌 · 매직", "뿌리펌부터 열펌·볼륨매직까지 맞춤 펌", "50,000원부터"),
        ("COLOR", "염색", "퍼스널 컬러 진단 염색과 새치 커버", "45,000원부터"),
        ("CLINIC", "클리닉 · 두피케어", "밀본·아모스 모발케어와 헤드스파", "50,000원부터"),
    ]
    sx = 6.68
    sw = 1.45
    for idx, (tag, tit, dsc, prc) in enumerate(svcs):
        cx = sx + idx * (sw + 0.07)
        add_rect(s1, cx, 2.66, sw, 1.42, fill_color=C_BG_CARD, border_color=C_LINE_SOFT)
        add_text(s1, cx + 0.08, 2.72, sw - 0.16, 0.18, tag, size_pt=7, bold=True, color=C_ACCENT_DARK)
        add_text(s1, cx + 0.08, 2.90, sw - 0.16, 0.24, tit, size_pt=9.5, bold=True, color=C_INK)
        add_text(s1, cx + 0.08, 3.16, sw - 0.16, 0.50, dsc, size_pt=7.2, color=C_INK_SOFT)
        add_text(s1, cx + 0.08, 3.74, sw - 0.16, 0.24, prc, size_pt=8, bold=True, color=C_ACCENT_DARK)

    # Designers Preview (PDF Page 10, 11, 12 반영)
    add_rect(s1, 0.65, 4.16, 12.03, 1.38, fill_color=C_BG_CARD, border_color=C_LINE_SOFT)
    add_text(s1, 0.80, 4.20, 11.7, 0.24,
             "DESIGNERS  |  디자이너 — 풍부한 경험의 디자이너들이 상담부터 마무리까지 1:1로 책임 시술합니다.",
             size_pt=9, bold=True, color=C_INK)
    des_list = [
        ("DIRECTOR", "공주 원장", "허쉬펌 · 그레이스펌 · 디자인 염색컬러 · 퍼스널 컨설팅전문"),
        ("VICE DIRECTOR", "매력 부원장", "퍼스널 염색 · 새치커버 · 남성컷 · 다운펌"),
        ("CHIEF DESIGNER", "서현 실장", "가르마펌 · 레이어드컷 · 아이롱펌"),
        ("DESIGNER", "윤빈 디자이너", "매직 · 볼륨매직 · 퍼스널케어"),
    ]
    dx = 0.80
    dw = 2.82
    for idx, (role, name, fld) in enumerate(des_list):
        cx = dx + idx * (dw + 0.14)
        add_rect(s1, cx, 4.48, dw, 0.96, fill_color=C_BG, border_color=C_LINE)
        add_text(s1, cx + 0.10, 4.52, dw - 0.20, 0.18, role, size_pt=7, bold=True, color=C_ACCENT_DARK)
        add_text(s1, cx + 0.10, 4.70, dw - 0.20, 0.26, name, size_pt=10, bold=True, color=C_INK)
        add_text(s1, cx + 0.10, 4.98, dw - 0.20, 0.40, fld, size_pt=7.5, color=C_INK_SOFT)

    draw_booking_banner_and_footer(s1)

    # =========================================================================
    # SLIDE 2: 커트 안내 (/cut/) — PDF Page 4 수정안 완벽 반영
    # =========================================================================
    s2 = prs.slides.add_slide(blank)
    add_rect(s2, 0, 0, 13.333, 7.5, fill_color=C_BG)
    draw_header(s2, "커트")
    draw_page_head(s2, "CUT", "커트 안내",
                   "원흥역에서 손질이 편한 커트를 찾으신다면 — 자르기 전에 두상과 모류부터 봅니다.", "커트")

    # Left Intro & Recommendation
    add_pic_safe(s2, "style-cut-1.jpg", 0.65, 1.68, 2.35, 1.75)
    add_text(s2, 3.12, 1.68, 3.15, 0.45,
             "얼굴형과 모질을 분석해\n집에서도 드라이만으로 완성되는 커트", size_pt=10.5, bold=True, color=C_INK)
    add_text(s2, 3.12, 2.16, 3.15, 1.25,
             "리안헤어 원흥역점의 커트는 이마 라인, 턱선, 모류와 모량을 입체적으로 분석하여 매일 아침 손질하기 쉬운 디자인을 완성합니다.\n"
             "남성컷, 여성 레이어드컷, 주니어컷, 앞머리컷, 다운펌컷까지 자라면서도 자연스러운 형태를 유지해 드립니다.",
             size_pt=7.8, color=C_INK_SOFT)

    add_rect(s2, 0.65, 3.52, 5.62, 1.95, fill_color=C_BG_CARD, border_color=C_LINE_SOFT)
    add_text(s2, 0.80, 3.58, 5.3, 0.24, "직급 별 차등 금액 및 커트 시술 안내", size_pt=9.5, bold=True, color=C_ACCENT_DARK)
    add_text(s2, 0.80, 3.86, 5.3, 1.55,
             "• 남성컷과 여성컷은 디자이너 기준 금액이며 직급 별 차등 금액 적용\n"
             "• 디자이너 기준 : 남성컷 20,000원 / 여성컷 23,000원\n"
             "• 실장, 부원장 : 남성컷 22,000원 / 여성컷 25,000원\n"
             "• 원장 : 남성컷 25,000원 / 여성컷 28,000원\n"
             "• 주니어컷(13세 이하) : 18,000원 / 앞머리컷 : 3,000원 / 다운펌컷 : 40,000원\n"
             "• 샴푸가 포함된 기본 가격이며 가벼운 스타일링이 함께 진행됩니다.",
             size_pt=8.2, color=C_INK, line_space_pt=3.5)

    # Right Editable Price Table
    cut_rows = [
        ["시술명", "시술 설명 및 직급별 안내", "가격 · 소요시간"],
        ["남성컷", "두상·모류 방향 분석 후 정돈된 맨즈 커트 (실장·부원장 22,000원 / 원장 25,000원)", "20,000원 (30분)"],
        ["여성컷", "얼굴형·모발 흐름에 맞춘 레이어드 커트 (실장·부원장 25,000원 / 원장 28,000원)", "23,000원 (40분)"],
        ["주니어컷", "13세 이하 주니어 전용 맞춤 커트", "18,000원 (30분)"],
        ["앞머리컷", "얼굴형과 옆라인에 맞춘 앞머리·사이드뱅 디자인 커트", "3,000원 (15분)"],
        ["다운펌컷", "옆머리 뜸 방지, 자연스럽게 정돈되는 사이드 다운펌 + 커트", "40,000원 (60분)"],
    ]
    add_price_table(s2, 6.45, 1.68, 6.23, 3.79, cut_rows, [1.35, 3.48, 1.40])
    draw_booking_banner_and_footer(s2)

    # =========================================================================
    # SLIDE 3: 펌 · 매직 안내 (/perm/) — PDF Page 5, 6 수정안 완벽 반영
    # =========================================================================
    s3 = prs.slides.add_slide(blank)
    add_rect(s3, 0, 0, 13.333, 7.5, fill_color=C_BG)
    draw_header(s3, "펌")
    draw_page_head(s3, "PERM & STRAIGHT", "펌 · 매직 안내",
                   "원흥역 미용실 리안헤어 — 1:1 모질·손상도 진단을 바탕으로 완성하는 맞춤 열펌·볼륨매직 가이드.", "펌 · 매직")

    # Left Intro & Discount Note
    add_pic_safe(s3, "style-perm-1.jpg", 0.65, 1.68, 2.2, 1.65)
    add_text(s3, 2.98, 1.68, 2.55, 0.45,
             "모발 손상을 최소화하는 정밀 열펌으로\n자연스러운 웨이브를 만듭니다.", size_pt=9.5, bold=True, color=C_INK)
    add_text(s3, 2.98, 2.16, 2.55, 1.18,
             "모질과 손상도, 시술 이력을 1:1로 진단한 후 맞춤 약제와 온도를 처방합니다.\n"
             "셋팅/디지털펌, 매직셋팅, 볼륨매직, 히피/젤리펌, 남성 디자인펌·특수펌·아이롱펌까지 완성합니다.",
             size_pt=7.5, color=C_INK_SOFT)

    add_rect(s3, 0.65, 3.42, 4.88, 2.05, fill_color=C_BG_CARD, border_color=C_LINE_SOFT)
    add_text(s3, 0.80, 3.48, 4.58, 0.24, "펌 · 매직 할인 및 기장 추가 안내", size_pt=9.5, bold=True, color=C_ACCENT_DARK)
    add_text(s3, 0.80, 3.76, 4.58, 1.62,
             "• 첫 방문 N-페이 결제 시 20% 할인 적용 가능합니다.\n"
             "• 기장 추가 안내 : [S-1만원, M- 2만원, L-3만원, LL-4만원 추가]\n"
             "• 앞머리/사이드뱅펌 (25,000원) : 열펌 변경 시 10,000원 추가\n"
             "• 추천 디자이너 :\n"
             "  - 가르마펌·아이롱펌 : 서현 실장\n"
             "  - 허쉬펌·그레이스펌 : 공주 원장\n"
             "  - 매직·볼륨매직 : 윤빈 디자이너",
             size_pt=8, color=C_INK, line_space_pt=3)

    # Right Editable 12-item Perm Price Table
    perm_rows = [
        ["시술명", "시술 내용", "가격"],
        ["뿌리펌", "처지는 정수리와 뿌리 볼륨을 살려주는 펌", "50,000원"],
        ["셋팅/디지털펌", "드라이만 해도 살아나는 탄력 있는 열펌 웨이브", "130,000원"],
        ["매직셋팅", "뿌리 매직 + 끝 셋팅 웨이브, 곱슬 정돈과 컬 동시 시술", "180,000원"],
        ["매직/볼륨매직", "곱슬기를 차분하게 펴고 볼륨을 살린 스트레이트", "140,000원"],
        ["히피/젤리펌", "뿌리부터 탄력 있고 입체적인 트렌디 웨이브 펌", "130,000원"],
        ["여성 디자인펌", "얼굴형과 모질에 맞춘 C컬·S컬·레이어드 일반 펌", "100,000원"],
        ["앞머리/사이드뱅펌", "앞머리·사이드 라인 볼륨 (열펌 변경 시 10,000원 추가)", "25,000원"],
        ["뿌리매직", "새로 자라난 곱슬 뿌리 부분을 깔끔하게 정돈", "80,000원"],
        ["꼬마디자인펌", "어린이·주니어 모발에 맞춘 순한 디자인 펌", "70,000원"],
        ["남성 디자인펌", "두상과 모류에 맞춘 쉐도우펌·애즈펌·가르마펌", "90,000원"],
        ["남성 특수펌", "스왈로펌·히피펌·트위스트 등 맨즈 스페셜 펌", "120,000원"],
        ["남성 열펌(아이롱/볼륨매직)", "말리기만 해도 형태가 잡히는 남성 아이롱펌·볼륨매직", "130,000원"],
    ]
    add_price_table(s3, 5.70, 1.64, 6.98, 3.86, perm_rows, [1.85, 3.93, 1.20])
    draw_booking_banner_and_footer(s3)

    # =========================================================================
    # SLIDE 4: 염색 안내 (/color/) — PDF Page 7 수정안 완벽 반영
    # =========================================================================
    s4 = prs.slides.add_slide(blank)
    add_rect(s4, 0, 0, 13.333, 7.5, fill_color=C_BG)
    draw_header(s4, "염색")
    draw_page_head(s4, "COLOR", "염색 안내",
                   "원흥역에서 염색 잘하는 곳을 찾으신다면 — 컬러보다 먼저 피부톤을 봅니다.", "염색")

    add_pic_safe(s4, "style-color-1.jpg", 0.65, 1.68, 2.35, 1.75)
    add_text(s4, 3.12, 1.68, 3.15, 0.45,
             "피부 톤에 어울리는 퍼스널 컬러 진단과\n모발 손상을 줄이는 프리미엄 염색", size_pt=10, bold=True, color=C_INK)
    add_text(s4, 3.12, 2.16, 3.15, 1.25,
             "고객님의 피부 톤, 눈동자 색, 라이프스타일을 고려한 맞춤 퍼스널 컬러를 제안합니다.\n"
             "패션컬러 전체염색, 톤다운·새치커버, 뿌리 컬러링, 디자인 컬러링, 탈색까지 선명한 컬러를 연출합니다.",
             size_pt=7.8, color=C_INK_SOFT)

    add_rect(s4, 0.65, 3.52, 5.62, 1.95, fill_color=C_BG_CARD, border_color=C_LINE_SOFT)
    add_text(s4, 0.80, 3.58, 5.3, 0.24, "염색 할인 및 기장 추가 안내", size_pt=9.5, bold=True, color=C_ACCENT_DARK)
    add_text(s4, 0.80, 3.86, 5.3, 1.55,
             "• 첫 방문 N-페이 결제 시 20% 할인 적용 가능합니다.\n"
             "• 기장 추가 안내 : [S-1만원, M- 2만원, L-3만원, LL-4만원 추가]\n"
             "• 28일 주기(4주) 뿌리염색 39,000원 균일가 이벤트 진행 중\n"
             "• 추천 디자이너 :\n"
             "  - 디자인 염색컬러 · 퍼스널 컨설팅 : 공주 원장\n"
             "  - 퍼스널 염색 · 새치커버 : 매력 부원장",
             size_pt=8.2, color=C_INK, line_space_pt=3.5)

    color_rows = [
        ["시술명", "시술 설명", "가격 · 소요시간"],
        ["패션컬러 전체염색", "피부톤 진단 기반 맞춤 퍼스널 컬러 전체 염색", "80,000원 (90분)"],
        ["톤다운, 새치커버 전체염색", "차분하고 깊이감 있는 톤다운 및 자연스러운 전체 새치커버", "60,000원 (90분)"],
        ["뿌리 새치커버", "자라난 뿌리 새치를 얼룩 없이 깔끔하게 커버하는 리터치", "45,000원 (60분)"],
        ["뿌리 패션 컬러링", "기존 밝은 모발 톤에 맞춰 자란 뿌리 부분을 자연스럽게 연결", "50,000원 (60분)"],
        ["디자인 컬러링", "옴브레·발레아쥬·하이라이트 등 입체적인 맞춤 컬러 디자인", "80,000원 (120분)"],
        ["뿌리탈색", "자라난 뿌리 부분 톤업 베이스 탈색", "70,000원 (60분)"],
        ["전체탈색", "밝은 톤·애쉬·파스텔 계열 염색을 위한 전체 베이스 탈색", "100,000원 (90분)"],
    ]
    add_price_table(s4, 6.45, 1.68, 6.23, 3.79, color_rows, [1.85, 2.98, 1.40])
    draw_booking_banner_and_footer(s4)

    # =========================================================================
    # SLIDE 5: 클리닉 · 두피케어 안내 (/clinic/) — PDF Page 8, 9 수정안 완벽 반영
    # =========================================================================
    s5 = prs.slides.add_slide(blank)
    add_rect(s5, 0, 0, 13.333, 7.5, fill_color=C_BG)
    draw_header(s5, "클리닉")
    draw_page_head(s5, "CLINIC & HEAD SPA", "클리닉 · 두피케어 안내",
                   "반복된 펌·염색으로 지친 모발과 두피 — 스타일 전에 건강부터 회복합니다.", "클리닉 · 두피케어")

    # Left Intro (PDF Page 8 전문 그대로 반영)
    add_pic_safe(s5, "style-clinic-1.jpg", 0.65, 1.68, 2.35, 1.85)
    add_text(s5, 3.12, 1.68, 3.35, 0.45,
             "반복된 시술로 지친 모발과 두피에\n깊은 영양과 휴식을 선사합니다.", size_pt=10.5, bold=True, color=C_INK)
    add_text(s5, 3.12, 2.18, 3.35, 1.40,
             "리안헤어 원흥역점은 1:1 정밀 두피·모발 진단을 바탕으로 밀본(MILBON) 클리닉과 아모스(AMOS) 클리닉 프로그램을 운영합니다.\n"
             "극손상모의 유수분 밸런스와 윤기를 되살리는 프리미엄 모발 클리닉은 물론, 두피 트러블과 탈모 예방을 돕는 두피 스케일링 케어까지 원흥역 인근에서 전문적인 관리를 원하시는 분들께 최적의 솔루션을 제공합니다.",
             size_pt=7.8, color=C_INK_SOFT, line_space_pt=2.5)

    add_rect(s5, 0.65, 3.65, 5.82, 1.80, fill_color=C_BG_CARD, border_color=C_LINE_SOFT)
    add_text(s5, 0.80, 3.72, 5.5, 0.24, "이런 분께 추천합니다", size_pt=9.5, bold=True, color=C_ACCENT_DARK)
    add_text(s5, 0.80, 4.00, 5.5, 1.38,
             "✓ 펌·염색 후 모발이 푸석하고 유수분 밸런스와 윤기가 부족하신 분 — 밀본·아모스 모발케어\n"
             "✓ 반복된 열펌·탈색으로 극손상된 모발에 집중 영양 공급이 필요하신 분 — 프리미엄 모발케어\n"
             "✓ 두피 트러블, 각질, 가려움 및 탈모 예방 관리가 필요하신 분 — 헤드스파·두피 스케일링\n"
             "✓ 펌·염색 시술 시 모발 손상을 최소화하고 컬과 컬러 유지력을 높이고 싶으신 분",
             size_pt=8, color=C_INK, line_space_pt=4)

    # Right Editable Clinic Price Table (PDF Page 9 반영)
    clinic_rows = [
        ["시술명", "시술 설명", "가격 · 소요시간"],
        ["모발케어", "1:1 모발 진단 기반 밀본(MILBON)·아모스(AMOS) 유수분 밸런스 및 윤기 회복 클리닉", "50,000원 (40분)"],
        ["프리미엄 모발케어", "극손상모의 내부 단백질 결합과 탄력·윤기를 집중 복원하는 밀본·아모스 프리미엄 클리닉", "80,000원 (60분)"],
        ["헤드스파", "정밀 두피 진단 + 두피 스케일링 딥 클렌징 + 두피 트러블·탈모 예방 릴렉싱 케어", "50,000원 (40분)"],
    ]
    add_price_table(s5, 6.65, 1.68, 6.03, 2.25, clinic_rows, [1.55, 3.18, 1.30])

    add_rect(s5, 6.65, 4.08, 6.03, 1.37, fill_color=C_BG_CARD, border_color=C_LINE_SOFT)
    add_text(s5, 6.80, 4.15, 5.7, 1.20,
             "· 모발 클리닉은 기장과 손상도에 따라 맞춤 단계별 시술이 적용됩니다.\n"
             "· 펌·염색과 함께 시술 시 모발 손상을 보호하고 시술 완성도를 높여줍니다.\n"
             "· 시술 소요 시간: 약 40분 ~ 1시간\n"
             "· 퍼스널케어 추천 디자이너: 윤빈 디자이너",
             size_pt=8, color=C_INK_SOFT, line_space_pt=3.5)

    draw_booking_banner_and_footer(s5)

    # =========================================================================
    # SLIDE 6: 디자이너 소개 (/designers/) — PDF Page 10, 11, 12 수정안 완벽 반영
    # =========================================================================
    s6 = prs.slides.add_slide(blank)
    add_rect(s6, 0, 0, 13.333, 7.5, fill_color=C_BG)
    draw_header(s6, "디자이너")
    draw_page_head(s6, "DESIGNERS", "디자이너",
                   "풍부한 경험의 디자이너들이 상담부터 마무리까지 1:1로 책임 시술합니다.", "디자이너 소개")

    # 4 Designer Cards on Left/Top
    d_cards = [
        ("DIRECTOR", "공주 원장", "허쉬펌 · 그레이스펌 · 디자인 염색컬러 · 퍼스널 컨설팅전문",
         "얼굴형과 피부톤, 모질을 입체적으로 진단하여 가장 잘 어울리는 퍼스널 헤어 컨설팅과 감각적인 펌·컬러를 완성합니다.", "designer-gongju.jpg"),
        ("VICE DIRECTOR", "매력 부원장", "퍼스널 염색 · 새치커버 · 남성컷 · 다운펌",
         "두상과 모류를 정확히 짚어내는 정교한 남성컷·다운펌과 피부톤을 화사하게 밝혀주는 퍼스널 염색·새치커버를 책임 시술합니다.", "designer-maeryeok.jpg"),
        ("CHIEF DESIGNER", "서현 실장", "가르마펌 · 레이어드컷 · 아이롱펌",
         "얼굴형과 모발 흐름을 먼저 읽는 레이어드컷 및 남성 가르마펌·아이롱펌 전문. 말리기만 해도 정돈되는 스타일을 완성합니다.", "designer-seohyun.jpg"),
        ("DESIGNER", "윤빈 디자이너", "매직 · 볼륨매직 · 퍼스널케어",
         "곱슬기와 부스스한 모발을 차분하고 윤기 있게 정돈하는 매직·볼륨매직과 모발 상태별 1:1 맞춤 퍼스널케어를 제안합니다.", "designer-yunbin.jpg"),
    ]
    for idx, (role, name, field, desc, img_file) in enumerate(d_cards):
        r = idx // 2
        c = idx % 2
        cx = 0.65 + c * 3.45
        cy = 1.66 + r * 1.92
        add_rect(s6, cx, cy, 3.30, 1.82, fill_color=C_BG_CARD, border_color=C_LINE_SOFT)
        add_pic_safe(s6, img_file, cx + 0.10, cy + 0.12, 1.05, 1.58)
        add_text(s6, cx + 1.22, cy + 0.12, 1.98, 0.18, role, size_pt=7, bold=True, color=C_ACCENT_DARK)
        add_text(s6, cx + 1.22, cy + 0.30, 1.98, 0.26, name, size_pt=10.5, bold=True, color=C_INK)
        add_text(s6, cx + 1.22, cy + 0.58, 1.98, 0.42, field, size_pt=7.5, bold=True, color=C_ACCENT_DARK)
        add_text(s6, cx + 1.22, cy + 1.02, 1.98, 0.72, desc, size_pt=7, color=C_INK_SOFT, line_space_pt=1.5)

    # Right Table: 시술별 추천 디자이너 (PDF Page 12 완벽 반영)
    add_text(s6, 7.60, 1.66, 5.08, 0.20, "GUIDE", size_pt=7.5, bold=True, color=C_ACCENT, align=PP_ALIGN.CENTER)
    add_text(s6, 7.60, 1.86, 5.08, 0.32, "시술별 추천 디자이너", size_pt=13, bold=True, color=C_INK, align=PP_ALIGN.CENTER)

    guide_rows = [
        ["원하시는 시술", "추천 디자이너"],
        ["가르마펌 · 레이어드컷 · 아이롱펌", "서현 실장"],
        ["허쉬펌 · 그레이스펌 · 디자인 염색컬러 · 퍼스널 컨설팅전문", "공주 원장"],
        ["퍼스널 염색 · 새치커버 · 남성컷 · 다운펌", "매력 부원장"],
        ["매직과 볼륨매직 · 퍼스널케어", "윤빈 디자이너"],
    ]
    add_price_table(s6, 7.60, 2.26, 5.08, 3.12, guide_rows, [3.68, 1.40])
    draw_booking_banner_and_footer(s6)

    # =========================================================================
    # SLIDE 7: 시술 갤러리 (/gallery/) — PDF Page 13, 14 수정안 완벽 반영
    # =========================================================================
    s7 = prs.slides.add_slide(blank)
    add_rect(s7, 0, 0, 13.333, 7.5, fill_color=C_BG)
    draw_header(s7, "갤러리")
    draw_page_head(s7, "GALLERY", "시술 갤러리",
                   "리안헤어 원흥역점의 시술 결과와 매장 공간입니다. 최신 스타일과 후기는 네이버 플레이스에서 확인하실 수 있습니다.", "갤러리")

    gal_items = [
        ("style-cut-1.jpg", "커트 (레이어드컷)"),
        ("style-perm-1.jpg", "펌 (열펌·웨이브)"),
        ("style-perm-2.jpg", "펌 (디자인펌)"),
        ("style-color-1.jpg", "염색 (퍼스널 컬러)"),
        ("style-color-2.jpg", "염색 (디자인 컬러링)"),
        ("style-women-1.jpg", "여성 스타일"),
        ("store-main.jpg", "매장 대표 전경"),
        ("store-1.jpg", "매장 외관"),
        ("store-2.jpg", "매장 내부 시술 공간"),
        ("store-3.jpg", "매장 내부 인테리어"),
    ]
    gw = 2.28
    gh = 1.18
    for idx, (img_f, cap) in enumerate(gal_items):
        r = idx // 5
        c = idx % 5
        gx = 0.65 + c * (gw + 0.15)
        gy = 1.66 + r * (gh + 0.36)
        add_rect(s7, gx, gy, gw, gh + 0.26, fill_color=C_BG_CARD, border_color=C_LINE_SOFT)
        add_pic_safe(s7, img_f, gx + 0.05, gy + 0.05, gw - 0.10, gh - 0.08)
        add_text(s7, gx + 0.06, gy + gh, gw - 0.12, 0.22, cap, size_pt=7.8, bold=True, color=C_INK_SOFT, align=PP_ALIGN.CENTER)

    # PDF Page 14: 네이버 플레이스 리뷰 버튼만 단독 배치 (인스타그램, 유튜브 버튼 제거)
    add_button(s7, 5.42, 4.88, 2.50, 0.42, "네이버 플레이스 리뷰",
               fill_color=C_BG_CARD, text_color=C_INK, border_color=C_ACCENT, size_pt=9)
    add_text(s7, 1.0, 5.32, 11.333, 0.22,
             "※ 마음에 드는 스타일이 있으셨다면 캡처해서 상담 때 보여주세요. 모발 상태에 맞게 1:1로 구현해 드립니다.",
             size_pt=8, color=C_INK_SOFT, align=PP_ALIGN.CENTER)

    draw_booking_banner_and_footer(s7)

    # =========================================================================
    # SLIDE 8: 자주 묻는 질문 (/faq/) — PDF Page 21 ~ 27 수정안 완벽 반영
    # =========================================================================
    s8 = prs.slides.add_slide(blank)
    add_rect(s8, 0, 0, 13.333, 7.5, fill_color=C_BG)
    draw_header(s8, "FAQ")
    draw_page_head(s8, "FAQ", "자주 묻는 질문",
                   "궁금하신 점이 더 있으시면 전화 031-926-3129 또는 네이버 플레이스 문의로 편하게 물어봐 주세요.", "자주 묻는 질문")

    faqs_data = [
        ("Q. 첫 방문인데 어떤 디자이너를 선택해야 하나요?",
         "가르마펌, 레이어드컷은 서현 실장 / 허쉬펌, 그레이스펌, 디자인 염색컬러는 공주 원장 / 퍼스널 염색은 매력 부원장 / 매직과 볼륨매직은 윤빈 디자이너를 추천드립니다."),
        ("Q. 진행 중인 할인이 있나요?",
         "첫 방문 고객 한정 네이버예약+네이버페이+포토리뷰 작성 시 20%할인 적용됩니다. 28일 주기(4주) 뿌리염색 39,000원 균일가 이벤트 진행 중이며, 이벤트 프로모션은 네이버플레이스 소식에서 확인 가능합니다. 할인은 중복적용 되지 않습니다."),
        ("Q. 염색·펌을 반복해서 머리가 많이 상했는데 매직이 가능한가요?",
         "모발 손상도를 먼저 정밀하게 진단한 후 시술 가능 여부를 결정합니다. 손상이 심한 경우 밀본·아모스 영양 클리닉을 병행하여 모발을 보호하거나, 커트 및 집중 케어로 모발 컨디션을 먼저 회복한 뒤 안전하게 시술하는 것을 권장 드리며, 무리한 시술은 절대 권해드리지 않습니다."),
        ("Q. 주차가 가능한가요?",
         "센트럴 푸르지오 상가 주차장에 주차가 가능하며, 최대 무료 주차 5시간을 지원해드립니다. 지하1층 주차장에서 B동 주차장을 이용하시면 엘리베이터로 편하게 매장으로 이동하실 수 있습니다. 주차 정산을 방문 시 데스크에 말씀 해주세요."),
        ("Q. 새치 염색은 얼마나 자주 해야 하나요?",
         "보통 4~6주 간격을 권장합니다. 뿌리염색으로 유지하시면 모발 손상을 줄이면서 자연스럽게 관리하실 수 있습니다."),
        ("Q. 학생·어린이 커트도 가능한가요?",
         "가능합니다. 13세 이하 주니어컷은 18,000원입니다. 혼자 앉기 어려운 어린 아기의 경우 보호자분께서 안고 커트를 진행할 수 있으며, 혼자 앉을 수 있는 개월 수의 아이라면 바른 자세와 안전을 위해 단독 착석을 권장해 드립니다. 다만, 아이를 무리하게 붙잡거나 심하게 울고 힘들어하는 상태에서 커트를 강행하면 미용실에 대한 트라우마가 생겨 이후 방문이 어려워질 수 있습니다. 아이의 정서와 안전을 최우선으로 생각하기에, 담당 디자이너의 판단하에 시술이 중단될 수 있는 점 너그러운 양해 부탁드립니다."),
        ("Q. 네이버 계정 없이도 예약할 수 있나요?",
         "네. 매장으로 직접 전화 주시면 예약이 가능합니다. 매장 전화 예약 번호 [031-926-3129]"),
        ("Q. 예약 없이 방문해도 되나요? / 시술 시간은 얼마나 걸리나요?",
         "예약 없이도 가능하지만 대기 시간이 길어질 수 있어 네이버 예약을 권장합니다. 커트 30~40분, 염색 60~90분, 일반 펌 90~120분, 열펌·매직 150~210분 정도 소요됩니다."),
    ]
    fw = 5.92
    for idx, (q_txt, a_txt) in enumerate(faqs_data):
        r = idx // 2
        c = idx % 2
        fx = 0.65 + c * (fw + 0.19)
        fy = 1.64 + r * 0.98
        add_rect(s8, fx, fy, fw, 0.92, fill_color=C_BG_CARD, border_color=C_LINE_SOFT)
        add_text(s8, fx + 0.10, fy + 0.04, fw - 0.20, 0.24, q_txt, size_pt=8.2, bold=True, color=C_ACCENT_DARK)
        add_text(s8, fx + 0.10, fy + 0.28, fw - 0.20, 0.60, a_txt, size_pt=7.0, color=C_INK_SOFT, line_space_pt=1.2)

    draw_booking_banner_and_footer(s8)

    # =========================================================================
    # SLIDE 9: 오시는 길 (/location/) — PDF Page 17, 18 수정안 완벽 반영
    # =========================================================================
    s9 = prs.slides.add_slide(blank)
    add_rect(s9, 0, 0, 13.333, 7.5, fill_color=C_BG)
    draw_header(s9, "오시는길")
    draw_page_head(s9, "LOCATION", "오시는 길",
                   "3호선 원흥역 1번 출구 도보 3분, 센트럴푸르지오 상가 B동 218,219호입니다.", "오시는 길")

    # Left Map Frame & Navigation Buttons
    add_rect(s9, 0.65, 1.68, 5.80, 2.75, fill_color=C_BG_CARD, border_color=C_LINE)
    add_rect(s9, 0.75, 1.78, 5.60, 2.15, fill_color=RGBColor(0xE9, 0xE4, 0xDC), border_color=C_LINE_SOFT)
    add_text(s9, 0.75, 2.55, 5.60, 0.60,
             "📍 리안헤어 원흥역점 위치 지도 (Google / Naver Map)\n경기 고양시 덕양구 원흥 5로 25 센트럴푸르지오 상가 B동 218,219호",
             size_pt=9, bold=True, color=C_INK, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)
    add_text(s9, 0.85, 4.02, 4.2, 0.30, "리안헤어 원흥역점  |  원흥 센트럴푸르지오 상가 B동 2층", size_pt=8, bold=True, color=C_INK)
    add_text(s9, 5.20, 4.02, 1.15, 0.30, "길찾기 →", size_pt=8, bold=True, color=C_ACCENT_DARK, align=PP_ALIGN.RIGHT)

    add_button(s9, 0.65, 4.52, 1.86, 0.38, "네이버지도 길찾기", fill_color=C_BG_CARD, text_color=C_INK, border_color=C_LINE, size_pt=8)
    add_button(s9, 2.62, 4.52, 1.86, 0.38, "카카오맵 길찾기", fill_color=C_BG_CARD, text_color=C_INK, border_color=C_LINE, size_pt=8)
    add_button(s9, 4.59, 4.52, 1.86, 0.38, "구글맵 Google Maps", fill_color=C_BG_CARD, text_color=C_INK, border_color=C_LINE, size_pt=8)

    # Right Location Info Table (PDF Page 17, 18 완벽 반영)
    loc_rows = [
        ["항목", "상세 안내"],
        ["주소", "경기 고양시 덕양구 원흥 5로 25 센트럴푸르지오 상가 B동 218,219호"],
        ["전화", "031-926-3129"],
        ["지하철", "3호선 원흥역 1번 출구 도보 3분"],
        ["주차 안내", "상가 주차장 이용 가능 (무료주차 최대 5시간 지원)\n· 지하 주차장: 왼쪽 끝 B동 엘리베이터 이용\n· 지상주차장: 3번 게이트(중앙광장)로 나온 뒤 왼쪽 코너를 지나 상가 입구(아케이드) 엘리베이터 이용"],
        ["영업시간", "365일 연중무휴 · 매일 10:00 – 20:00 (월~일 동일)"],
    ]
    add_price_table(s9, 6.65, 1.68, 6.03, 3.25, loc_rows, [1.25, 4.78])

    draw_booking_banner_and_footer(s9)

    # =========================================================================
    # SLIDE 10: 인재채용 (/recruit/) — PDF Page 15, 16 수정안 완벽 반영
    # =========================================================================
    s10 = prs.slides.add_slide(blank)
    add_rect(s10, 0, 0, 13.333, 7.5, fill_color=C_BG)
    draw_header(s10, "채용")
    draw_page_head(s10, "RECRUIT", "리안헤어 원흥역점 인재채용",
                   "2,000명 이상의 디자이너가 선택한 브랜드에서, 함께 성장할 분을 찾습니다.", "인재채용")

    # Left: Recruitment Positions Table
    rec_rows = [
        ["모집 부문", "자격요건 · 근무조건", "급여 · 복지 · 교육"],
        ["디자이너\n(DESIGNER)", "성별·나이·경력 무관\n10:00~20:00 (주 4일/5일 협의 가능)", "입사수당 230~250만원 (면접 후 결정)\n4대보험, 퇴직금, 경조사/장기근속 휴가, 본사·인플루언서·SNS 교육"],
        ["파트너\n(PARTNER)", "성별·나이·경력 무관\n10:00~20:00 (주 4일/5일 협의 가능)", "급여 220만~240만원\n디자이너와 동일 복지 및 LEVEL 1~5 단계별 성장 교육 지원"],
    ]
    add_price_table(s10, 0.65, 1.68, 6.80, 1.85, rec_rows, [1.30, 2.55, 2.95])

    # Workplace Photos (PDF Page 15)
    add_text(s10, 0.65, 3.62, 6.80, 0.24,
             "WORKPLACE  |  근무 환경 — 원흥역 1번 출구 도보 3분, 센트럴푸르지오 상가 B동 218,219호",
             size_pt=8.5, bold=True, color=C_ACCENT_DARK)
    add_pic_safe(s10, "store-1.jpg", 0.65, 3.90, 2.18, 1.50)
    add_pic_safe(s10, "store-2.jpg", 2.96, 3.90, 2.18, 1.50)
    add_pic_safe(s10, "store-3.jpg", 5.27, 3.90, 2.18, 1.50)

    # Right: Apply Box & Address (PDF Page 15, 16)
    add_rect(s10, 7.65, 1.68, 5.03, 3.72, fill_color=C_BG_CARD, border_color=C_LINE)
    add_text(s10, 7.85, 1.80, 4.63, 0.20, "APPLY", size_pt=8, bold=True, color=C_ACCENT, align=PP_ALIGN.CENTER)
    add_text(s10, 7.85, 2.00, 4.63, 0.34, "지원 방법", size_pt=14, bold=True, color=C_INK, align=PP_ALIGN.CENTER)
    add_text(s10, 7.85, 2.36, 4.63, 0.24, "전화 또는 방문 문의로 상시 지원 가능합니다.", size_pt=8.5, color=C_INK_SOFT, align=PP_ALIGN.CENTER)

    add_rect(s10, 8.15, 2.70, 4.03, 1.15, fill_color=C_BG, border_color=C_LINE)
    add_text(s10, 8.15, 2.78, 4.03, 0.22, "채용담당자 번호", size_pt=8, bold=True, color=C_INK_SOFT, align=PP_ALIGN.CENTER)
    add_text(s10, 8.15, 3.02, 4.03, 0.42, "031-926-3129", size_pt=18, bold=True, color=C_ACCENT_DARK, align=PP_ALIGN.CENTER)
    add_text(s10, 8.15, 3.50, 4.03, 0.24, "준비서류: 간단한 이력서 또는 프로필", size_pt=8, color=C_INK_SOFT, align=PP_ALIGN.CENTER)

    add_button(s10, 8.95, 4.00, 2.43, 0.42, "전화 지원하기 (031-926-3129)", fill_color=C_ACCENT_DARK, text_color=C_WHITE, size_pt=9)

    add_text(s10, 7.85, 4.58, 4.63, 0.72,
             "근무지는 경기 고양시 덕양구 원흥 5로 25 센트럴푸르지오 상가 B동 218,219호입니다.\n"
             "자세한 교통·주차 안내는 [오시는 길](/location/)에서 확인하실 수 있습니다.",
             size_pt=8, color=C_INK_SOFT, align=PP_ALIGN.CENTER, line_space_pt=2)

    draw_booking_banner_and_footer(s10)

    out_paths = [
        r"C:\Users\gram\Desktop\리안헤어_원흥역점_화면정의서.pptx",
        r"C:\Users\gram\Desktop\riahnhair-wonheung\리안헤어_원흥역점_화면정의서.pptx",
    ]
    for path in out_paths:
        prs.save(path)
        print(f"Saved Editable Native Screen PPTX: {path} ({os.path.getsize(path)} bytes)")

if __name__ == "__main__":
    build_editable_riahn_ppt()
