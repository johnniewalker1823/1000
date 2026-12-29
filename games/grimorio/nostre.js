// La raccolta del gioco. Una riga per carta: nome | costo | tipo | effetto (nella scrittura che il lettore capisce) | forza/costituzione | rarità | figura.
// Il testo in italiano che si vede sulla carta lo scrive `dire.js` partendo dalla stessa riga che legge il motore: così dice sempre quello che la carta fa.
const T = { C: 'Creature', I: 'Instant', S: 'Sorcery', E: 'Enchantment', A: 'Artifact', AC: 'Artifact Creature', AU: 'Enchantment — Aura', EQ: 'Artifact — Equipment', L: 'Land', LC: 'Legendary Creature', P: 'Legendary Planeswalker' };
const CARTE = `
Scudiero del Vado|W|C Human Soldier||2/1|c|swordman
Guardia del Ponte|1W|C Human Soldier|Vigilance|2/2|c|guards
Lanciere Reale|1W|C Human Knight|First strike|2/1|c|spears
Colombaia della Torre|W|C Bird|Flying|1/1|c|dove
Chierica dell'Alba|1W|C Human Cleric|Whenever another creature you control enters, you gain 1 life.|1/3|c|prayer
Paladino Giurato|2W|C Human Knight|Lifelink|2/3|c|templar-shield
Grifone di Valbruna|3W|C Griffin|Flying, vigilance|2/3|c|griffin-symbol
Fabbro del Presidio|2W|C Dwarf|When ~ enters, create a 1/1 white Soldier creature token.|2/2|c|blacksmith
Sentinella di Pietra|3W|C Giant Soldier|Defender, reach|1/6|c|stone-tower
Destriero Bianco|2W|C Horse|When ~ enters, target creature you control gets +1/+1 until end of turn.|3/2|c|horse-head
Capitano della Guardia|2W|C Human Soldier|Other Soldiers you control get +1/+1.|2/2|u|barbute
Falconiere del Re|2W|C Human|When ~ enters, create a 1/1 white Bird creature token with flying.|1/2|u|hawk-emblem
Cavaliere del Giglio|WW|C Human Knight|First strike, protection from black|2/2|u|visored-helm
Angelo Custode|4W|C Angel|Flying, lifelink|4/4|r|angel-outfit
Serafino della Vittoria|3WW|C Angel|Flying\\nWhenever ~ attacks, put a +1/+1 counter on each other creature you control.|4/4|r|winged-sword
Balestriere di Confine|1W|C Human Archer|{T}: ~ deals 1 damage to target attacking or blocking creature.|1/2|u|crossbow
Guaritrice Errante|1W|C Human Cleric|{T}: You gain 1 life.|1/2|c|healing
Vecchio Maestro d'Armi|3W|C Human Knight|Whenever a creature you control attacks alone, that creature gets +2/+2 until end of turn.|3/3|u|sword-brandish
Regina Isolda|2WW|LC Human Noble|Vigilance\\nCreatures you control get +1/+1.|3/3|r|queen-crown
Processione di Lumi|2W|C Spirit|Flying\\nWhen ~ dies, you gain 2 life.|2/1|c|candle-flame
Colpo di Luce|W|I|Exile target attacking or blocking creature with power 3 or less.||c|sunbeams
Giudizio del Re|3W|S|Destroy target tapped creature.||c|gavel
Prigione di Vetro|2W|E|When ~ enters, exile target creature an opponent controls until ~ leaves the battlefield.||u|imprisoned
Benedizione di Ferro|1W|AU|Enchant creature\\nEnchanted creature gets +2/+2 and has vigilance.||c|shield-reflect
Ali di Colomba|W|AU|Enchant creature\\nEnchanted creature gets +1/+1 and has flying.||c|feathered-wing
Catene del Voto|1W|AU|Enchant creature\\nEnchanted creature can't attack or block.||c|manacles
Alzate gli Stendardi|2W|I|Creatures you control get +2/+1 until end of turn.||c|rally-the-troops
Leva dei Contadini|2W|S|Create two 1/1 white Soldier creature tokens.||c|pitchfork
Adunata di Primavera|3WW|S|Create four 1/1 white Soldier creature tokens.||r|knight-banner
Ira del Cielo|2WW|S|Destroy all creatures.||r|lightning-storm
Scudo Improvviso|W|I|Target creature you control gains indestructible until end of turn. You gain 2 life.||c|bordered-shield
Pellegrinaggio|1W|S|You gain 4 life. Draw a card.||c|walking-boot
Editto di Pace|1W|I|Destroy target artifact or enchantment.||c|scroll-unfurled
Cappella sul Colle|1W|E|Whenever you gain life, put a +1/+1 counter on target creature you control.||u|church
Marcia Trionfale|2W|E|Whenever you attack, creatures you control get +1/+0 until end of turn.||r|trumpet-flag
Ritorno dei Caduti|3W|S|Return up to two target creature cards with mana value 3 or less from your graveyard to the battlefield.||r|angel-wings
Ordine di Ritirata|1W|I|Return target creature you control to its owner's hand. You gain 3 life.||c|run
Guardia del Granaio|W|C Cat|When ~ enters, you gain 1 life.|1/2|c|hollow-cat
Ambasciatore di Corte|3W|C Human Noble|When ~ enters, draw a card.|2/3|c|diploma
Unicorno della Radura|2W|C Unicorn|Lifelink\\n{3}{W}: Put a +1/+1 counter on ~.|2/2|u|unicorn
Apprendista Maga|U|C Human Wizard|Prowess|1/1|c|wizard-face
Corriere delle Nebbie|1U|C Bird|Flying|1/2|c|raven
Bibliotecaria di Corvalta|2U|C Human Wizard|When ~ enters, draw a card.|1/3|c|bookshelf
Sirena degli Scogli|2U|C Siren|Flash\\nFlying|2/1|c|mermaid
Granchio Corazzato|1U|C Crab|Defender\\n{U}: ~ gets +0/+1 until end of turn.|0/4|c|crab
Serpente di Marea|4U|C Serpent|~ can't be blocked.|4/3|c|sea-serpent
Illusionista|2U|C Human Wizard|When ~ enters, tap target creature an opponent controls. It doesn't untap during its controller's next untap step.|2/2|c|magic-swirl
Tritone Esploratore|1U|C Merfolk Scout|Whenever ~ deals combat damage to a player, draw a card.|1/2|u|triton-head
Re dei Tritoni|1UU|C Merfolk Noble|Other Merfolk you control get +1/+1 and have islandwalk.|2/2|u|trident
Balena Antica|5UU|C Whale|Ward {2}|7/7|u|whale-tail
Drago di Nuvola|4UU|C Dragon|Flying\\nWhen ~ enters, return up to two target creatures to their owners' hands.|5/5|r|spiked-dragon-head
Spirito del Lago|3U|C Spirit|Flying, hexproof|2/3|u|floating-ghost
Mago delle Rune|3U|C Human Wizard|Whenever you cast an instant or sorcery spell, create a 1/1 blue Spirit creature token with flying.|2/3|r|rune-stone
Astrologo Reale|1U|C Human Wizard|{T}: Scry 1.|1/2|c|spyglass
Ladra di Volti|3U|C Shapeshifter|When ~ enters, create a token that's a copy of another target non-Shapeshifter creature you control.|1/1|r|duality-mask
Arcimaga Selene|2UU|LC Human Wizard|Flash\\nWhenever you draw your second card each turn, put a +1/+1 counter on ~ and scry 1.|3/3|r|witch-face
Pesce Lanterna|U|C Fish|{1}: ~ gets +1/-1 until end of turn.|1/3|c|angler-fish
Kraken del Baratro|6U|C Kraken|When ~ enters, tap all creatures your opponents control.|7/6|r|giant-squid
Parola Spezzata|1UU|I|Counter target spell.||c|cancel
Dubbio|1U|I|Counter target spell unless its controller pays {3}.||c|uncertainty
Parola Vietata|1U|I|Counter target noncreature spell.||u|silenced
Onda di Risacca|1U|I|Return target creature to its owner's hand.||c|big-wave
Studio Notturno|2U|S|Draw two cards.||c|book-cover
Consulto degli Astri|U|S|Scry 2. Draw a card.||c|star-swirl
Grande Biblioteca|4U|I|Draw three cards.||u|archive-research
Sonno Profondo|1U|AU|Enchant creature\\nWhen ~ enters, tap enchanted creature.\\nEnchanted creature doesn't untap during its controller's untap step.||c|sleepy
Gelo Improvviso|2U|I|Tap up to two target creatures. They don't untap during their controllers' next untap steps.||c|frozen-orb
Eco Magica|UU|I|Copy target instant or sorcery spell. You may choose new targets for the copy.||r|sonic-boom
Marea Cancellatrice|3UU|S|Return all nonland permanents to their owners' hands.||r|wave-crest
Furto di Mente|3UU|AU|Enchant creature\\nEnchanted creature gets -3/-0.||c|brain-freeze
Doppia Vista|2U|E|At the beginning of your upkeep, scry 1.\\nWhenever you scry, ~ deals 1 damage to each opponent.||r|third-eye
Salto nel Tempo|3UU|S|Take an extra turn after this one. Exile ~.||r|time-trap
Specchio d'Acqua|2U|I|Target creature has base power and toughness 1/1 until end of turn. Draw a card.||c|water-drop
Osservatrice delle Correnti|3U|C Merfolk Wizard|Whenever you cast a noncreature spell, you may tap or untap target creature.|2/4|u|water-splash
Custode dei Segreti|2U|C Sphinx|Flying\\n{2}{U}, {T}: Draw a card, then discard a card.|1/3|u|egyptian-sphinx
Topo di Cripta|B|C Rat|Deathtouch|1/1|c|rat
Scheletro Guardiano|1B|C Skeleton|{B}: Regenerate ~.|1/1|c|skeleton
Vampira Novizia|1B|C Vampire|Lifelink|2/1|c|vampire-dracula
Zombie del Fossato|2B|C Zombie||3/3|c|shambling-zombie
Cultista del Pozzo|1B|C Human Cleric|When ~ dies, each opponent loses 1 life and you gain 1 life.|2/1|c|cultist
Pipistrelli di Rocca|2B|C Bat|Flying\\nWhen ~ enters, each opponent loses 1 life and you gain 1 life.|1/1|c|bat
Spettro del Rimorso|3B|C Specter|Flying\\nWhenever ~ deals combat damage to a player, that player discards a card.|2/3|u|spectre
Negromante di Vespro|3B|C Human Wizard|When ~ enters, return target creature card from your graveyard to your hand.|2/2|u|skull-staff
Assassina delle Ombre|1BB|C Human Assassin|When ~ enters, destroy target creature that was dealt damage this turn.|2/3|u|hooded-assassin
Signore dei Vampiri|3B|C Vampire Noble|Other Vampires you control get +1/+1 and have lifelink.|3/3|r|vampire-cape
Demone dell'Accordo|3BB|C Demon|Flying, trample\\nAt the beginning of your upkeep, you lose 1 life.|6/6|r|horned-skull
Carceriere Macabro|2B|C Zombie|Menace|3/2|c|hanging-spider
Ghoul Affamato|1B|C Zombie|Whenever another creature dies, put a +1/+1 counter on ~.|1/1|u|carrion
Regina delle Ceneri|4BB|LC Skeleton Noble|Menace\\nWhen ~ enters, each opponent sacrifices two creatures.|5/5|r|crowned-skull
Falciatore|4B|C Spirit|Deathtouch, menace|3/3|u|grim-reaper
Ratto Untore|2B|C Rat|When ~ enters, target opponent discards a card.|2/1|c|plague-doctor-profile
Processione di Ossa|2B|C Skeleton|When ~ enters, create a 1/1 black Skeleton creature token.|2/1|c|raise-skeleton
Coboldo Traditore|B|C Kobold Rogue|~ can't block.|2/1|c|imp-laugh
Fantasma Immortale|2B|C Spirit|Flying, undying|1/1|u|ghost
Colpo Mortale|1BB|I|Destroy target creature.||c|dripping-blade
Avvizzire|1B|I|Target creature gets -3/-3 until end of turn.||c|dead-wood
Veleno Lento|B|I|Target creature gets -2/-2 until end of turn.||c|poison-bottle
Bacio Rubato|2B|I|Destroy target creature with power 3 or less. You gain 2 life.||u|female-vampire
Richiamo dalla Tomba|1B|S|Return target creature card from your graveyard to the battlefield. You lose 3 life.||r|grave-flowers
Estorsione|1B|S|Target opponent discards two cards.||c|cash
Interrogatorio|B|S|Target opponent reveals their hand. You choose a nonland card from it. That player discards that card.||u|magnifying-glass
Patto Scritto col Sangue|1B|S|You draw two cards and you lose 2 life.||c|quill-ink
Peste Nera|1BB|S|All creatures get -2/-2 until end of turn.||r|vomiting
Editto Crudele|1B|S|Target opponent sacrifices a creature of their choice.||c|guillotine
Drenare la Vita|3B|S|~ deals 3 damage to any target. You gain 3 life.||c|bleeding-heart
Sangue Nero|XBB|S|Each opponent loses X life. You gain that much life.||r|droplets
Tomba Aperta|2B|E|At the beginning of your end step, if a creature died this turn, create a 2/2 black Zombie creature token.||u|open-treasure-chest
Marchio Funesto|1B|AU|Enchant creature\\nEnchanted creature gets -2/-1.||c|death-skull
Rito dell'Eclissi|3B|S|As an additional cost to cast ~, sacrifice a creature.\\nDraw three cards.||u|eclipse
Sussurri dalla Cripta|1B|I|Return up to two target creature cards from your graveyard to your hand.||c|crypt-entrance
Altare delle Offerte|2B|E|{1}, Sacrifice a creature: Each opponent loses 1 life and you gain 1 life.||u|star-altar
Goblin Attaccabrighe|R|C Goblin Warrior|Haste|1/1|c|goblin-head
Predone delle Colline|1R|C Human Barbarian||3/1|c|bandit
Goblin col Tamburo|1R|C Goblin|Whenever ~ attacks, each other attacking creature gets +1/+0 until end of turn.|1/2|c|drum
Minotauro Furioso|3R|C Minotaur|Haste|3/3|c|minotaur
Lancia-torce|1R|C Goblin|When ~ enters, it deals 1 damage to any target.|1/1|c|torch
Gigante delle Cave|4R|C Giant|Trample|5/4|c|giant
Lupo di Brace|2R|C Elemental Wolf|{R}: ~ gets +1/+0 until end of turn.|2/2|c|wolf-howl
Drago delle Vette|4RR|C Dragon|Flying, haste|5/5|r|dragon-head
Cucciolo di Drago|2R|C Dragon|Flying\\n{R}: ~ gets +1/+0 until end of turn.|1/2|u|dragon-spiral
Re dei Goblin|1RR|C Goblin Noble|Other Goblins you control get +1/+1 and have haste.|2/2|u|orc-head
Sciamana del Tuono|2R|C Human Shaman|Whenever you cast an instant or sorcery spell, ~ deals 1 damage to any target.|2/2|u|lightning-helix
Berserker del Nord|2R|C Human Barbarian|First strike\\n~ attacks each combat if able.|3/2|c|barbarian
Fenice Scarlatta|3RR|C Phoenix|Flying, haste\\nWhen ~ dies, return it to its owner's hand.|3/3|r|eagle-emblem
Bombarolo Goblin|1R|C Goblin|{T}, Sacrifice ~: ~ deals 2 damage to any target.|1/2|u|fire-bomb
Signora della Forgia|3R|C Dwarf|Whenever an artifact you control enters, ~ deals 2 damage to each opponent.|3/4|u|anvil
Capotribù Urgash|2RR|LC Orc Warrior|Haste\\nWhenever ~ attacks, create a 1/1 red Goblin creature token that's tapped and attacking.|3/3|r|orc-head
Troll delle Gole|3R|C Troll|Menace\\n{1}{R}: Regenerate ~.|3/3|u|troll
Coppia di Banditi|2R|C Human Rogue|Menace|2/3|c|rogue
Colosso di Lava|5R|C Elemental|When ~ dies, it deals 4 damage to each creature.|6/5|r|lava
Saetta Rovente|R|I|~ deals 3 damage to any target.||c|chain-lightning
Vampata|XR|S|~ deals X damage to any target.||u|fireball
Frana|2R|S|~ deals 5 damage to target creature.||c|falling-rocks
Pioggia di Cenere|1RR|S|~ deals 2 damage to each creature.||u|volcano
Furia Cieca|R|I|Target creature gets +3/+0 and gains first strike until end of turn.||c|enrage
Scintilla Doppia|1R|I|~ deals 2 damage to any target.\\nFlashback {3}{R}||c|sparkles
Ammutinamento|2R|S|Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn.||c|pirate-flag
Saccheggio|2R|S|Discard a card, then draw two cards.||c|swap-bag
Fuoco d'Artificio|1R|I|Choose one —\\n• ~ deals 3 damage to target creature.\\n• Destroy target artifact.||c|firework-rocket
Carica Rovinosa|3R|S|Creatures you control get +2/+0 and gain trample until end of turn.||c|charging-bull
Banda di Goblin|2R|S|Create three 1/1 red Goblin creature tokens.||u|goblin-camp
Tesoro del Drago|1R|I|Create two Treasure tokens.||c|gold-stack
Vulcano Risvegliato|3RR|E|At the beginning of your upkeep, ~ deals 2 damage to any target.||r|smoking-volcano
Istinto Selvaggio|1R|AU|Enchant creature\\nEnchanted creature gets +2/+1 and has haste.||c|wolf-trap
Duello d'Onore|1R|S|Target creature you control deals damage equal to its power to target creature you don't control.||u|crossed-swords
Lampo di Genio|1R|I|Exile the top two cards of your library. You may play those cards this turn.||u|light-bulb
Tempesta di Meteore|4RR|S|~ deals 4 damage to each creature and each opponent.||r|meteor-impact
Grido di Guerra|R|I|Creatures you control get +1/+0 until end of turn. Draw a card.||c|shouting
Elfa delle Fronde|G|C Elf Druid|{T}: Add {G}.|1/1|c|elf-helmet
Orso della Valle|1G|C Bear||2/2|c|bear-head
Cinghiale da Tana|2G|C Boar|Trample|3/2|c|boar
Ragno Gigante|3G|C Spider|Reach|2/5|c|spider-alt
Arciera Silvana|1G|C Elf Archer|Reach|2/2|c|bowman
Lupo del Branco|1G|C Wolf|When ~ enters, if you control another Wolf, put a +1/+1 counter on ~.|2/2|c|wolf-head
Cervo Maestoso|3G|C Elk|When ~ enters, you gain 3 life.|3/4|c|deer
Druido delle Radici|2G|C Elf Druid|When ~ enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.|2/1|c|wizard-staff
Colosso Muschioso|4GG|C Beast|Trample|6/6|c|tree-face
Vipera di Palude|1G|C Snake|Deathtouch|1/2|c|snake
Idra dalle Mille Teste|XGG|C Hydra|Trample\\n~ enters with X +1/+1 counters on it.|0/0|r|hydra
Regina degli Elfi|1GG|C Elf Noble|Other Elves you control get +1/+1.\\n{T}: Add {G}.|2/2|r|elf-ear
Troll di Quercia|3G|C Troll|Hexproof|3/4|u|oak
Lupo Mannaro|3G|C Werewolf|Whenever ~ deals combat damage to a player, put two +1/+1 counters on it.|3/3|u|werewolf
Cacciatrice Selvaggia|2G|C Human Archer|When ~ enters, it fights up to one target creature you don't control.|3/2|u|bow-arrow
Dinosauro Corazzato|5G|C Dinosaur|Ward {2}\\nTrample|7/6|u|dinosaur-rex
Madre Terra Yrsa|3GG|LC Elemental|Whenever a land you control enters, create a 1/1 green Saproling creature token.|4/5|r|tree-roots
Rinoceronte Lanciato|3G|C Rhino|Trample, haste|4/2|c|rhinoceros-horn
Spora Danzante|G|C Fungus|When ~ dies, create a 1/1 green Saproling creature token.|1/1|c|mushroom-gills
Pantera delle Liane|2G|C Cat|Flash|3/2|c|saber-toothed-cat-head
Gorilla Territoriale|4G|C Ape|When ~ enters, destroy target artifact or enchantment.|4/4|u|gorilla
Crescita Rigogliosa|G|I|Target creature gets +3/+3 until end of turn.||c|sprout
Radici Profonde|2G|S|Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.||u|root-tip
Zuffa|1G|S|Target creature you control fights target creature you don't control.||c|paw-front
Rete di Rami|G|I|Destroy target creature with flying.||c|spider-web
Forza del Bosco|2G|AU|Enchant creature\\nEnchanted creature gets +3/+3 and has trample.||c|oak-leaf
Richiamo della Foresta|3G|S|Create two 2/2 green Wolf creature tokens.||u|hunting-horn
Carica del Branco|2GG|S|Creatures you control get +3/+3 and gain trample until end of turn.||r|bull
Nebbia del Mattino|G|I|Prevent all combat damage that would be dealt this turn.||c|fog
Ruggine e Muschio|1G|I|Destroy target artifact or enchantment. You gain 2 life.||c|rusty-sword
Raccolto Abbondante|2G|S|Draw a card for each creature you control with power 4 or greater.||r|wheat
Istinto del Cacciatore|1G|I|Untap target creature. It gets +2/+2 and gains reach until end of turn.||c|deer-track
Bosco Ancestrale|1G|E|You may play an additional land on each of your turns.\\nWhenever a land you control enters, you gain 1 life.||r|forest
Semi di Speranza|1G|S|Put a +1/+1 counter on each of up to two target creatures.||c|seedling
Pelle di Corteccia|G|I|Target creature you control gains hexproof until end of turn. Put a +1/+1 counter on it.||c|birch-trees
Risveglio Primordiale|4G|E|At the beginning of combat on your turn, put a +1/+1 counter on target creature you control.||r|sunrise
Cavaliera dei Venti|1WU|C Human Knight|Flying\\nWhenever you cast a noncreature spell, you gain 1 life.|2/3|u|pegasus
Consigliere di Due Corone|WU|C Human Wizard|{T}: Tap target creature.|1/3|u|crown
Spia dei Canali|UB|C Human Rogue|~ can't be blocked.\\nWhenever ~ deals combat damage to a player, scry 1.|1/2|u|cloak-dagger
Furto dei Ricordi|1UB|S|Target opponent discards a card. Draw two cards.||u|brain
Diavolo del Rogo|1BR|C Devil|When ~ dies, it deals 3 damage to any target.|3/2|u|imp
Festa Macabra|BR|I|Destroy target creature. Its controller creates a Treasure token.||r|skull-crossed-bones
Centauro Predone|1RG|C Centaur Warrior|Haste, trample|3/3|u|centaur
Fiamma e Artiglio|RG|I|Target creature you control gets +2/+0 until end of turn. It fights target creature you don't control.||u|claw-slashes
Eremita del Giardino|1GW|C Elf Cleric|Whenever another creature you control enters, put a +1/+1 counter on ~.|2/2|u|flower-emblem
Alleanza del Bosco|2GW|S|Create two 2/2 green Bear creature tokens. You gain 2 life.||u|shaking-hands
Vescovo Corrotto|1WB|C Human Cleric|Lifelink\\n{1}, Sacrifice another creature: Put a +1/+1 counter on ~.|2/3|u|pope-crown
Sentenza Finale|1WB|I|Exile target creature. You lose 2 life.||r|rope-coil
Artificiere Folle|1UR|C Goblin Wizard|Prowess\\nWhenever you cast an instant or sorcery spell, ~ deals 1 damage to each opponent.|2/2|u|gears
Vortice di Scintille|UR|I|~ deals 2 damage to any target. Draw a card.||r|vortex
Fungaia Vivente|1BG|C Fungus Zombie|Deathtouch\\nWhen ~ dies, return target creature card from your graveyard to your hand.|2/2|u|mushrooms
Ciclo della Vita|BG|S|Mill three cards, then return a creature card from your graveyard to your hand.||u|cycle
Condottiero di Ferro|2RW|C Human Knight|First strike, haste\\nOther creatures you control have haste.|3/3|r|mounted-knight
Assalto Fulmineo|RW|I|~ deals 3 damage to target attacking or blocking creature. You gain 3 life.||u|sword-clash
Chimera di Palude|2GU|C Beast|Flash\\nWhen ~ enters, draw a card.|3/3|u|sea-dragon
Metamorfosi|1GU|S|Put three +1/+1 counters on target creature. It gains flying until end of turn.||r|butterfly
Spada del Viandante|2|EQ|Equipped creature gets +2/+0.\\nEquip {1}||c|broadsword
Scudo di Bronzo|1|EQ|Equipped creature gets +0/+2 and has vigilance.\\nEquip {1}||c|round-shield
Stivali del Messaggero|2|EQ|Equipped creature has haste and hexproof.\\nEquip {1}||u|boots
Ascia del Gigante|3|EQ|Equipped creature gets +4/+1 and has trample.\\nEquip {3}||r|battle-axe
Arco di Tasso|2|EQ|Equipped creature has reach and "{T}: ~ deals 1 damage to any target."\\nEquip {2}||u|pocket-bow
Pietra di Luna|2|A|{T}: Add one mana of any color.||c|moon
Clessidra d'Ambra|2|A|{1}, {T}: Scry 1.\\n{2}, Sacrifice ~: Draw a card.||c|hourglass
Pozione Rossa|1|A|{1}, {T}, Sacrifice ~: You gain 4 life.||c|potion-ball
Golem di Guardia|4|AC Golem||3/4|c|stone-block
Automa Danzante|2|AC Construct|When ~ dies, draw a card.|1/2|c|robot-golem
Corvo di Rame|3|AC Bird|Flying|2/2|c|raven
Cavallo di Legno|5|AC Construct|When ~ dies, create three 1/1 colorless Soldier creature tokens.|4/4|u|trojan-horse
Colosso di Bronzo|7|AC Golem|Trample\\n~ can't be countered.|8/8|r|moai
Occhio del Veggente|3|A|{2}, {T}: Draw a card.||u|crystal-ball
Corno di Battaglia|3|A|{2}, {T}: Creatures you control get +1/+0 until end of turn.||u|mighty-horn
Lanterna dei Perduti|2|A|{T}: Exile target card from a graveyard. You gain 1 life.||u|old-lantern
Trappola a Molla|1|A|{2}, {T}, Sacrifice ~: ~ deals 2 damage to target creature.||c|trap-mask
Corona Spezzata|4|A|Creatures you control get +1/+1.||r|broken-pottery
Torre d'Avorio|3|A|At the beginning of your upkeep, you gain 1 life.||u|white-tower
Mappa Strappata|1|A|{1}, {T}, Sacrifice ~: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.||c|treasure-map
Ser Aldric, il Campione|2WW|P Aldric|+1: Create a 1/1 white Soldier creature token.\\n-2: Put a +1/+1 counter on each creature you control.\\n-6: Creatures you control get +3/+3 and gain flying until end of turn.|4|r|crenel-crown
Oriel, la Veggente|2UU|P Oriel|+1: Scry 1, then draw a card.\\n-2: Return target creature to its owner's hand.\\n-7: Draw seven cards.|3|r|prism
Morvane, il Tessitombe|3BB|P Morvane|+1: Each opponent loses 1 life and you gain 1 life.\\n-3: Destroy target creature.\\n-6: Return all creature cards from your graveyard to the battlefield.|4|r|skull-ring
Brenna, la Fiamma|2RR|P Brenna|+1: ~ deals 1 damage to any target.\\n-2: Create two 1/1 red Goblin creature tokens.\\n-6: ~ deals 6 damage to each creature and each opponent.|4|r|burning-eye
Faunhild, la Selvaggia|3GG|P Faunhild|+1: Put a +1/+1 counter on target creature you control.\\n-2: Create a 3/3 green Beast creature token.\\n-7: Creatures you control get +5/+5 and gain trample until end of turn.|4|r|stag-head
Monastero sul Mare||L|~ enters tapped.\\n{T}: Add {W} or {U}.||c|lighthouse
Porto delle Ombre||L|~ enters tapped.\\n{T}: Add {U} or {B}.||c|harbor-dock
Rovine Fumanti||L|~ enters tapped.\\n{T}: Add {B} or {R}.||c|ancient-ruins
Gola dei Fuochi||L|~ enters tapped.\\n{T}: Add {R} or {G}.||c|cave-entrance
Radura Sacra||L|~ enters tapped.\\n{T}: Add {G} or {W}.||c|forest-camp
Cripta Consacrata||L|~ enters tapped.\\n{T}: Add {W} or {B}.||c|tombstone
Sorgente Bollente||L|~ enters tapped.\\n{T}: Add {U} or {R}.||c|fountain
Palude Fiorita||L|~ enters tapped.\\n{T}: Add {B} or {G}.||c|swamp
Campo di Battaglia||L|~ enters tapped.\\n{T}: Add {R} or {W}.||c|castle-ruins
Delta Verdeggiante||L|~ enters tapped.\\n{T}: Add {G} or {U}.||c|river
Crocevia dei Mercanti||L|{T}: Add {C}.\\n{1}, {T}: Add one mana of any color.||u|crossroad`;
export const TERRE = { W: ['Pianura', 'Plains'], U: ['Isola', 'Island'], B: ['Palude', 'Swamp'], R: ['Montagna', 'Mountain'], G: ['Foresta', 'Forest'] };
const costo = c => c.replace(/\d+|[A-Z]/g, x => `{${x}}`);
import { leggi } from './lettore.js';
export function raccolta() {
  const L = []; for (const r of CARTE.trim().split('\n')) { const [n, c, tt, tx, pt, rar, fig] = r.split('|'), [k, ...st] = tt.split(' '), P = k === 'P', type = T[k] + (st.length ? ' — ' + st.join(' ') : ''), [p, t] = P ? [] : (pt || '').split('/'); const x = leggi({ name: '~', mana_cost: costo(c), type_line: type, oracle_text: tx.replaceAll('\\n', '\n'), power: p || undefined, toughness: t, loyalty: P ? pt : undefined }); L.push({ ...x, n, rar, fig, nostra: 1, testo: tx.replaceAll('\\n', '\n') }); }
  for (const [col, [n, s]] of Object.entries(TERRE)) L.push({ ...leggi({ name: n, testo: '', type_line: `Basic Land — ${s}`, oracle_text: '' }), rar: 't', co: [], tc: col, nostra: 1 }); return L;
}
