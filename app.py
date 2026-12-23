"""Kıllı Matcha: site/ klasöründeki sayfayı tek HTML'e gömüp Streamlit'te tam ekran gösterir."""
import base64
import mimetypes
import re
from pathlib import Path

import streamlit as st

SITE = Path(__file__).parent / "site"


def _veri(yol: str) -> str:
    dosya = SITE / yol
    tur = "font/woff2" if dosya.suffix == ".woff2" else mimetypes.guess_type(dosya.name)[0]
    return f"data:{tur};base64,{base64.b64encode(dosya.read_bytes()).decode()}"


def sayfa() -> str:
    html = (SITE / "index.html").read_text("utf-8")
    css = (SITE / "style.css").read_text("utf-8")
    css = re.sub(r"url\((font/[^)]+)\)", lambda m: f"url({_veri(m[1])})", css)
    html = html.replace('<link rel="stylesheet" href="style.css">', f"<style>{css}</style>")
    html = re.sub(r'src="(img/[^"]+)"', lambda m: f'src="{_veri(m[1])}"', html)
    return re.sub(
        r'<script src="(js/[^"]+)"></script>',
        lambda m: "<script>" + (SITE / m[1]).read_text("utf-8") + "</script>",
        html,
    )


@st.cache_resource
def _onbellek() -> str:
    return sayfa()


def main() -> None:
    st.set_page_config(page_title="Kıllı Matcha", layout="wide", initial_sidebar_state="collapsed")
    st.markdown(
        """<style>
        header[data-testid="stHeader"], footer, [data-testid="stToolbar"], [data-testid="stDecoration"] {display:none !important}
        .stApp {background:#1B1733; overflow:hidden}
        .block-container, [data-testid="stMainBlockContainer"] {padding:0 !important; max-width:none !important}
        iframe {position:fixed !important; inset:0; width:100vw !important; height:100vh !important; height:100dvh !important; border:0; z-index:10}
        </style>""",
        unsafe_allow_html=True,
    )
    if hasattr(st, "iframe"):  # yeni sürümler
        st.iframe(_onbellek(), height=800)
    else:  # eski sürümler
        import streamlit.components.v1 as components

        components.html(_onbellek(), height=800, scrolling=True)


if __name__ == "__main__":
    main()
