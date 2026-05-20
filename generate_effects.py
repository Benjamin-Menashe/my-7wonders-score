import os

effects_data = [
    # BASE GAME - EFFECT DESCRIPTIONS 1 (Page 1)
    {"desc": "Once this symbol enters play, once per turn, produce the indicated resource for each resource symbol in your City.", "img": "/help-images/effect_descriptions_1_p1_i0.jpeg"},
    {"desc": "Once this symbol enters play, once per turn, produce your choice of one of the indicated resources.", "img": "/help-images/effect_descriptions_1_p1_i1.jpeg"},
    {"desc": "At the end of the game, gain the number of indicated victory points.", "img": "/help-images/effect_descriptions_1_p1_i12.jpeg"},
    {"desc": "At the end of the game, gain the indicated science symbol and add it to your collection of Green cards.", "img": "/help-images/effect_descriptions_1_p1_i15.jpeg"},
    {"desc": "Once this symbol enters play, you can buy common resources (Wood, Stone, Ore, and Clay) from your neighbor (on the left or right according to the arrow) for 1 Coin instead of 2.", "img": "/help-images/effect_descriptions_1_p1_i4.jpeg"},
    {"desc": "Once this symbol enters play, immediately take the number of indicated Coins (from the reserve) for each card of this color in your and your neighbors' Cities. Cards of this color that your neighbors constructed that same turn are counted too.", "img": "/help-images/effect_descriptions_1_p1_i13.jpeg"},
    {"desc": "At the end of the game, gain the number of indicated victory points for each card of this color in your neighbors' Cities.", "img": "/help-images/effect_descriptions_1_p1_i16.jpeg"},
    {"desc": "Once this symbol enters play, increase your military strength by the number of indicated military symbols.", "img": "/help-images/effect_descriptions_1_p1_i10.jpeg"},
    {"desc": "At the end of the game, gain your choice of 1 science symbol and add it to your collection of Green cards.", "img": "/help-images/effect_descriptions_1_p1_i18.jpeg"},
    {"desc": "Once this symbol enters play, immediately take the number of Coins indicated (from the reserve) and add them to your Treasure.", "img": "/help-images/effect_descriptions_1_p1_i19.jpeg"},
    {"desc": "Once this symbol enters play, you can buy rare resources (Glass, Cloth, and Papyrus) from your neighbors for 1 Coin instead of 2.", "img": "/help-images/effect_descriptions_1_p1_i5.jpeg"},
    
    # BASE GAME - EFFECT DESCRIPTIONS 1 (Page 2)
    {"desc": "At the end of the game, gain 1 victory point for each Brown, Grey, and Purple card (including this one) in your City.", "img": "/help-images/effect_descriptions_1_p2_i0.jpeg"},
    {"desc": "Once this symbol enters play, immediately take 3 Coins (from the reserve) for each Wonder stage you have constructed. Additionally, at the end of the game, gain 1 victory point for each stage of your Wonder you have constructed.", "img": "/help-images/effect_descriptions_1_p2_i1.jpeg"},
    {"desc": "Once this symbol enters play, you can play the card that is normally discarded at the end of each Age, following the normal rules. This card is considered a new turn and is played after all other players have played their last card.", "img": "/help-images/effect_descriptions_1_p2_i2.jpeg"},
    {"desc": "At the end of the game, gain 1 victory point for each Wonder stage constructed in your and your neighbors' Cities.", "img": "/help-images/effect_descriptions_1_p2_i3.jpeg"},
    {"desc": "At the end of the turn when this symbol enters play, take all the Age cards in the discard. Choose 1 and construct it for free.", "img": "/help-images/effect_descriptions_1_p2_i4.jpeg"},
    {"desc": "Once this symbol enters play, you can construct the first Age card in each color for free.", "img": "/help-images/effect_descriptions_1_p2_i5.jpeg"},
    {"desc": "Once this symbol enters play, you can construct the first Age card in each Age for free.", "img": "/help-images/effect_descriptions_1_p2_i6.jpeg"},
    {"desc": "Once this symbol enters play, you can construct the last Age card in each Age for free.", "img": "/help-images/effect_descriptions_1_p2_i7.jpeg"},
    {"desc": "At the end of the game, gain 7 victory points only if all stages of your Wonder are constructed.", "img": "/help-images/effect_descriptions_1_p2_i8.jpeg"},
    {"desc": "Once this symbol enters play, immediately take the number of indicated Coins (from the reserve) for each card of this color in your City. Additionally, at the end of the game, gain the number of victory points indicated for each card of this color in your City.", "img": "/help-images/effect_descriptions_1_p2_i11.jpeg"},
    {"desc": "Once this symbol enters play, immediately take 1 Coin (from the reserve) for each Yellow card in your City (including this one). Additionally, at the end of the game, gain 1 victory point for each Yellow card in your City.", "img": "/help-images/effect_descriptions_1_p2_i12.jpeg"},

    # CITIES - DESCRIPTION OF EFFECTS 2 (Page 1)
    {"desc": "When this symbol enters play, immediately take a Diplomacy token (from the reserve) and place it on your Wonder board.", "img": "/help-images/description_of_effects_2_p1_i46.jpeg"},
    {"desc": "When this symbol enters play, immediately gain 2 Coins (from the reserve) for each Military Defeat token you have. Then discard all your Military Defeat tokens.", "img": "/help-images/description_of_effects_2_p1_i61.jpeg"},
    {"desc": "When this symbol enters play, immediately gain the number of Coins (from the reserve) shown in the center. Your neighbors each immediately gain the number of Coins shown to the left and right respectively.", "img": "/help-images/description_of_effects_2_p1_i0.jpeg"},
    {"desc": "When this symbol enters play, immediately gain the Military Victory token worth the shown amount. Your neighbors each immediately take a Debt worth -1.", "img": "/help-images/description_of_effects_2_p1_i47.jpeg"},
    {"desc": "When this symbol enters play, all players except you lose 1 Coin for each Military Victory token they have (regardless of value). Coins are put back in the reserve.", "img": "/help-images/description_of_effects_2_p2_i37.jpeg"},
    {"desc": "When this symbol enters play, all players except you lose 1 Coin for each Wonder stage they have constructed. Coins are put back in the reserve.", "img": "/help-images/description_of_effects_2_p2_i51.jpeg"},

    # EDIFICES - DESCRIPTION OF EFFECTS 3 (Page 1)
    {"desc": "Once this symbol enters play, take any Participation pawn from the box and place it on your Wonder board.", "img": "/help-images/description_of_effects_3_p1_i0.png"},
    {"desc": "Once this symbol enters play, take the corresponding Participation pawn from the box, and place it on your Wonder board.", "img": "/help-images/description_of_effects_3_p1_i2.png"},
    {"desc": "Once the Edifice is constructed, take the corresponding Military Victory token (from the reserve) and place it in your City.", "img": "/help-images/description_of_effects_3_p2_i0.png"},
    {"desc": "Once the Edifice is constructed, take this Military Victory token (from the reserve) and place it in your City. Then, discard all your Military Defeat tokens.", "img": "/help-images/description_of_effects_3_p2_i1.png"},
    {"desc": "At the end of the game, you may apply the effect of one Purple card in your City a second time.", "img": "/help-images/description_of_effects_3_p2_i3.png"},

    # GUILDS
    {"desc": "Architects Guild: At the end of the game, gain 3 victory points for each Purple card in your neighbors' Cities.", "img": "/help-images/architects_guild_effect_p1_i0.jpeg"},
    {"desc": "Gamers Guild: At the end of the game, gain 1 victory point for every 3 Coins in your neighbors' Treasure. (Limited to a maximum of 10 victory points)", "img": "/help-images/gamers_guild_effect_p1_i0.jpeg"},
    {"desc": "Mourners Guild: At the end of the game, gain 1 victory point for each Military Victory token in your neighbors' Cities.", "img": "/help-images/mourners_guild_effect_p1_i0.jpeg"},
    {"desc": "Shadow Guild: At the end of the game, gain 1 victory point for each Black card in your neighbors' Cities.", "img": "/help-images/shadow_guild_effect_p1_i0.jpeg"}
]

content = "export interface EffectData {\n  description: string;\n  image: string;\n}\n\n"
content += "export const effectsData: EffectData[] = [\n"
for e in effects_data:
    # Escape quotes
    desc = e['desc'].replace('"', '\\"')
    content += f'  {{ description: "{desc}", image: "{e["img"]}" }},\n'
content += "];\n"

with open(r"c:\Users\user\Documents\7Wonders\wonderscore\src\data\effects.ts", "w", encoding="utf-8") as f:
    f.write(content)
