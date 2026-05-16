import streamlit as st
import os

# ─── Page Config ────────────────────────────────────────
st.set_page_config(
    page_title="FoodRush 🍔",
    page_icon="🍔",
    layout="wide",
    initial_sidebar_state="collapsed"
)

# ─── Hide Streamlit default chrome ──────────────────────
st.markdown("""
<style>
    #MainMenu {visibility: hidden;}
    footer {visibility: hidden;}
    header {visibility: hidden;}
    .block-container {padding: 0 !important; max-width: 100% !important;}
    .stApp {background: #0f0e0d;}
</style>
""", unsafe_allow_html=True)

# ─── Load HTML, CSS, JS and combine ─────────────────────
base_dir = os.path.dirname(os.path.abspath(__file__))

def read_file(filename):
    path = os.path.join(base_dir, filename)
    if os.path.exists(path):
        with open(path, "r", encoding="utf-8") as f:
            return f.read()
    return ""

html_body = read_file("index.html")
css_content = read_file("styles.css")
js_content = read_file("app.js")

# Inject inline CSS and JS into the HTML
combined_html = html_body \
    .replace('<link rel="stylesheet" href="styles.css"/>', f'<style>{css_content}</style>') \
    .replace('<script src="app.js"></script>', f'<script>{js_content}</script>')

# ─── Render the app ─────────────────────────────────────
st.components.v1.html(combined_html, height=950, scrolling=True)