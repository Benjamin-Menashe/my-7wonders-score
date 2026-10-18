export interface EffectData {
  description: string;
  images: string[];
}

export const effectsData: EffectData[] = [
  { description: "At the end of the game, gain the number of indicated victory points.", images: ["/effects-help-images/46.jpeg"] },
  { description: "Once this symbol enters play, once per turn, produce the indicated common resource for each resource symbol in your City.", images: ["/effects-help-images/916.jpeg"] },
  { description: "Once this symbol enters play, once per turn, produce the indicated rare resource for each resource symbol in your City.", images: ["/effects-help-images/920.jpg"] },
  { description: "Once this symbol enters play, once per turn, produce your choice of one of the indicated resources.", images: ["/effects-help-images/928.jpg"] },
  { description: "Once this symbol enters play, you can buy common resources (Wood, Stone, Ore, and Clay) from your neighbor (on the left or right according to the arrow) for 1 Coin instead of 2.", images: ["/effects-help-images/923.jpg"] },
  { description: "Once this symbol enters play, you can buy rare resources (Glass, Cloth, and Papyrus) from your neighbors for 1 Coin instead of 2.", images: ["/effects-help-images/25.jpeg"] },
  { description: "Once this symbol enters play, once per turn, pay 1 Coin less for a resource you buy from the neighbor on your right or left (according to the arrow). Clarification: This discount stacks with the Marketplace and Trading Posts: the first resource you buy can therefore be free.", images: ["/effects-help-images/9150.jpg"] },
  { description: "Once this symbol enters play, pay 1 Coin less each time you buy the starting resource from your neighbors’ Wonder boards.", images: ["/effects-help-images/147.jpeg"] },
  { description: "Once this symbol enters play, once per turn, produce one extra resource (of your choice) among those you already produce with your Brown cards, Grey cards, or starting resource. Clarification: Resources produced by Yellow or Black cards or Wonder stages do not apply.", images: ["/effects-help-images/141.jpeg"] },
  { description: "Once this symbol enters play, once per turn, produce one resource (of your choice) that you do not produce with your Brown cards, Grey cards, or starting resource. Clarification: Resources produced by Yellow or Black cards or Wonder stages do not apply.", images: ["/effects-help-images/144.jpeg"] },
  { description: "At the end of the game, gain the indicated science symbol and add it to your collection of Green cards.", images: ["/effects-help-images/918.jpg"] },
  { description: "At the end of the game, gain your choice of 1 science symbol and add it to your collection of Green cards.", images: ["/effects-help-images/21.jpeg"] },
  { description: "At the end of the game, gain 1 science symbol that is shown on a Green card in one of your neighbors’ Cities. Clarification: You can only apply this effect once per neighbor.", images: ["/effects-help-images/128.jpeg"] },
  { description: "Once this symbol enters play, immediately take the number of Coins indicated (from the reserve) and add them to your Treasure.", images: ["/effects-help-images/22.jpeg"] },
  { description: "Once this symbol enters play, immediately gain the number of Coins (from the reserve) shown in the center. Your neighbors each immediately gain the number of Coins shown to the left and right respectively.", images: ["/effects-help-images/997.jpg"] },
  { description: "Once this symbol enters play, all players except you immediately gain the number of Coins shown (from the reserve).", images: ["/effects-help-images/68.jpeg"] },
  { description: "Once this symbol enters play, all players except you lose the number of Coins shown. Coins are put back in the reserve.", images: ["/effects-help-images/80.png"] },
  { description: "Once this symbol enters play, lose the indicated number of Coins. Return the Coins to the reserve.", images: ["/effects-help-images/204.png"] },
  { description: "Once this symbol enters play, immediately take the number of indicated Coins (from the reserve) for each card of this color in your and your neighbors’ Cities. Cards of this color that your neighbors constructed that same turn are counted too.", images: ["/effects-help-images/926.jpg"] },
  { description: "At the end of the game, gain 1 victory point for every 3 Coins in your neighbors’ Treasure. (Limited to a maximum of 10 victory points)", images: ["/effects-help-images/62.png"] },
  { description: "Once this symbol enters play, increase your military strength by the number of indicated military symbols.", images: ["/effects-help-images/47.jpeg"] },
  { description: "Once this symbol enters play, immediately take a Diplomacy token (from the reserve) and place it on your Wonder board.", images: ["/effects-help-images/106.jpeg"] },
  { description: "Once this symbol enters play, take the corresponding Military Victory token (from the reserve) and place it in your City.", images: ["/effects-help-images/9200.jpg"] },
  { description: "Once this symbol enters play, immediately gain the Military Victory token worth the shown amount. Your neighbors each immediately take a Debt worth -1.", images: ["/effects-help-images/94.jpeg"] },
  { description: "Once this symbol enters play, take this Military Victory token (from the reserve) and place it in your City. Then, discard all your Military Defeat tokens.", images: ["/effects-help-images/9198.jpg"] },
  { description: "Once this symbol enters play, immediately gain 2 Coins (from the reserve) for each Military Defeat token you have. Then discard all your Military Defeat tokens.", images: ["/effects-help-images/103.jpeg"] },
  { description: "Once this symbol enters play, immediately gain 1 Coin (from the reserve) for each Military Victory token (regardless of value) that you have in your City. Additionally, at the end of the game, gain 1 victory point for each Military Victory token (regardless of value) that you have in your City.", images: ["/effects-help-images/159.jpeg"] },
  { description: "Once this symbol enters play, all players except you lose 1 Coin for each Military Victory token they have (regardless of value). Coins are put back in the reserve.", images: ["/effects-help-images/85.jpeg"] },
  { description: "Once this symbol enters play, lose any 2 Military Victory tokens. Return the tokens to the reserve.", images: ["/effects-help-images/192.png"] },
  { description: "At the end of the game, gain the number of victory points shown for each Military Victory token of this value.", images: ["/effects-help-images/9135.jpg"] },
  { description: "At the end of the game, gain 1 victory point for each Military Victory token in your neighbors’ Cities.", images: ["/effects-help-images/63.png"] },
  { description: "At the end of the game, gain the number of indicated victory points for each card of this color in your neighbors’ Cities.", images: ["/effects-help-images/929.jpg"] },
  { description: "At the end of the game, gain 1 victory point for each Brown, Grey, and Purple card (including this one) in your City.", images: ["/effects-help-images/52.jpeg"] },
  { description: "At the end of the game, gain 1 victory point for each Blue card in your City.", images: ["/effects-help-images/202.png"] },
  { description: "At the end of the game, gain 2 victory points for each complete set of Brown and Grey cards in your City.", images: ["/effects-help-images/205.png"] },
  { description: "Once this symbol enters play, immediately take the number of indicated Coins (from the reserve) for each card of this color in your City. Additionally, at the end of the game, gain the number of victory points indicated for each card of this color in your City.", images: ["/effects-help-images/954.jpg"] },
  { description: "At the end of the game, gain 1 victory point for each different color of Age cards in your City.", images: ["/effects-help-images/195.png"] },
  { description: "At the end of the game, you may apply the effect of one Purple card in your City a second time.", images: ["/effects-help-images/196.png"] },
  { description: "At the end of the turn during which this symbol enters play, take all of the Age cards in the discard. Choose one and construct it for free. Clarification: If there are conflicts, resolve Halikarnassus, then the Forging Agency.", images: ["/effects-help-images/60.jpeg"] },
  { description: "Once this symbol enters play, you can play the card that is normally discarded at the end of each Age, following the normal rules. This card is considered a new turn and is played after all other players have played their last card.", images: ["/effects-help-images/59.jpeg"] },
  { description: "Once this symbol enters play, you can construct the first Age card in each color for free.", images: ["/effects-help-images/58.jpeg"] },
  { description: "Once this symbol enters play, you can construct the first Age card in each Age for free.", images: ["/effects-help-images/61.png"] },
  { description: "Once this symbol enters play, you can construct the last Age card in each Age for free.", images: ["/effects-help-images/51.png"] },
  { description: "Once this symbol enters play, remove any card of the corresponding color from your City. Put the card in the discard.", images: ["/effects-help-images/9194.jpg"] },
  { description: "At the end of the game, gain 1 victory point for each Wonder stage constructed in your and your neighbors’ Cities.", images: ["/effects-help-images/50.jpeg"] },
  { description: "Once this symbol enters play, immediately take 3 Coins (from the reserve) for each Wonder stage you have constructed. Additionally, at the end of the game, gain 1 victory point for each stage of your Wonder you have constructed.", images: ["/effects-help-images/49.jpeg"] },
  { description: "At the end of the game, gain 1 victory point for each Wonder stage constructed in your City.", images: ["/effects-help-images/197.png"] },
  { description: "At the end of the game, gain 7 victory points only if all stages of your Wonder are constructed.", images: ["/effects-help-images/57.jpeg"] },
  { description: "Once this symbol enters play, all players except you lose 1 Coin for each Wonder stage they have constructed. Coins are put back in the reserve.", images: ["/effects-help-images/82.jpeg"] },
  { description: "Once this symbol enters play, you no longer pay resources to construct the stages of your Wonder. You must still pay any Coin costs shown.", images: ["/effects-help-images/162.jpeg"] },
  { description: "Once this symbol enters play, take the corresponding Participation pawn from the box, and place it on your Wonder board.", images: ["/effects-help-images/9189.jpg"] },
  { description: "Once this symbol enters play, take any Participation pawn from the box and place it on your Wonder board.", images: ["/effects-help-images/9190.jpg"] },
];

