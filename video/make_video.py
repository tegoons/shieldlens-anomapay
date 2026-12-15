from PIL import Image, ImageDraw, ImageFont
import os, textwrap

W, H = 1280, 720
BG = (11, 14, 20); ACCENT = (240, 185, 11); TEAL = (45, 212, 191); TEXT = (232, 236, 244); MUTED = (154, 166, 189)
FONT = "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf"
FONT_R = "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf"
os.makedirs("frames", exist_ok=True)

def font(sz, bold=True):
    return ImageFont.truetype(FONT if bold else FONT_R, sz)

def slide(i, kicker, title, lines, accent=ACCENT):
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, W, 10], fill=accent)
    d.text((80, 90), kicker, font=font(28), fill=accent)
    y = 150
    for part in textwrap.wrap(title, 30):
        d.text((80, y), part, font=font(58), fill=TEXT); y += 72
    y += 30
    for line in lines:
        for part in textwrap.wrap(line, 52):
            d.text((80, y), part, font=font(32, False), fill=MUTED); y += 44
        y += 14
    d.text((80, H - 70), "ShieldLens · AnomaPay track · BNB Chain Privacy Hackathon", font=font(24, False), fill=MUTED)
    img.save(f"frames/{i:02d}.png")

slide(0, "SHIELDLENS", "Every public payment is a postcard.",
      ["Pay rent on a public chain and you also publish your salary wallet, your balance, and who you pay — forever."])
slide(1, "THE PROBLEM", "Users can't fix exposure they can't see.",
      ["Block explorers show sender, receiver, amount and full history to anyone. Most people learn this too late."])
slide(2, "THE IDEA", "See your payment through a stranger's eyes.",
      ["ShieldLens flips between a public ERC-20 transfer and an AnomaPay shielded transfer — same payment, two realities."])
slide(3, "HANDS-ON", "Mint. Transfer. Burn. Feel the difference.",
      ["A working shielded-pool simulator: shield 300, send 120 privately, watch the change-back — public view vs private view at every step."], TEAL)
slide(4, "REAL LIFE", "Payroll without the glass payslip.",
      ["Public payroll exposes every salary to coworkers and competitors. Shielded payroll exposes none — only the aggregate pool total stays public."], TEAL)
slide(5, "TRY IT", "Onchain privacy, made easy to understand.",
      ["Live demo: tegoons.github.io/shieldlens-anomapay",
       "Code: github.com/tegoons/shieldlens-anomapay",
       "Educational simulator — no wallet, no real funds. Built by @tegoons."])
print("6 frames written")
