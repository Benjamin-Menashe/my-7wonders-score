import os
import sys
from PIL import Image

OVERRIDDEN_TILES = {
    "Aganice": "/leaders-effects-images/exp_replace_science.png",
    "Makeda": "/leaders-effects-images/exp_more_coins_vp.jpeg",
    "Cynisca": "/leaders-effects-images/exp_no_defeat_vp.jpeg",
    "Berenice": "/leaders-effects-images/exp_extra_coin_reserve.jpeg",
    "Caligula": "/leaders-effects-images/cit_black_card_free.jpeg",
    "Agrippina": "/leaders-effects-images/exp_only_leader_vp.jpeg",
    "Xenophon": "/leaders-effects-images/std_yellow_coins.jpeg",
    "Vitruvius": "/leaders-effects-images/std_chain_coins.jpeg",
    "Tomyris": "/leaders-effects-images/exp_defeat_to_neighbor.jpeg",
    "Telesilla": "/leaders-effects-images/exp_discard_mil.png",
    "Solomon": "/leaders-effects-images/60.jpeg",
    "Ramses": "/leaders-effects-images/std_purple_free.jpeg",
    "Octavia": "/leaders-effects-images/cit_stage_coins_loss.jpeg",
    "Nitocris": "/leaders-effects-images/exp_mil_token_age.jpeg",
    "Nero": "/leaders-effects-images/std_mil_victory_coins.jpeg",
    "Midas": "/leaders-effects-images/std_coins_vp.jpeg",
    "Maecenas": "/leaders-effects-images/std_leaders_free.jpeg",
    "Imhotep": "/leaders-effects-images/std_wonder_discount.jpeg",
    "Hatshepsut": "/leaders-effects-images/exp_coin_after_buy.png",
    "Gorgo": "/leaders-effects-images/exp_mil_pairs_vp.jpeg",
    "Enheduanna": "/leaders-effects-images/exp_extra_science_most.png",
    "Diocletian": "/leaders-effects-images/cit_black_card_coins.jpeg",
    "Bilkis": "/leaders-effects-images/std_buy_reserve.jpeg",
    "Aristotle": "/leaders-effects-images/std_science_set_vp.jpeg",
    "Amytis": "/leaders-effects-images/std_wonder_stages_vp.jpeg",
    "Alexander": "/leaders-effects-images/std_mil_token_vp.jpeg",
    "Memorial": "/effects-help-images/103.jpeg",
    "Slave Market": "/effects-help-images/159.jpeg",
    "Cenotaph": "/effects-help-images/85.jpeg",
    "Chamber of Builders": "/effects-help-images/82.jpeg",
    "Torture Chamber": "/effects-help-images/128.jpeg",
    "Sepulcher": "/effects-help-images/85.jpeg",
    "Architect Firm": "/effects-help-images/162.jpeg",
    "Black Market": "/effects-help-images/144.jpeg",
    "Secret Warehouse": "/effects-help-images/141.jpeg",
    "Smuggler's Cache": "/effects-help-images/147.jpeg",
    "Mourners Guild": "/effects-help-images/63.png",
    "Gamers Guild": "/effects-help-images/62.png",
    "Decorators Guild": "/effects-help-images/57.jpeg",
    "Builders Guild": "/effects-help-images/50.jpeg",
    "Scientists Guild": "/effects-help-images/21.jpeg",
    "Shipowners Guild": "/effects-help-images/52.jpeg"
}

public_dir = os.path.join(os.path.dirname(__file__), "..", "wonderscore", "public")
out_dir = os.path.join(public_dir, "cards-help-images")
os.makedirs(out_dir, exist_ok=True)

success_count = 0
mapping_result = {}

for card_name, rel_path in OVERRIDDEN_TILES.items():
    clean_rel = rel_path.lstrip("/").replace("/", os.sep)
    src_file = os.path.join(public_dir, clean_rel)
    
    slug = "effect_" + card_name.lower().replace(" ", "_").replace("'", "") + ".png"
    dest_file = os.path.join(out_dir, slug)
    
    if not os.path.exists(src_file):
        print(f"WARNING: Source file not found: {src_file}", file=sys.stderr)
        continue
        
    try:
        im = Image.open(src_file).convert("RGBA")
        bg = Image.new("RGBA", im.size, (255, 255, 255, 255))
        composite = Image.alpha_composite(bg, im)
        composite.save(dest_file, "PNG")
        success_count += 1
        mapping_result[card_name] = f"/cards-help-images/{slug}"
        print(f"Processed: {card_name} -> {slug}")
    except Exception as e:
        print(f"ERROR processing {card_name}: {e}", file=sys.stderr)

print(f"\nBatch processing complete! Successfully created {success_count} tile effect images on white background.")