export interface LeaderEffectData {
  section: "Standard Leaders" | "Expert Leaders" | "Bonus Cities Leaders" | "Wonder Effects";
  description: string;
  images: string[];
}

export const leadersEffectsData: LeaderEffectData[] = [
  // Standard Leaders
  { section: "Standard Leaders", description: "Once this symbol enters play, you may construct all Purple cards for free.", images: ["/leaders-effects-images/std_purple_free.png"] },
  { section: "Standard Leaders", description: "Once this symbol enters play, recruit all your next Leaders for free.", images: ["/leaders-effects-images/std_leaders_free.png"] },
  { section: "Standard Leaders", description: "Once this symbol enters play, once per turn, you can buy any resource from the reserve by paying 1 Coin.", images: ["/leaders-effects-images/std_buy_reserve.png"] },
  { section: "Standard Leaders", description: "Once this symbol enters play, each time you gain a Military Victory token, immediately gain 2 Coins (from the reserve).", images: ["/leaders-effects-images/std_mil_victory_coins.png"] },
  { section: "Standard Leaders", description: "Once this symbol enters play, each time you construct a Yellow card, immediately gain 2 Coins (from the reserve).", images: ["/leaders-effects-images/std_yellow_coins.png"] },
  { section: "Standard Leaders", description: "Once this symbol enters play, each time you construct a card for free through chains, immediately gain 2 Coins (from the reserve).", images: ["/leaders-effects-images/std_chain_coins.png"] },
  { section: "Standard Leaders", description: "Once this symbol enters play, pay 1 fewer resource (your choice) to construct cards of this color (Green, Red, or Blue).", images: ["/leaders-effects-images/std_discount_cards.png"] },
  { section: "Standard Leaders", description: "Once this symbol enters play, pay 1 fewer resource (your choice) to construct the stages of your Wonder.", images: ["/leaders-effects-images/std_wonder_discount.png"] },
  { section: "Standard Leaders", description: "At the end of the game, gain 2 victory points for each Wonder stage constructed in your City.", images: ["/leaders-effects-images/std_wonder_stages_vp.png"] },
  { section: "Standard Leaders", description: "At the end of the game, gain the number of victory points indicated for each card of this color in your City (1 VP for Brown, 1 VP for Green, 2 VP for Red, 1 VP for Yellow, 2 VP for Grey, 1 VP for Blue, 2 VP for Purple).", images: ["/leaders-effects-images/std_color_cards_vp.png"] },
  { section: "Standard Leaders", description: "At the end of the game, gain the number of victory points indicated for each complete set of Age cards in these colors in your City (3 VP for Blue-Red-Green set; 7 VP for full set of all colors).", images: ["/leaders-effects-images/std_sets_cards_vp.png"] },
  { section: "Standard Leaders", description: "At the end of the game, gain 1 extra victory point for each Military Victory token you have in your City.", images: ["/leaders-effects-images/std_mil_token_vp.png"] },
  { section: "Standard Leaders", description: "At the end of the game, gain 3 extra victory points for each complete set of 3 different science symbols you have in your City.", images: ["/leaders-effects-images/std_science_set_vp.png"] },
  { section: "Standard Leaders", description: "At the end of the game, gain 1 extra victory point for each complete set of 3 Coins you have in your City.", images: ["/leaders-effects-images/std_coins_vp.png"] },

  // Expert Leaders
  { section: "Expert Leaders", description: "As soon as this symbol enters play, immediately gain a Military Victory token for the current Age.", images: ["/leaders-effects-images/exp_mil_token_age.png"] },
  { section: "Expert Leaders", description: "As soon as this symbol enters play, immediately discard all your Military Defeat tokens. All other players discard 1 of their Military Victory tokens (their choice).", images: ["/leaders-effects-images/exp_discard_mil.png"] },
  { section: "Expert Leaders", description: "Once this symbol enters play, once per turn, when you gain Coins from the reserve, you take 1 extra Coin.", images: ["/leaders-effects-images/exp_extra_coin_reserve.png"] },
  { section: "Expert Leaders", description: "Once this symbol enters play, once per turn and per neighbor, gain 1 Coin (from the reserve) after buying a resource from them.", images: ["/leaders-effects-images/exp_coin_after_buy.png"] },
  { section: "Expert Leaders", description: "Once this symbol enters play, each time you take a Military Defeat token during the Resolution of Military Conflicts, give this token to your winning neighbor.", images: ["/leaders-effects-images/exp_defeat_to_neighbor.png"] },
  { section: "Expert Leaders", description: "At the end of the game, you can replace 1 science symbol in your City or on your Leaders with the science symbol of your choice.", images: ["/leaders-effects-images/exp_replace_science.png"] },
  { section: "Expert Leaders", description: "At the end of the game, gain 1 extra science symbol: whichever one you have the most of. In case of tie between multiple science symbols, choose one of the tied symbols.", images: ["/leaders-effects-images/exp_extra_science_most.png"] },
  { section: "Expert Leaders", description: "At the end of the game, gain 6 victory points if you have no Military Defeat tokens in your City.", images: ["/leaders-effects-images/exp_no_defeat_vp.png"] },
  { section: "Expert Leaders", description: "At the end of the game, gain 7 victory points if this Leader is the only Leader face up in your City.", images: ["/leaders-effects-images/exp_only_leader_vp.png"] },
  { section: "Expert Leaders", description: "At the end of the game, for each pair of identical Military Victory tokens you have, gain victory points equal to the value of these tokens (1, 3, or 5).", images: ["/leaders-effects-images/exp_mil_pairs_vp.png"] },
  { section: "Expert Leaders", description: "At the end of the game, gain 5 victory points only if you have more Coins in your Treasure than each of your neighbors, counted separately.", images: ["/leaders-effects-images/exp_more_coins_vp.png"] },
  { section: "Expert Leaders", description: "At the end of the game, gain 5 victory points only if you have more cards of this color in your City than each of your neighbors, counted separately (Blue, Red, Yellow, or Green).", images: ["/leaders-effects-images/exp_more_cards_vp.png"] },

  // Bonus Cities Leaders
  { section: "Bonus Cities Leaders", description: "As soon as this symbol enters play, immediately take 4 Coins (from the reserve). All other players lose as many Coins as the current Age (1, 2, or 3).", images: ["/leaders-effects-images/cit_take4_others_lose.png"] },
  { section: "Bonus Cities Leaders", description: "Once this symbol enters play, each time you construct a stage of your Wonder, immediately gain 2 Coins (from the reserve). All other players lose 1 Coin.", images: ["/leaders-effects-images/cit_stage_coins_loss.png"] },
  { section: "Bonus Cities Leaders", description: "Once this symbol enters play, once per Age, you can construct a Black card for free.", images: ["/leaders-effects-images/cit_black_card_free.png"] },
  { section: "Bonus Cities Leaders", description: "Once this symbol enters play, each time you construct a Black card, immediately gain 2 Coins (from the reserve).", images: ["/leaders-effects-images/cit_black_card_coins.png"] },
  { section: "Bonus Cities Leaders", description: "Once this symbol enters play, take 1 Diplomacy token (from the reserve) and place it on your Wonder board.", images: ["/leaders-effects-images/cit_diplomacy_token.png"] },
  { section: "Bonus Cities Leaders", description: "At the end of the game, gain 1 victory point for each Black card in your City.", images: ["/leaders-effects-images/cit_black_card_vp.png"] },

  // Wonder Effects
  { section: "Wonder Effects", description: "You do not produce a starting resource, but you recruit all of your Leaders for free.", images: ["/leaders-effects-images/won_leaders_free.png"] },
  { section: "Wonder Effects", description: "You do not produce a starting resource, but you recruit all of your Leaders for 2 Coins less than their initial cost. Your neighbors recruit all of their Leaders for 1 Coin less.", images: ["/leaders-effects-images/won_leaders_discount.png"] },
  { section: "Wonder Effects", description: "As soon as this symbol enters play, immediately and randomly draw 4 Leader cards from those in the box and add them to your hand of Leaders.", images: ["/leaders-effects-images/won_draw4_leaders.png"] },
  { section: "Wonder Effects", description: "As soon as this symbol enters play, immediately recruit an extra Leader and pay its cost.", images: ["/leaders-effects-images/won_recruit_extra.png"] },
  { section: "Wonder Effects", description: "As soon as this symbol enters play, choose one of your previously recruited Leaders and place it face down on the reserved space of your Wonder board. You can no longer benefit from this Leader's effect. At the end of the game, gain victory points equal to double the cost of this Leader. (Note: If you choose a Leader whose cost depends on the current Age, gain 6 victory points at the end of the game).", images: ["/leaders-effects-images/won_bury_leader.png"] },
];

