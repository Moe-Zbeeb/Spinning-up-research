import matplotlib

matplotlib.use("svg")
import matplotlib.pyplot as plt

BLUE = "#444ce7"
INK = "#192038"
GRID = "#e5e8f3"
VIOLET = "#8049d7"
ORANGE = "#e86c09"
GREEN = "#10a37f"
GRAY = "#656c84"
SERIES = [BLUE, VIOLET, ORANGE, GREEN]


def setup():
    plt.rcParams.update({
        "svg.fonttype": "path",
        "svg.hashsalt": "spinning-up-research",
        "font.family": "sans-serif",
        "font.sans-serif": ["Inter", "Lato", "Helvetica Neue", "Helvetica", "Arial", "DejaVu Sans"],
        "mathtext.fontset": "cm",
        "axes.edgecolor": INK,
        "axes.labelcolor": INK,
        "xtick.color": INK,
        "ytick.color": INK,
        "text.color": INK,
        "font.size": 14,
        "legend.frameon": False,
        "legend.fontsize": 12,
    })


def tidy(ax, title=None, grid=True):
    if title:
        ax.set_title(title, fontsize=15, fontweight="bold", color="#000000", pad=10)
    if grid:
        ax.grid(True, color=GRID, lw=0.8)
        ax.set_axisbelow(True)
    ax.tick_params(length=3, width=0.8, labelsize=12)
    for spine in ax.spines.values():
        spine.set_linewidth(0.8)


def save(fig, path):
    fig.savefig(path, transparent=True, metadata={"Date": None}, bbox_inches="tight")
    plt.close(fig)
