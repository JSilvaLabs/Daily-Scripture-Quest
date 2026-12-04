/* global window */
/* Daily Biblical Dig — 117 Seminary-Accurate BSB Micro-Lessons (<50 KB) */
(function (global) {
  'use strict';

  global.DBD_TEACHINGS = {
    earth: {
      qumran: [
        { id: 'eq1', cat: 'Qumran & Judea', icon: '🏜️', ref: 'Isaiah 40:3', tip: 'Qumran scribes copied Isaiah in the Judean wilderness along the Dead Sea marl terraces.' },
        { id: 'eq2', cat: 'Qumran & Judea', icon: '🏜️', ref: 'Psalm 63:1', tip: 'David prayed in the Judean desert, where limestone caves and dry wadis test thirst for God.' },
        { id: 'eq3', cat: 'Qumran & Judea', icon: '🏜️', ref: 'Matthew 3:1', tip: 'John the Baptist preached near the lower Jordan Rift, just miles north of Qumran.' },
        { id: 'eq4', cat: 'Qumran & Judea', icon: '🏜️', ref: 'Luke 10:30', tip: 'The steep descent from Jerusalem to Jericho drops over 3,300 feet through Judean limestone.' },
        { id: 'eq5', cat: 'Qumran & Judea', icon: '🏜️', ref: '1 Samuel 24:1', tip: 'En-gedi’s oasis cliffs south of Qumran sheltered David’s men in limestone strongholds.' },
        { id: 'eq6', cat: 'Qumran & Judea', icon: '🏜️', ref: 'Jeremiah 32:14', tip: 'Sealing deeds in clay jars preserved covenant records—just like Qumran’s Cave 1 jars.' },
        { id: 'eq7', cat: 'Qumran & Judea', icon: '🏜️', ref: 'Psalm 125:2', tip: 'Jerusalem sits on the central Judean ridge, ringed by protective limestone hills.' }
      ],
      jericho: [
        { id: 'ej1', cat: 'Jericho & Tunnel', icon: '🧱', ref: 'Joshua 6:20', tip: 'Tell es-Sultan sits by Elisha’s spring; mudbrick revetment walls collapsed outward in conquest strata.' },
        { id: 'ej2', cat: 'Jericho & Tunnel', icon: '🧱', ref: '2 Kings 20:20', tip: 'Hezekiah’s 533-meter Siloam Tunnel chiseled through bedrock to bring Gihon water inside Zion.' },
        { id: 'ej3', cat: 'Jericho & Tunnel', icon: '🧱', ref: '2 Chronicles 32:30', tip: 'Two quarry teams cut from opposite ends of the Siloam shaft and met underground by pickaxe sound.' },
        { id: 'ej4', cat: 'Jericho & Tunnel', icon: '🧱', ref: 'Joshua 2:15', tip: 'Rahab’s house built into the outer casemate rampart overlooked the Jordan Valley approach.' },
        { id: 'ej5', cat: 'Jericho & Tunnel', icon: '🧱', ref: '2 Kings 2:19', tip: 'Ein es-Sultan (Elisha’s Spring) still waters the oasis of Jericho below sea level.' },
        { id: 'ej6', cat: 'Jericho & Tunnel', icon: '🧱', ref: 'Luke 19:1', tip: 'Herodian Jericho sat south of the ancient tell, where Zacchaeus climbed a sycamore-fig.' },
        { id: 'ej7', cat: 'Jericho & Tunnel', icon: '🧱', ref: 'Nehemiah 3:15', tip: 'Jerusalem’s Fountain Gate and Pool of Siloam anchored Judah’s post-exilic water defenses.' }
      ],
      sinai: [
        { id: 'es1', cat: 'Egypt & Sinai', icon: '⛰️', ref: 'Exodus 3:1', tip: 'Horeb (Sinai) stands amid granite peaks and turquoise-mined sandstone wadis.' },
        { id: 'es2', cat: 'Egypt & Sinai', icon: '⛰️', ref: 'Exodus 1:11', tip: 'Goshen’s eastern Nile Delta hosted mudbrick store-cities Pithom and Rameses.' },
        { id: 'es3', cat: 'Egypt & Sinai', icon: '⛰️', ref: 'Exodus 19:18', tip: 'At Sinai, Yahweh descended in fire to ratify the Mosaic covenant with redeemed Israel.' },
        { id: 'es4', cat: 'Egypt & Sinai', icon: '⛰️', ref: 'Deuteronomy 8:15', tip: 'God led Israel through the arid Arabah and Sinai sandstone, bringing water from flinty rock.' },
        { id: 'es5', cat: 'Egypt & Sinai', icon: '⛰️', ref: 'Exodus 25:8', tip: 'The portable Tabernacle of acacia wood and gold mirrored heaven’s pattern in the wilderness.' },
        { id: 'es6', cat: 'Egypt & Sinai', icon: '⛰️', ref: 'Numbers 10:33', tip: 'From Sinai, the Ark of the Covenant went three days ahead to search out resting places.' },
        { id: 'es7', cat: 'Egypt & Sinai', icon: '⛰️', ref: 'Galatians 4:25', tip: 'Paul contrasts Mount Sinai’s law-covenant with the heavenly Jerusalem of promise.' }
      ],
      redsea: [
        { id: 'er1', cat: 'Red Sea & Malta', icon: '🌊', ref: 'Exodus 14:21', tip: 'A strong east wind drove back the Yam Suph waters all night so Israel walked on dry ground.' },
        { id: 'er2', cat: 'Red Sea & Malta', icon: '🌊', ref: 'Psalm 77:19', tip: 'God’s path was through the sea, His footprints unseen, shepherding His people like a flock.' },
        { id: 'er3', cat: 'Red Sea & Malta', icon: '🌊', ref: 'Acts 27:27', tip: 'Roman Alexandrian grain ships drifted 14 nights across the Adriatic before grounding at Malta.' },
        { id: 'er4', cat: 'Red Sea & Malta', icon: '🌊', ref: 'Acts 28:1', tip: 'St. Paul’s Bay on Malta matches Luke’s exact nautical soundings of twenty and fifteen fathoms.' },
        { id: 'er5', cat: 'Red Sea & Malta', icon: '🌊', ref: 'Mark 4:39', tip: 'Galilee’s bowl-shaped basin sits 700 feet below sea level, funneling sudden squalls.' },
        { id: 'er6', cat: 'Red Sea & Malta', icon: '🌊', ref: '1 Corinthians 10:2', tip: 'Passing through the Red Sea foreshadowed baptism into Christ’s deliverance.' },
        { id: 'er7', cat: 'Red Sea & Malta', icon: '🌊', ref: 'Psalm 107:29', tip: 'The LORD stills the storm to a whisper and guides mariners to their desired haven.' }
      ],
      berean: [
        { id: 'eb1', cat: 'Deep & Berea', icon: '🧭', ref: 'Acts 17:11', tip: 'Berea (modern Veria in Macedonia) welcomed Paul’s preaching while testing every claim by Scripture.' },
        { id: 'eb2', cat: 'Deep & Berea', icon: '🧭', ref: 'Jonah 2:6', tip: 'Jonah sank to the roots of the mountains, yet Yahweh raised his life from the pit.' },
        { id: 'eb3', cat: 'Deep & Berea', icon: '🧭', ref: 'Matthew 12:40', tip: 'Jesus cited Jonah’s three days in the deep as the prophetic sign of His resurrection.' },
        { id: 'eb4', cat: 'Deep & Berea', icon: '🧭', ref: 'Acts 16:14', tip: 'Via Egnatia linked Philippi, Thessalonica, and Berea—carrying the gospel into Europe.' },
        { id: 'eb5', cat: 'Deep & Berea', icon: '🧭', ref: 'Psalm 139:9', tip: 'Even if we settle on the farthest side of the sea, God’s right hand holds us fast.' },
        { id: 'eb6', cat: 'Deep & Berea', icon: '🧭', ref: 'Romans 15:4', tip: 'Everything written in the former Scriptures was written to instruct us in steadfast hope.' },
        { id: 'eb7', cat: 'Deep & Berea', icon: '🧭', ref: 'Revelation 21:1', tip: 'In the New Creation, the chaotic sea of rebellion is no more; God dwells with His people.' }
      ]
    },
    rock: [
      { id: 'rk1', cat: 'Foundation', icon: '🪨', ref: 'Matthew 7:24', tip: 'Hearing and obeying Christ’s words is building your house upon solid bedrock (petra).' },
      { id: 'rk2', cat: 'Foundation', icon: '🪨', ref: '1 Corinthians 10:4', tip: 'Israel drank from the spiritual Rock that followed them—and that Rock was Christ.' },
      { id: 'rk3', cat: 'Foundation', icon: '🪨', ref: '1 Peter 2:6', tip: 'God laid in Zion a chosen, precious Cornerstone; whoever trusts Him will never be put to shame.' },
      { id: 'rk4', cat: 'Foundation', icon: '🪨', ref: 'Psalm 18:2', tip: 'The LORD is my Rock (Sela), my fortress, and my deliverer—my shield and horn of salvation.' },
      { id: 'rk5', cat: 'Foundation', icon: '🪨', ref: 'Isaiah 28:16', tip: 'A tested stone, a sure foundation—the one who believes will never be shaken or panicked.' },
      { id: 'rk6', cat: 'Foundation', icon: '🪨', ref: 'Ephesians 2:20', tip: 'The Church is built on the apostles and prophets, with Christ Jesus Himself as Cornerstone.' },
      { id: 'rk7', cat: 'Foundation', icon: '🪨', ref: 'Deuteronomy 32:4', tip: 'He is the Rock (Tsur); His work is perfect, and all His ways are just and faithful.' },
      { id: 'rk8', cat: 'Foundation', icon: '🪨', ref: 'Psalm 62:2', tip: 'He alone is my rock and salvation, my fortress; I will not be greatly shaken.' },
      { id: 'rk9', cat: 'Foundation', icon: '🪨', ref: 'Luke 6:48', tip: 'The wise builder dug deep down before laying the foundation on rock so floods could not topple it.' },
      { id: 'rk10', cat: 'Foundation', icon: '🪨', ref: 'Matthew 16:18', tip: 'Upon the confession of Jesus as Messiah and Son of God, Christ builds His invincible Church.' },
      { id: 'rk11', cat: 'Foundation', icon: '🪨', ref: '1 Corinthians 3:11', tip: 'No one can lay a foundation other than the one already laid, which is Jesus Christ.' },
      { id: 'rk12', cat: 'Foundation', icon: '🪨', ref: 'Psalm 40:2', tip: 'He lifted me out of the slimy pit and set my feet upon a rock, making my steps secure.' }
    ],
    bedrock: [
      { id: 'bd1', cat: 'Covenant Bedrock', icon: '⛰️', ref: 'Jeremiah 23:29', tip: 'God’s word is like fire and like a hammer that shatters rock—nothing resists His truth.' },
      { id: 'bd2', cat: 'Covenant Bedrock', icon: '⛰️', ref: 'Hebrews 12:28', tip: 'Because we receive an unshakeable kingdom, let us offer reverent, grateful worship.' },
      { id: 'bd3', cat: 'Covenant Bedrock', icon: '⛰️', ref: 'Isaiah 50:7', tip: 'The Suffering Servant set His face like flint, confident that the Sovereign LORD vindicates.' },
      { id: 'bd4', cat: 'Covenant Bedrock', icon: '⛰️', ref: 'Psalm 119:89', tip: 'Forever, O LORD, Your word is firmly fixed in the heavens—immutable covenant bedrock.' },
      { id: 'bd5', cat: 'Covenant Bedrock', icon: '⛰️', ref: 'Matthew 24:35', tip: 'Heaven and earth will pass away, but Christ’s words will never pass away.' },
      { id: 'bd6', cat: 'Covenant Bedrock', icon: '⛰️', ref: '2 Timothy 2:19', tip: 'God’s solid foundation stands firm with this seal: The Lord knows those who are His.' },
      { id: 'bd7', cat: 'Covenant Bedrock', icon: '⛰️', ref: 'Hebrews 6:19', tip: 'Hope in God’s oath is a sure and steadfast anchor of the soul entering behind the veil.' },
      { id: 'bd8', cat: 'Covenant Bedrock', icon: '⛰️', ref: 'Malachi 3:6', tip: '“I, the LORD, do not change; therefore you, O sons of Jacob, are not consumed.”' },
      { id: 'bd9', cat: 'Covenant Bedrock', icon: '⛰️', ref: 'Romans 8:38', tip: 'Neither death nor life nor powers can separate believers from God’s love in Christ Jesus.' },
      { id: 'bd10', cat: 'Covenant Bedrock', icon: '⛰️', ref: 'James 1:12', tip: 'Blessed is the one who perseveres under trial, receiving the promised crown of life.' }
    ],
    gold: [
      { id: 'gd1', cat: 'Kingdom Gold', icon: '💎', ref: 'Proverbs 3:14', tip: 'Wisdom’s profit surpasses silver, and her yield outvalues fine refined gold.' },
      { id: 'gd2', cat: 'Kingdom Gold', icon: '💎', ref: 'Psalm 19:10', tip: 'The ordinances of the LORD are more desirable than much pure gold and sweeter than honey.' },
      { id: 'gd3', cat: 'Kingdom Gold', icon: '💎', ref: 'Matthew 13:44', tip: 'The kingdom of heaven is like treasure hidden in a field—worth selling all in joy to possess.' },
      { id: 'gd4', cat: 'Kingdom Gold', icon: '💎', ref: '1 Peter 1:7', tip: 'Tested faith is far more precious than perishable gold refined by fire, bringing praise at Christ’s return.' },
      { id: 'gd5', cat: 'Kingdom Gold', icon: '💎', ref: 'Job 23:10', tip: 'He knows the way I take; when He has tested me, I will come forth as pure gold.' },
      { id: 'gd6', cat: 'Kingdom Gold', icon: '💎', ref: 'Proverbs 8:10', tip: 'Receive instruction rather than silver, and knowledge rather than choice gold.' },
      { id: 'gd7', cat: 'Kingdom Gold', icon: '💎', ref: 'Colossians 2:3', tip: 'In Christ are hidden all the treasures of wisdom and knowledge.' },
      { id: 'gd8', cat: 'Kingdom Gold', icon: '💎', ref: '2 Corinthians 4:7', tip: 'We carry gospel treasure in fragile jars of clay so the surpassing power is seen as God’s.' },
      { id: 'gd9', cat: 'Kingdom Gold', icon: '💎', ref: 'Psalm 119:72', tip: 'The law from Your mouth is better to me than thousands of pieces of gold and silver.' },
      { id: 'gd10', cat: 'Kingdom Gold', icon: '💎', ref: 'Revelation 3:18', tip: 'Christ counsels believers to obtain gold refined by fire—genuine, enduring devotion.' }
    ],
    scroll: [
      { id: 'sc1', cat: 'Canon & Languages', icon: '📜', ref: '2 Timothy 3:16', tip: 'Theopneustos (“God-breathed”): Scripture originates directly from God’s creative breath.' },
      { id: 'sc2', cat: 'Canon & Languages', icon: '📜', ref: 'Psalm 136:1', tip: 'Hesed (Hebrew): covenant-keeping, steadfast, loyal love that endures forever.' },
      { id: 'sc3', cat: 'Canon & Languages', icon: '📜', ref: 'John 1:1', tip: 'Logos (Greek): the eternal Word who was with God, was God, and became flesh.' },
      { id: 'sc4', cat: 'Canon & Languages', icon: '📜', ref: 'Isaiah 40:8', tip: 'Dead Sea Scroll 1QIsa-a (c. 125 BC) preserves Isaiah virtually identical to medieval Hebrew texts.' },
      { id: 'sc5', cat: 'Canon & Languages', icon: '📜', ref: 'John 18:31', tip: 'Papyrus P52 (Rylands, c. AD 125) is the earliest known NT fragment, bearing John 18.' },
      { id: 'sc6', cat: 'Canon & Languages', icon: '📜', ref: 'Romans 16:25', tip: 'Papyrus P46 (c. AD 200) preserves nearly all of Paul’s epistles within a century of writing.' },
      { id: 'sc7', cat: 'Canon & Languages', icon: '📜', ref: 'Luke 1:1', tip: 'Papyrus P75 (Bodmer, c. AD 175–225) unites Luke and John in crisp early codex text.' },
      { id: 'sc8', cat: 'Canon & Languages', icon: '📜', ref: 'Deuteronomy 4:2', tip: 'The Masoretes counted every word and letter of the Hebrew Bible to guard against copying drift.' },
      { id: 'sc9', cat: 'Canon & Languages', icon: '📜', ref: 'Genesis 1:1', tip: 'Bereshit bara Elohim: singular verb “created” with plural-form Elohim proclaims one Creator.' },
      { id: 'sc10', cat: 'Canon & Languages', icon: '📜', ref: 'John 19:30', tip: 'Tetelestai (“It is finished”): perfect tense meaning paid in full with permanent effect.' },
      { id: 'sc11', cat: 'Canon & Languages', icon: '📜', ref: 'Habakkuk 2:4', tip: 'Emunah (“faithfulness/faith”): the righteous live by steadfast trust in God’s promise.' },
      { id: 'sc12', cat: 'Canon & Languages', icon: '📜', ref: 'Genesis 1:2', tip: 'Ruach Elohim: the Spirit of God hovered over the waters—breath, wind, and life-giver.' }
    ],
    oil: [
      { id: 'ol1', cat: 'Illumination', icon: '🪔', ref: 'Psalm 119:105', tip: 'God’s Word is a clay-lamp at our feet—giving enough light for the next faithful step.' },
      { id: 'ol2', cat: 'Illumination', icon: '🪔', ref: 'Matthew 25:4', tip: 'The wise bridesmaids carried extra flasks of oil—prepared endurance for the Bridegroom’s coming.' },
      { id: 'ol3', cat: 'Illumination', icon: '🪔', ref: 'Zechariah 4:6', tip: 'Not by might nor by power, but by My Spirit, says the LORD of Hosts—golden lampstand supply.' },
      { id: 'ol4', cat: 'Illumination', icon: '🪔', ref: 'Exodus 27:20', tip: 'Israel brought pure beaten olive oil so the Tabernacle menorah would burn continually.' },
      { id: 'ol5', cat: 'Illumination', icon: '🪔', ref: '1 John 2:27', tip: 'The anointing you received from Him abides in you, teaching truth in harmony with Scripture.' },
      { id: 'ol6', cat: 'Illumination', icon: '🪔', ref: 'John 14:26', tip: 'The Helper, the Holy Spirit, teaches all things and brings Christ’s words to remembrance.' },
      { id: 'ol7', cat: 'Illumination', icon: '🪔', ref: 'Ephesians 1:18', tip: 'Paul prays the eyes of your heart be enlightened to grasp the hope of His calling.' },
      { id: 'ol8', cat: 'Illumination', icon: '🪔', ref: '2 Corinthians 4:6', tip: 'The God who said “Let light shine out of darkness” shone into our hearts to reveal Christ.' },
      { id: 'ol9', cat: 'Illumination', icon: '🪔', ref: 'Proverbs 6:23', tip: 'For the commandment is a lamp, the teaching a light, and corrective discipline the way of life.' },
      { id: 'ol10', cat: 'Illumination', icon: '🪔', ref: 'Revelation 4:5', tip: 'Seven blazing lamps before the throne signify the fullness of the Spirit’s illuminating presence.' }
    ],
    boulder: [
      { id: 'bl1', cat: 'Discernment', icon: '⚠️', ref: '1 Corinthians 10:12', tip: 'Whoever thinks they stand firm must watch carefully so they do not fall into sudden temptation.' },
      { id: 'bl2', cat: 'Discernment', icon: '⚠️', ref: 'Proverbs 22:3', tip: 'The prudent see danger ahead and take shelter, while the simple keep going and suffer loss.' },
      { id: 'bl3', cat: 'Discernment', icon: '⚠️', ref: 'Romans 14:13', tip: 'Resolve never to place a stumbling block or boulder in a brother’s or sister’s path.' },
      { id: 'bl4', cat: 'Discernment', icon: '⚠️', ref: '1 Peter 5:8', tip: 'Be sober-minded and alert; your adversary prowls looking for unguarded ground.' },
      { id: 'bl5', cat: 'Discernment', icon: '⚠️', ref: 'Matthew 26:41', tip: 'Watch and pray so you will not enter temptation; the spirit is willing, the flesh is weak.' },
      { id: 'bl6', cat: 'Discernment', icon: '⚠️', ref: '1 Thessalonians 5:21', tip: 'Test all things carefully; hold fast to what is good and reject every counterfeit.' },
      { id: 'bl7', cat: 'Discernment', icon: '⚠️', ref: 'Proverbs 4:26', tip: 'Give careful thought to the paths for your feet, and all your ways will be established.' },
      { id: 'bl8', cat: 'Discernment', icon: '⚠️', ref: 'Ephesians 5:15', tip: 'Walk carefully—not as unwise, but as wise, making the best use of every moment.' },
      { id: 'bl9', cat: 'Discernment', icon: '⚠️', ref: 'Hebrews 12:1', tip: 'Throw off every encumbrance and entangling sin to run the race marked out before us.' },
      { id: 'bl10', cat: 'Discernment', icon: '⚠️', ref: 'Jude 1:24', tip: 'To Him who is able to keep you from stumbling and present you blameless before His glory!' }
    ],
    relic: [
      { id: 'rl0', cat: 'Archaeology', icon: '🏺', ref: 'Isaiah 40:8', tip: 'Great Isaiah Scroll (1QIsa-a): 24-foot leather scroll from Qumran Cave 1 proving OT fidelity.' },
      { id: 'rl1', cat: 'Archaeology', icon: '🏺', ref: '2 Timothy 3:16', tip: 'Qumran Linen Scroll Jar: tall cylindrical clay jar that kept 2,000-year-old scrolls dry.' },
      { id: 'rl2', cat: 'Archaeology', icon: '🏺', ref: 'Numbers 6:24', tip: 'Ketef Hinnom Silver Scroll (c. 600 BC): oldest biblical text ever unearthed, bearing Aaron’s blessing.' },
      { id: 'rl3', cat: 'Archaeology', icon: '🏺', ref: 'Psalm 119:105', tip: 'Herodian Oil Lamp: wheel-made pinched-nozzle limestone/clay lamp used in 1st-century Judea.' },
      { id: 'rl4', cat: 'Archaeology', icon: '🏺', ref: 'Joshua 1:9', tip: 'Jericho Mudbrick Rampart: collapsed red-brick wall evidence along the base of Tell es-Sultan.' },
      { id: 'rl5', cat: 'Archaeology', icon: '🏺', ref: 'Isaiah 55:8', tip: 'Siloam Tunnel Inscription: paleo-Hebrew plaque commemorating Hezekiah’s 701 BC water breakthrough.' },
      { id: 'rl6', cat: 'Archaeology', icon: '🏺', ref: '2 Samuel 7:16', tip: 'Tel Dan Stele (9th c. BC): Aramaic basalt inscription explicitly naming “House of David” (Bytdwd).' },
      { id: 'rl7', cat: 'Archaeology', icon: '🏺', ref: '2 Chronicles 7:14', tip: 'Hezekiah Royal Bulla: Ophel clay seal reading “Belonging to Hezekiah son of Ahaz, king of Judah.”' },
      { id: 'rl8', cat: 'Archaeology', icon: '🏺', ref: 'Exodus 15:2', tip: 'Merneptah Stele (c. 1208 BC): earliest non-biblical monument mentioning “Israel” in Canaan.' },
      { id: 'rl9', cat: 'Archaeology', icon: '🏺', ref: 'Exodus 34:28', tip: 'Proto-Sinaitic Tablet: early Semitic consonantal alphabet carved at Serabit el-Khadim in Sinai.' },
      { id: 'rl10', cat: 'Archaeology', icon: '🏺', ref: 'Ezra 7:10', tip: 'Cyrus Cylinder (539 BC): Persian decree corroborating Cyrus’s policy of returning exiles and temples.' },
      { id: 'rl11', cat: 'Archaeology', icon: '🏺', ref: 'Jeremiah 29:11', tip: 'Lachish Letters: 588 BC ink ostraca written by Judahite outposts just before Babylon’s siege.' },
      { id: 'rl12', cat: 'Archaeology', icon: '🏺', ref: 'Exodus 14:14', tip: 'Red Sea Chariot Emblem: recalls Pharaoh’s pursuing chariot wheels bogged and swallowed in the sea.' },
      { id: 'rl13', cat: 'Archaeology', icon: '🏺', ref: 'Mark 10:45', tip: 'Sea of Galilee Boat (1st c. AD): 27-foot cedar-and-oak fishing vessel preserved in Ginosar mud.' },
      { id: 'rl14', cat: 'Archaeology', icon: '🏺', ref: 'Acts 20:24', tip: 'Alexandrian Lead Anchor: Roman heavy-stock anchor style cast off Malta during Paul’s voyage.' },
      { id: 'rl15', cat: 'Archaeology', icon: '🏺', ref: 'John 19:30', tip: 'Pilate Stone (Caesarea Maritima): limestone block inscribed “Pontius Pilatus, Prefect of Judea.”' },
      { id: 'rl16', cat: 'Archaeology', icon: '🏺', ref: 'Jonah 2:9', tip: 'Joppa Mariner Compass: evokes Jonah’s flight from Joppa harbor and vow of thanksgiving.' },
      { id: 'rl17', cat: 'Archaeology', icon: '🏺', ref: 'Acts 17:11', tip: 'Berean Codex Seal: symbol of believers who examine the Scriptures daily to verify truth.' }
    ],
    checkpoint: [
      { id: 'cp1', cat: 'Selah & Sabbath', icon: '⚓', ref: 'Exodus 20:8', tip: 'Remember the Sabbath day to keep it holy—rest affirms God, not toil, sustains life.' },
      { id: 'cp2', cat: 'Selah & Sabbath', icon: '⚓', ref: 'Psalm 23:2', tip: 'The Good Shepherd makes us lie down in green pastures and restores our weary soul.' },
      { id: 'cp3', cat: 'Selah & Sabbath', icon: '⚓', ref: 'Matthew 11:28', tip: '“Come to Me, all you who are weary and burdened, and I will give you rest.”' },
      { id: 'cp4', cat: 'Selah & Sabbath', icon: '⚓', ref: 'Hebrews 4:9', tip: 'A Sabbath rest remains for God’s people—ceasing from self-reliance to trust Christ’s finished work.' },
      { id: 'cp5', cat: 'Selah & Sabbath', icon: '⚓', ref: 'Psalm 46:10', tip: '“Be still (raphah—let go) and know that I am God; I will be exalted among the nations.”' },
      { id: 'cp6', cat: 'Selah & Sabbath', icon: '⚓', ref: 'Isaiah 30:15', tip: 'In repentance and rest is your salvation; in quietness and trust is your strength.' },
      { id: 'cp7', cat: 'Selah & Sabbath', icon: '⚓', ref: 'Mark 6:31', tip: 'Jesus invited exhausted disciples: “Come away by yourselves to a quiet place and rest awhile.”' },
      { id: 'cp8', cat: 'Selah & Sabbath', icon: '⚓', ref: 'Joshua 24:15', tip: 'Covenant renewal at Shechem: “Choose this day whom you will serve—as for me, the LORD.”' },
      { id: 'cp9', cat: 'Selah & Sabbath', icon: '⚓', ref: 'Lamentations 3:22', tip: 'The LORD’s loving devotion never ceases; His mercies are new every morning.' },
      { id: 'cp10', cat: 'Selah & Sabbath', icon: '⚓', ref: 'Psalm 62:5', tip: 'Rest in God alone, O my soul, for my hope comes from Him—Selah!' }
    ]
  };
})(window);
