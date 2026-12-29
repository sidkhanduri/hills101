/* ==========================================================================
   Hills101 — Authentic Uttarakhand Package Itineraries
   Each itinerary strictly matches the Days / Nights badge on its card.
   ========================================================================== */

(function () {
  "use strict";

  const DATA = {
    /* -------------------- TREKKING PACKAGES (13) -------------------- */
    "Chopta Chandrishila Trek": {
      category: "Uttarakhand Trek",
      duration: "4 Nights / 5 Days",
      altitude: "13,123 ft (4,000 m)",
      difficulty: "Easy – Moderate",
      season: "Mar – Jun, Oct – Dec",
      route: "Rishikesh · Sari · Deoria Tal · Chopta · Tungnath · Chandrashila",
      days: [
        { day: "Day 1", title: "Rishikesh / Dehradun to Sari Village", meta: "200 km drive · 7–8 hrs · 6,600 ft", desc: "Scenic drive along the Alaknanda and Mandakini rivers passing Devprayag and Rudraprayag confluences. Reach Sari village by evening for dinner and guesthouse/camp stay." },
        { day: "Day 2", title: "Sari Village to Deoria Tal Lake", meta: "3 km trek · 2 hrs · 7,840 ft", desc: "Steady forest hike up to the mirror-like alpine lake of Deoria Tal. Spend the afternoon photographing the Chaukhamba massif reflected on the water. Overnight camp near the lake." },
        { day: "Day 3", title: "Deoria Tal to Chopta via Rohini Bugyal", meta: "12 km trek · 6–7 hrs · 8,790 ft", desc: "Walk an undulating ridge through dense rhododendron, oak, and silver birch forests with glimpses of Kedar Dome and Chaukhamba. Arrive at Chopta meadows for overnight camp." },
        { day: "Day 4", title: "Chopta – Tungnath – Chandrashila Summit – Chopta", meta: "10 km round trek · 6–7 hrs · 13,123 ft", desc: "Early start on a paved trail to the ancient Tungnath shrine (12,070 ft), then climb steeply to Chandrashila top for 360° sunrise views of Nanda Devi, Trishul, and Kedarnath peaks. Return to Chopta." },
        { day: "Day 5", title: "Chopta to Rishikesh / Dehradun", meta: "210 km drive · 7–8 hrs", desc: "After breakfast, descend along the Mandakini valley back to Rishikesh or Dehradun, arriving by late afternoon/evening." }
      ]
    },

    "Har Ki Dun Trek": {
      category: "Uttarakhand Trek",
      duration: "7 Nights / 8 Days",
      altitude: "11,675 ft (3,560 m)",
      difficulty: "Moderate",
      season: "Apr – Jun, Sep – Nov",
      route: "Dehradun · Sankri · Taluka · Seema · Kalkattiyadhar · Har Ki Dun",
      days: [
        { day: "Day 1", title: "Dehradun to Sankri Base Village", meta: "210 km drive · 8–9 hrs · 6,400 ft", desc: "Drive via Mussoorie, Purola, and Mori along the Tons river into Govind Pashu Vihar National Park. Reach Sankri by dusk for overnight stay." },
        { day: "Day 2", title: "Sankri to Taluka (drive) & trek to Puani Garaat", meta: "12 km drive + 10 km trek · 5–6 hrs · 8,300 ft", desc: "Short mountain drive to Taluka, then hike beside the roaring Supin river through walnut, deodar, and pine groves to Puani Garaat campsite." },
        { day: "Day 3", title: "Puani Garaat to Kalkattiyadhar", meta: "8 km trek · 5–6 hrs · 9,800 ft", desc: "Cross wooden bridges below the ancient terraced village of Osla. Climb gradually across open alpine slopes with views of Black Peak and Bandarpoonch." },
        { day: "Day 4", title: "Kalkattiyadhar to Har Ki Dun Valley & Return", meta: "10 km round trek · 6–7 hrs · 11,675 ft", desc: "Enter the cradle-shaped valley of Har Ki Dun beneath the dramatic Swargarohini peaks and Jaundhar Glacier. Explore the valley meadows before returning to Kalkattiyadhar (or camp at Har Ki Dun)." },
        { day: "Day 5", title: "Exploration Day — Jaundhar Glacier / Ruinsara Trail", meta: "Optional 6–8 km · Acclimatization & views", desc: "Relaxed alpine day to hike toward the Jaundhar Glacier viewpoint or explore side streams and high meadows with unobstructed Himalayan panoramas." },
        { day: "Day 6", title: "Kalkattiyadhar to Puani Garaat / Seema", meta: "8 km descent · 4–5 hrs · 8,300 ft", desc: "Retrace the valley trail down past Osla village and riverside boulder fields to Puani Garaat or Seema camp." },
        { day: "Day 7", title: "Puani Garaat to Taluka & drive to Sankri", meta: "10 km trek + 12 km drive · 5–6 hrs", desc: "Final hike along the Supin river to Taluka, followed by a short transfer to Sankri. Celebrate the trek with a warm dinner at the base village." },
        { day: "Day 8", title: "Sankri to Dehradun", meta: "210 km drive · 8–9 hrs", desc: "Early breakfast and departure through pine hills back to Dehradun by evening." }
      ]
    },

    "Dayara Bugyal Trek": {
      category: "Uttarakhand Trek",
      duration: "4 Nights / 5 Days",
      altitude: "11,811 ft (3,600 m)",
      difficulty: "Easy – Moderate",
      season: "Year-round (Snow: Dec – Mar)",
      route: "Dehradun · Raithal · Gui · Chilapada · Dayara Bugyal · Barsu",
      days: [
        { day: "Day 1", title: "Dehradun to Raithal Village", meta: "185 km drive · 7–8 hrs · 7,100 ft", desc: "Scenic drive along the Bhagirathi river past Uttarkashi to the traditional Garhwali village of Raithal. Homestay dinner and overnight rest." },
        { day: "Day 2", title: "Raithal to Gui Campsite", meta: "4 km trek · 3–4 hrs · 9,500 ft", desc: "Ascend gently through dense oak and rhododendron woods to a quiet forest clearing at Gui with views of Srikanth and Gangotri peaks." },
        { day: "Day 3", title: "Gui to Dayara Bugyal (via Chilapada) & Back to Gui", meta: "8 km round trek · 5–6 hrs · 11,811 ft", desc: "Climb above the tree line onto the vast undulating meadows of Dayara Bugyal — sweeping vistas of Bandarpoonch, Black Peak, and Draupadi Ka Danda. Descend to Gui camp." },
        { day: "Day 4", title: "Gui to Barnala Tal & Barsu / Raithal", meta: "5–6 km trek · 3–4 hrs · 7,400 ft", desc: "Follow the peaceful trail down through alpine glades and Barnala lake back to Raithal or Barsu village for a relaxing final mountain evening." },
        { day: "Day 5", title: "Raithal / Barsu to Dehradun", meta: "185 km drive · 7–8 hrs", desc: "After breakfast, drive back through Uttarkashi and Tehri valley arriving in Dehradun by evening." }
      ]
    },

    "Valley of Flowers Trek": {
      category: "Uttarakhand Trek",
      duration: "6 Nights / 7 Days",
      altitude: "14,200 ft (4,329 m)",
      difficulty: "Moderate",
      season: "Jul – Sep (Monsoon Bloom)",
      route: "Haridwar · Govindghat · Ghangaria · Valley of Flowers · Hemkund Sahib",
      days: [
        { day: "Day 1", title: "Haridwar / Rishikesh to Joshimath / Govindghat", meta: "275 km drive · 9–10 hrs · 6,000 ft", desc: "Follow the Alaknanda gorge through Devprayag, Rudraprayag, and Karnaprayag to Joshimath or Govindghat. Overnight hotel stay." },
        { day: "Day 2", title: "Govindghat to Poolna (drive) & trek to Ghangaria", meta: "4 km drive + 9 km trek · 5–6 hrs · 10,000 ft", desc: "Begin at Poolna along the Pushpawati river past Bhyundar village. Climb steadily to Ghangaria, the serene base camp for both Valley of Flowers and Hemkund Sahib." },
        { day: "Day 3", title: "Ghangaria to Valley of Flowers & Return", meta: "8 km round trek · 5–6 hrs · 11,500 ft", desc: "Enter the UNESCO Biosphere Reserve carpeted with hundreds of rare Himalayan wildflowers — blue poppies, brahma kamal, and orchids — framed by misty peaks. Return to Ghangaria." },
        { day: "Day 4", title: "Ghangaria to Hemkund Sahib & Return", meta: "12 km round trek · 7–8 hrs · 14,200 ft", desc: "Steep climb up to the sacred glacial lake and Gurudwara of Hemkund Sahib beneath seven snow peaks. Take time for darshan before descending back to Ghangaria." },
        { day: "Day 5", title: "Ghangaria to Poolna & drive to Joshimath", meta: "9 km trek + 4 km drive · 5 hrs", desc: "Retrace the stone pathway down along the river valley to Poolna and transfer to Joshimath for a restful evening." },
        { day: "Day 6", title: "Joshimath Local Sightseeing / Badrinath Excursion", meta: "Optional visit · 46 km", desc: "Buffer and recovery day with an optional drive to Badrinath Temple and Mana village (last Indian village on the border) or visit Auli viewpoints." },
        { day: "Day 7", title: "Joshimath to Haridwar / Rishikesh", meta: "275 km drive · 9–10 hrs", desc: "Early morning departure through the Panch Prayag valleys back to Haridwar/Rishikesh by evening." }
      ]
    },

    "Auli with Kuari Pass": {
      category: "Uttarakhand Trek",
      duration: "8 Nights / 9 Days",
      altitude: "12,516 ft (3,815 m)",
      difficulty: "Moderate",
      season: "Oct – Mar (Snow), Apr – Jun",
      route: "Haridwar · Joshimath · Auli · Gorson · Tali · Khullara · Kuari Pass",
      days: [
        { day: "Day 1", title: "Haridwar / Rishikesh to Joshimath", meta: "265 km drive · 9 hrs · 6,150 ft", desc: "Drive along the Alaknanda river witnessing the scenic confluences of Garhwal. Evening arrival and overnight stay in Joshimath." },
        { day: "Day 2", title: "Joshimath to Auli & trek to Gorson Bugyal", meta: "13 km drive + 4 km trek · 3 hrs · 10,000 ft", desc: "Ascend to Auli ski slopes (by road or cable car), then enjoy a gentle walk onto the expansive alpine meadow of Gorson Bugyal facing Nanda Devi." },
        { day: "Day 3", title: "Gorson Bugyal to Tali Forest Camp", meta: "6 km trek · 4 hrs · 11,050 ft", desc: "Traverse snow-lined oak ridges and quiet clearings to reach Tali Lake campsite sheltered by tall evergreens." },
        { day: "Day 4", title: "Tali Camp to Khullara Meadow", meta: "5 km trek · 3–4 hrs · 11,100 ft", desc: "Follow the historic Curzon Trail with dramatic close-up views of Dronagiri, Kamet, and Hathi–Ghoda peaks. Settle into Khullara camp." },
        { day: "Day 5", title: "Khullara – Kuari Pass Summit – Khullara", meta: "10 km round trek · 6–7 hrs · 12,516 ft", desc: "Summit day climbing switchbacks to the storied Kuari Pass ridge. Soak in a vast amphitheater of 7,000m Garhwal summits before returning to Khullara." },
        { day: "Day 6", title: "Khullara to Dhak Village & drive to Joshimath", meta: "12 km descent + 15 km drive · 6 hrs", desc: "Descend through terraced mountain villages (Tugasi & Dhak) meeting local shepherds, then drive back to Joshimath for a hot shower and hotel stay." },
        { day: "Day 7", title: "Joshimath – Auli Leisure & Rope Way Day", meta: "Acclimatization / exploration", desc: "Spend a relaxed day exploring Auli's ski viewpoints, Artificial Lake, and Joshimath's ancient Narsingh Temple." },
        { day: "Day 8", title: "Joshimath to Devprayag / Rishikesh", meta: "245 km drive · 8 hrs", desc: "Drive partway back down the valley, stopping at Karnaprayag and Devprayag sangam. Overnight stay near Rishikesh." },
        { day: "Day 9", title: "Rishikesh Morning & Departure to Haridwar", meta: "Local morning + short transfer", desc: "Optional morning stroll along the Ganga ghats before drop-off at Haridwar / Dehradun." }
      ]
    },

    "Kedarkantha Peak Trek": {
      category: "Uttarakhand Trek",
      duration: "4 Nights / 5 Days",
      altitude: "12,500 ft (3,810 m)",
      difficulty: "Easy – Moderate",
      season: "Dec – Apr (Best Winter Trek)",
      route: "Dehradun · Sankri · Juda Ka Talab · Kedarkantha Base · Summit",
      days: [
        { day: "Day 1", title: "Dehradun to Sankri Base Village", meta: "210 km drive · 8–9 hrs · 6,400 ft", desc: "Drive through Mussoorie, Naugaon, Purola, and Mori into the upper Tons valley. Arrive in Sankri by dusk for briefing and overnight stay." },
        { day: "Day 2", title: "Sankri to Juda Ka Talab", meta: "4 km trek · 4–5 hrs · 9,100 ft", desc: "Climb through pine, maple, and oak forests to the picturesque forest clearing and frozen-in-winter lake of Juda Ka Talab. Overnight camp under the stars." },
        { day: "Day 3", title: "Juda Ka Talab to Kedarkantha Base Camp", meta: "4 km trek · 3–4 hrs · 11,250 ft", desc: "Short, crisp hike climbing above the tree line onto open snow meadows with sweeping views of Swargarohini, Kala Nag, and Bandarpoonch." },
        { day: "Day 4", title: "Base Camp – Kedarkantha Summit – Hargaon / Juda Ka Talab", meta: "9 km trek · 7–8 hrs · 12,500 ft", desc: "Pre-dawn alpine push to reach the summit for golden sunrise over 13 Himalayan peaks. Descend carefully back to Hargaon or Juda Ka Talab camp." },
        { day: "Day 5", title: "Hargaon to Sankri & drive to Dehradun", meta: "4–6 km trek + 210 km drive", desc: "Morning descent to Sankri for breakfast, followed by the return drive to Dehradun arriving by evening." }
      ]
    },

    "Rupin Pass Trek": {
      category: "Uttarakhand Trek",
      duration: "7 Nights / 8 Days",
      altitude: "15,250 ft (4,650 m)",
      difficulty: "Moderate – Difficult",
      season: "May – Jun, Sep – Oct",
      route: "Dehradun · Dhaula · Sewa · Jhaka · Saruwas Thatch · Dhanderas · Rupin Pass · Sangla",
      days: [
        { day: "Day 1", title: "Dehradun to Dhaula Base Camp", meta: "210 km drive · 9 hrs · 5,500 ft", desc: "Drive through Mussoorie, Purola, and Mori along the Rupin river valley to the trek starting point at Dhaula." },
        { day: "Day 2", title: "Dhaula to Sewa Village", meta: "11 km trek · 5–6 hrs · 6,300 ft", desc: "Cross over the Rupin river through orchards and terraced fields to Sewa, home to the unique Kinnauri-style temple." },
        { day: "Day 3", title: "Sewa to Jhaka (Hanging Village)", meta: "9 km trek · 6 hrs · 8,700 ft", desc: "Enter Himachal Pradesh and climb steadily through pine forests and steep gorges to reach the dramatic cliffside village of Jhaka." },
        { day: "Day 4", title: "Jhaka to Saruwas Thatch", meta: "6 km trek · 5 hrs · 11,150 ft", desc: "Cross snow bridges and alpine streams ascending into the U-shaped valley below the towering lower waterfall." },
        { day: "Day 5", title: "Saruwas Thatch to Dhanderas Thatch", meta: "5 km trek · 4 hrs · 11,680 ft", desc: "Walk alongside vibrant alpine blooms directly toward the base of the dramatic three-tier Rupin Waterfall." },
        { day: "Day 6", title: "Dhanderas Thatch to Upper Waterfall Camp", meta: "4 km steep climb · 5 hrs · 13,120 ft", desc: "Climb beside the roaring waterfall to the high snowfield camp nestled in an amphitheater of sheer rock walls." },
        { day: "Day 7", title: "Upper Waterfall – Rupin Pass – Ronti Gad", meta: "12 km trek · 9–10 hrs · 15,250 ft", desc: "Early pre-dawn push up the steep snow gully to cross the exhilarating Rupin Pass. Descend swiftly into the Sangla valley to Ronti Gad campsite." },
        { day: "Day 8", title: "Ronti Gad to Sangla & Departure", meta: "12 km descent · 6 hrs · 8,900 ft", desc: "Easy final descent overlooking Kinner Kailash peaks down to Sangla village for onward travel." }
      ]
    },

    "Satopanth Tal Trek": {
      category: "Uttarakhand Trek",
      duration: "5 Nights / 6 Days",
      altitude: "15,100 ft (4,600 m)",
      difficulty: "Moderate – Difficult",
      season: "May – Jun, Sep – Oct",
      route: "Haridwar · Badrinath · Mana · Laxmiban · Chakrateerth · Satopanth Tal",
      days: [
        { day: "Day 1", title: "Haridwar / Dehradun to Badrinath", meta: "295 km drive · 9–10 hrs · 10,429 ft", desc: "Scenic drive up the Alaknanda valley via Joshimath to the sacred town of Badrinath. Evening darshan at Badrinath Temple." },
        { day: "Day 2", title: "Badrinath – Mana Village – Laxmiban", meta: "8 km trek · 5 hrs · 12,000 ft", desc: "Pass Mana (the last Indian village), Vasudhara Falls viewpoint, and rock-strewn Alaknanda trails to reach the birch-lined campsite of Laxmiban." },
        { day: "Day 3", title: "Laxmiban to Chakrateerth", meta: "7 km trek · 5–6 hrs · 13,658 ft", desc: "Navigate boulder fields and glacial moraines along Sahasradhara with striking views of Chaukhamba, Neelkanth, and Balakun peaks." },
        { day: "Day 4", title: "Chakrateerth – Satopanth Tal – Chakrateerth", meta: "10 km round trek · 6–7 hrs · 15,100 ft", desc: "Ascend steadily over moraine ridges to the serene emerald triangular lake of Satopanth Tal beneath Mount Chaukhamba. Return to Chakrateerth camp." },
        { day: "Day 5", title: "Chakrateerth to Mana & Badrinath", meta: "15 km descent · 7–8 hrs · 10,429 ft", desc: "Retrace your steps down through Laxmiban past Vasudhara Falls back to Mana village and Badrinath for a warm overnight stay." },
        { day: "Day 6", title: "Badrinath to Haridwar / Dehradun", meta: "295 km drive · 9–10 hrs", desc: "Early breakfast and return drive along the Garhwal valleys to Haridwar/Dehradun." }
      ]
    },

    "Nagtibba Trek": {
      category: "Uttarakhand Trek",
      duration: "1 Night / 2 Days",
      altitude: "9,915 ft (3,022 m)",
      difficulty: "Easy (Beginner Friendly)",
      season: "Year-round (Snow: Jan – Feb)",
      route: "Dehradun · Mussoorie · Pantwari · Nagtibba Base Camp · Summit",
      days: [
        { day: "Day 1", title: "Dehradun to Pantwari & trek to Base Camp", meta: "90 km drive + 5 km trek · 1.5 hrs drive / 4 hrs hike", desc: "Morning drive via Mussoorie and Kempty Falls to Pantwari. Trek uphill through terraced fields and oak forests to reach Nagtibba base camp (8,400 ft) for sunset, bonfire, and overnight camping." },
        { day: "Day 2", title: "Nagtibba Summit Sunrise – Pantwari – Dehradun", meta: "8 km round trek + 90 km drive · 9,915 ft", desc: "Early climb through dense deodar forest to Nagtibba summit for panoramic sunrise views of Bandarpoonch, Swargarohini, and Gangotri peaks. Descend to Pantwari and drive back to Dehradun by evening." }
      ]
    },

    "Roopkund Trek": {
      category: "Uttarakhand Trek",
      duration: "7 Nights / 8 Days",
      altitude: "15,750 ft (4,800 m)",
      difficulty: "Moderate – Difficult",
      season: "May – Jun, Sep – Oct",
      route: "Dehradun · Lohajung · Didna · Ali & Bedni Bugyal · Patar Nachauni · Bhagwabasa · Roopkund",
      days: [
        { day: "Day 1", title: "Dehradun / Rishikesh to Lohajung", meta: "280 km drive · 9–10 hrs · 7,660 ft", desc: "Full-day mountain drive past Karnaprayag and Dewal to the picturesque trek base of Lohajung." },
        { day: "Day 2", title: "Lohajung to Didna Village", meta: "6 km trek · 4–5 hrs · 8,045 ft", desc: "Descend to the Neel Ganga river bridge and climb gently to the quiet Garhwali hamlet of Didna. Overnight homestay/camp." },
        { day: "Day 3", title: "Didna Village to Ali Bugyal", meta: "8 km trek · 5–6 hrs · 11,320 ft", desc: "Steep climb through oak and birch forests breaking out onto the sweeping emerald meadows of Ali Bugyal." },
        { day: "Day 4", title: "Ali Bugyal to Patar Nachauni (via Bedni Bugyal)", meta: "7 km trek · 5–6 hrs · 12,810 ft", desc: "Walk across the breathtaking twin bugyals past Bedni Kund with towering Trishul and Nanda Ghunti views before camping at Patar Nachauni." },
        { day: "Day 5", title: "Patar Nachauni to Bhagwabasa", meta: "4 km steep trek · 4 hrs · 14,115 ft", desc: "Ascend past the Kalu Vinayak shrine (14,300 ft) down into the rocky alpine bowl of Bhagwabasa." },
        { day: "Day 6", title: "Bhagwabasa – Roopkund Lake – Patar Nachauni", meta: "10 km trek · 6–7 hrs · 15,750 ft", desc: "Pre-dawn climb over snowfields to the storied glacial lake of Roopkund right beneath Mount Trishul. Optional peek at Junargali before descending to Patar Nachauni." },
        { day: "Day 7", title: "Patar Nachauni to Lohajung (via Wan)", meta: "10 km descent + short drive · 6 hrs", desc: "Descend past Gehroli Patal and ancient oak trees to Wan village, then transfer back to Lohajung for a celebratory evening." },
        { day: "Day 8", title: "Lohajung to Dehradun / Rishikesh", meta: "280 km drive · 9–10 hrs", desc: "Early departure along the Pindar and Alaknanda river valleys back to Dehradun/Rishikesh." }
      ]
    },

    "Rudranath Trek": {
      category: "Uttarakhand Trek",
      duration: "7 Nights / 8 Days",
      altitude: "11,800 ft (3,600 m)",
      difficulty: "Moderate – Difficult",
      season: "May – Jun, Sep – Oct",
      route: "Haridwar · Gopeshwar · Sagar · Lyuti Bugyal · Panar · Rudranath · Gopeshwar",
      days: [
        { day: "Day 1", title: "Haridwar / Rishikesh to Gopeshwar / Sagar", meta: "220 km drive · 8–9 hrs · 5,000 ft", desc: "Drive along the Alaknanda valley via Devprayag and Karnaprayag to the peaceful hill town of Gopeshwar (or Sagar village)." },
        { day: "Day 2", title: "Sagar Village to Lyuti Bugyal", meta: "8 km trek · 5–6 hrs · 9,200 ft", desc: "Gradual climb through dense oak and rhododendron woods past Pung Bugyal to the serene clearing of Lyuti Bugyal." },
        { day: "Day 3", title: "Lyuti Bugyal to Panar Bugyal", meta: "6 km trek · 4–5 hrs · 11,150 ft", desc: "Walk an undulating high ridge lined with wildflowers and towering views of Trishul, Nanda Devi, and Chaukhamba peaks." },
        { day: "Day 4", title: "Panar Bugyal to Rudranath Temple", meta: "7 km trek · 5 hrs · 11,800 ft", desc: "Cross Pitradhar ridge (13,000 ft) down into the mystical Panch Kedar rock shrine of Rudranath. Attend the tranquil evening aarti." },
        { day: "Day 5", title: "Rudranath Darshan & Exploration Day", meta: "Acclimatization & local walks", desc: "Morning temple darshan and holy dip at Surya Kund / Chandra Kund. Optional short hikes to nearby alpine meadows and sunset points." },
        { day: "Day 6", title: "Rudranath to Panar Bugyal", meta: "7 km trek · 4–5 hrs · 11,150 ft", desc: "Ascend gently back over Pitradhar ridge and descend to Panar Bugyal campsite for a quiet starlit night." },
        { day: "Day 7", title: "Panar Bugyal to Sagar & Gopeshwar", meta: "14 km descent · 6–7 hrs", desc: "Full descent back through Lyuti Bugyal and mossy forest trails to Sagar village, followed by a short drive to Gopeshwar." },
        { day: "Day 8", title: "Gopeshwar to Haridwar / Rishikesh", meta: "220 km drive · 8 hrs", desc: "Morning departure back through the Garhwal hills to Haridwar or Rishikesh." }
      ]
    },

    "Dodital Trek": {
      category: "Uttarakhand Trek",
      duration: "4 Nights / 5 Days",
      altitude: "9,921 ft (3,024 m)",
      difficulty: "Easy – Moderate",
      season: "Apr – Jun, Oct – Dec",
      route: "Dehradun · Uttarkashi · Sangamchatti · Agoda · Manjhi · Dodital Lake",
      days: [
        { day: "Day 1", title: "Dehradun to Sangamchatti & trek to Agoda", meta: "180 km drive + 5 km trek · 7,380 ft", desc: "Drive past Uttarkashi to Sangamchatti, then cross the Asi Ganga stream on an easy forest trail up to the charming village of Agoda." },
        { day: "Day 2", title: "Agoda to Manjhi Campsite", meta: "10 km trek · 5–6 hrs · 9,100 ft", desc: "Climb gently along mountain streams through thick oak, bamboo, and deodar forests to the quiet shepherd hamlet of Manjhi." },
        { day: "Day 3", title: "Manjhi to Dodital Lake & Darwa Top (Optional)", meta: "6 km trek · 3–4 hrs · 9,921 ft", desc: "Reach the pristine emerald waters of Dodital Lake surrounded by pines and the Ganesh temple. Optional hike toward Darwa Top viewpoint before overnight camp by the lake." },
        { day: "Day 4", title: "Dodital to Agoda / Bebra", meta: "14 km descent · 6 hrs", desc: "Enjoy morning reflections at the lake, then retrace the peaceful forest trail descending to Agoda village." },
        { day: "Day 5", title: "Agoda to Sangamchatti & drive to Dehradun", meta: "5 km trek + 180 km drive", desc: "Easy morning walk down to Sangamchatti followed by the scenic return drive to Dehradun." }
      ]
    },

    "Gaumukh Tapovan Trek": {
      category: "Uttarakhand Trek",
      duration: "5 Nights / 6 Days",
      altitude: "14,640 ft (4,463 m)",
      difficulty: "Moderate – Difficult",
      season: "May – Jun, Sep – Oct",
      route: "Dehradun · Gangotri · Chirbasa · Bhojbasa · Gaumukh · Tapovan",
      days: [
        { day: "Day 1", title: "Dehradun / Rishikesh to Gangotri", meta: "245 km drive · 9 hrs · 10,200 ft", desc: "Scenic drive along the Bhagirathi river through Uttarkashi, Gangnani hot springs, and Harsil valley to Gangotri temple town." },
        { day: "Day 2", title: "Gangotri to Bhojbasa (via Chirbasa)", meta: "14 km trek · 6–7 hrs · 12,440 ft", desc: "Enter Gangotri National Park walking high above the Bhagirathi river past pine groves at Chirbasa to the rocky valley camp at Bhojbasa." },
        { day: "Day 3", title: "Bhojbasa – Gaumukh Glacier – Tapovan", meta: "9 km trek · 6–7 hrs · 14,640 ft", desc: "Walk to Gaumukh — the dramatic snout of the Gangotri Glacier — then ascend the glacial moraine onto the breathtaking alpine meadow of Tapovan right beneath Mount Shivling." },
        { day: "Day 4", title: "Tapovan Sunrise & Descent to Bhojbasa", meta: "9 km descent · 5–6 hrs · 12,440 ft", desc: "Watch first light paint Mount Shivling, Bhagirathi Sisters, and Meru peak. Explore the high meadow before descending back to Bhojbasa." },
        { day: "Day 5", title: "Bhojbasa to Gangotri", meta: "14 km descent · 5–6 hrs · 10,200 ft", desc: "Retrace the river valley trail back to Gangotri. Attend the serene evening Ganga Aarti at Gangotri Temple." },
        { day: "Day 6", title: "Gangotri to Dehradun / Rishikesh", meta: "245 km drive · 9 hrs", desc: "Morning departure through Harsil apple orchards and Uttarkashi back to Dehradun/Rishikesh." }
      ]
    },

    /* -------------------- PILGRIMAGE / YATRA PACKAGES (4) -------------------- */
    "Chardham Package": {
      category: "Pilgrimage Circuit",
      duration: "8 Nights / 9 Days",
      altitude: "Up to 11,755 ft (Kedarnath)",
      difficulty: "Easy – Moderate (Pilgrimage)",
      season: "May – Jun, Sep – Oct",
      route: "Haridwar · Barkot · Yamunotri · Uttarkashi · Gangotri · Guptkashi · Kedarnath · Badrinath",
      days: [
        { day: "Day 1", title: "Haridwar to Barkot", meta: "210 km drive · 7 hrs · via Mussoorie", desc: "Pickup from Haridwar/Dehradun and drive past Mussoorie and Kempty Falls into the Yamuna valley to Barkot. Dinner and overnight stay." },
        { day: "Day 2", title: "Barkot – Yamunotri Dham – Barkot", meta: "45 km drive + 6 km trek each way", desc: "Early drive to Janki Chatti, then trek (or pony/doli) to Shri Yamunotri Temple. Holy dip in Surya Kund, darshan, and return to Barkot." },
        { day: "Day 3", title: "Barkot to Uttarkashi", meta: "100 km drive · 4–5 hrs · 3,800 ft", desc: "Scenic drive into the Bhagirathi valley. Check in at Uttarkashi and visit the sacred Kashi Vishwanath Temple in the evening." },
        { day: "Day 4", title: "Uttarkashi – Gangotri Dham – Uttarkashi", meta: "100 km each way · via Harsil", desc: "Drive along the emerald Bhagirathi past Gangnani and Harsil valley to Shri Gangotri Temple for darshan and pooja. Return to Uttarkashi." },
        { day: "Day 5", title: "Uttarkashi to Guptkashi / Sitapur", meta: "220 km drive · 8–9 hrs", desc: "Long scenic cross-valley drive past Tehri Dam and Rudraprayag confluence into the Mandakini valley. Overnight at Guptkashi/Sitapur." },
        { day: "Day 6", title: "Guptkashi to Kedarnath Dham", meta: "30 km drive + 18 km trek (or Helicopter)", desc: "Drive to Sonprayag/Gaurikund and begin the sacred ascent to Shri Kedarnath Dham. Evening darshan and aarti at the temple; overnight stay." },
        { day: "Day 7", title: "Kedarnath to Guptkashi / Pipalkoti", meta: "18 km descent + drive", desc: "Morning darshan, descend back to Gaurikund, meet your vehicle, and transfer onward toward Guptkashi or Pipalkoti." },
        { day: "Day 8", title: "Guptkashi / Pipalkoti to Badrinath Dham", meta: "190 km drive · via Joshimath", desc: "Scenic drive to Shri Badrinath Dham. Holy dip at Tapt Kund, evening darshan and aarti, plus optional visit to Mana village. Overnight stay." },
        { day: "Day 9", title: "Badrinath to Haridwar / Rishikesh", meta: "295 km drive · 9–10 hrs", desc: "Morning departure passing Karnaprayag, Rudraprayag, and Devprayag sangam back to Haridwar/Rishikesh for drop-off." }
      ]
    },

    "Kedar/Badri Package": {
      category: "Do Dham Yatra",
      duration: "4 Nights / 5 Days",
      altitude: "Up to 11,755 ft",
      difficulty: "Easy – Moderate (Pilgrimage)",
      season: "May – Jun, Sep – Oct",
      route: "Haridwar · Guptkashi · Kedarnath · Pipalkoti · Badrinath",
      days: [
        { day: "Day 1", title: "Haridwar to Guptkashi / Sitapur", meta: "220 km drive · 8–9 hrs", desc: "Early pickup from Haridwar/Rishikesh driving along the Ganga and Mandakini rivers via Devprayag and Rudraprayag. Overnight stay at Guptkashi." },
        { day: "Day 2", title: "Guptkashi to Kedarnath Dham", meta: "30 km drive + 18 km trek (or Helicopter)", desc: "Transfer to Gaurikund and proceed to Shri Kedarnath Temple. Attend the evening aarti beneath snow-draped peaks. Overnight stay at Kedarnath." },
        { day: "Day 3", title: "Kedarnath to Guptkashi / Rudraprayag", meta: "18 km descent + drive", desc: "Morning temple prayers, trek down to Gaurikund, and drive to your hotel at Guptkashi or Rudraprayag for rest." },
        { day: "Day 4", title: "Guptkashi to Badrinath Dham", meta: "190 km drive · 7–8 hrs · via Joshimath", desc: "Drive to Shri Badrinath Dham, take a dip in Tapt Kund, visit the temple for darshan, and explore nearby Mana village if time permits. Overnight stay." },
        { day: "Day 5", title: "Badrinath to Haridwar / Rishikesh", meta: "295 km drive · 9–10 hrs", desc: "Morning departure through the Panch Prayags returning to Haridwar/Rishikesh by evening." }
      ]
    },

    "Yamunotri/Gangotri Package": {
      category: "Do Dham Yatra",
      duration: "4 Nights / 5 Days",
      altitude: "Up to 10,804 ft",
      difficulty: "Easy – Moderate (Pilgrimage)",
      season: "May – Jun, Sep – Oct",
      route: "Haridwar · Barkot · Yamunotri · Uttarkashi · Gangotri",
      days: [
        { day: "Day 1", title: "Haridwar to Barkot", meta: "210 km drive · 6–7 hrs · via Mussoorie", desc: "Morning drive via Dehradun and Mussoorie with a stop near Kempty Falls, arriving at Barkot by evening for dinner and stay." },
        { day: "Day 2", title: "Barkot – Yamunotri Dham – Barkot", meta: "45 km drive + 6 km trek each way", desc: "Drive to Janki Chatti and trek (or pony/doli) to Yamunotri Temple. Holy dip at Surya Kund, darshan of Maa Yamuna, and return to Barkot." },
        { day: "Day 3", title: "Barkot to Uttarkashi", meta: "100 km drive · 4 hrs", desc: "Peaceful drive alongside pine ridges to Uttarkashi. Check in and visit the ancient Kashi Vishwanath Temple." },
        { day: "Day 4", title: "Uttarkashi – Gangotri Dham – Uttarkashi", meta: "100 km each way · via Gangnani & Harsil", desc: "Scenic journey parallel to the Bhagirathi river to Shri Gangotri Dham. Perform pooja and darshan, pause at Harsil valley on the return, and stay at Uttarkashi." },
        { day: "Day 5", title: "Uttarkashi to Haridwar / Rishikesh", meta: "190 km drive · 6–7 hrs", desc: "After breakfast, check out and drive down to Haridwar or Rishikesh for onward departure." }
      ]
    },

    "Kedarnath Package": {
      category: "Ek Dham Yatra",
      duration: "3 Nights / 4 Days",
      altitude: "11,755 ft (3,583 m)",
      difficulty: "Moderate (18 km trek)",
      season: "May – Jun, Sep – Oct",
      route: "Haridwar · Guptkashi · Gaurikund · Kedarnath · Haridwar",
      days: [
        { day: "Day 1", title: "Haridwar / Rishikesh to Guptkashi / Sitapur", meta: "210 km drive · 8 hrs", desc: "Meet our crew in Haridwar and drive along the Alaknanda and Mandakini rivers passing Devprayag and Rudraprayag. Overnight stay near Guptkashi." },
        { day: "Day 2", title: "Guptkashi to Kedarnath Dham", meta: "30 km drive + 18 km trek (or Helicopter)", desc: "Early drive to Sonprayag/Gaurikund and begin the pilgrimage ascent to Shri Kedarnath Dham. Attend the serene evening aarti and rest overnight." },
        { day: "Day 3", title: "Kedarnath Darshan & Descent to Guptkashi", meta: "18 km descent + drive", desc: "Early morning temple darshan and Bhairavnath viewpoint visit (optional). Descend to Gaurikund and transfer back to Guptkashi/Sitapur hotel." },
        { day: "Day 4", title: "Guptkashi to Haridwar / Rishikesh", meta: "210 km drive · 8 hrs", desc: "After breakfast, drive back through Garhwal valley towns to Haridwar/Rishikesh by evening." }
      ]
    },

    /* -------------------- CAMPING PACKAGES (4) -------------------- */
    "Camping in Chopta": {
      category: "Chopta Valley",
      duration: "3 Nights / 4 Days",
      altitude: "8,790 ft (2,680 m)",
      difficulty: "Easy",
      season: "Year-round",
      route: "Rishikesh · Chopta · Tungnath · Chandrashila · Deoria Tal",
      days: [
        { day: "Day 1", title: "Arrival at Chopta Campsite", meta: "Drive via Devprayag & Rudraprayag", desc: "Scenic drive into the pine-clad meadows of Chopta. Check in to Swiss/alpine tents, enjoy evening tea, bonfire, and hot dinner under clear skies." },
        { day: "Day 2", title: "Chopta – Tungnath – Chandrashila Hike", meta: "10 km round hike · 13,123 ft", desc: "Guided day hike to the world's highest Shiva temple at Tungnath and onward to Chandrashila peak for panoramic Garhwal views. Return to camp for bonfire evening." },
        { day: "Day 3", title: "Excursion to Deoria Tal Lake", meta: "Short drive + 3 km walk", desc: "After breakfast, head to Sari village and hike up to the serene alpine lake of Deoria Tal framed by Chaukhamba peaks. Evening at leisure back at camp." },
        { day: "Day 4", title: "Morning in Meadows & Departure", meta: "Return to Rishikesh / Dehradun", desc: "Wake to mountain birdsong and sunrise coffee. After breakfast, check out for the scenic return drive." }
      ]
    },

    "Mussoorie Camping": {
      category: "Mussoorie Hills",
      duration: "4 Nights / 5 Days",
      altitude: "6,500 ft (2,000 m)",
      difficulty: "Easy",
      season: "Mar – Jun, Sep – Dec",
      route: "Dehradun · Mussoorie · Dhanaulti · Kempty Falls · Kanatal",
      days: [
        { day: "Day 1", title: "Arrival at Mussoorie Campsite", meta: "35 km from Dehradun", desc: "Welcome at our cedar-forest campsite overlooking the Doon valley. Settle in, enjoy outdoor games, sunset tea, bonfire, and dinner." },
        { day: "Day 2", title: "Mussoorie Ridge Walk & Local Sightseeing", meta: "Guided day excursion", desc: "Explore Gun Hill viewpoint, Camel's Back Road, and Mall Road, returning to camp for a cozy mountain evening." },
        { day: "Day 3", title: "Dhanaulti & Surkanda Devi Day Trip", meta: "Scenic ridge drive", desc: "Drive along quiet deodar ridges to Dhanaulti Eco Park and hike briefly to Surkanda Devi temple for wide Himalayan vistas." },
        { day: "Day 4", title: "Forest Trail, Nature Activities & Bonfire Night", meta: "Camp adventure day", desc: "Enjoy guided nature walks, valley viewpoints, team-building games, and a relaxed final bonfire dinner beneath the stars." },
        { day: "Day 5", title: "Sunrise Breakfast & Departure", meta: "Transfer to Dehradun", desc: "Unhurried morning breakfast surrounded by pine air before check-out and return to Dehradun." }
      ]
    },

    "Devariyatal Packages": {
      category: "Devariyatal",
      duration: "2 Nights / 3 Days",
      altitude: "7,840 ft (2,390 m)",
      difficulty: "Easy",
      season: "Year-round",
      route: "Rishikesh · Sari Village · Deoria Tal · Chopta",
      days: [
        { day: "Day 1", title: "Arrival at Sari & Trek to Deoria Tal", meta: "3 km hike · 1.5–2 hrs", desc: "Arrive at Sari village, enjoy lunch, and hike up the shaded stone trail to Deoria Tal lake. Settle into lakeside tents for sunset reflections of Chaukhamba, bonfire, and dinner." },
        { day: "Day 2", title: "Lake Sunrise & Guided Forest Ridge Walk", meta: "Leisure & optional Chopta hike", desc: "Catch golden alpenglow over the peaks mirrored in the lake. Spend the day on short birding walks, exploring nearby ridges, or visiting Chopta valley before a peaceful second night under the stars." },
        { day: "Day 3", title: "Descend to Sari & Departure", meta: "3 km descent + return drive", desc: "After breakfast, hike back down to Sari village and depart for Rishikesh/Dehradun." }
      ]
    },

    "Camping at Rishikesh": {
      category: "Rishikesh",
      duration: "2 Nights / 3 Days",
      altitude: "1,220 ft (372 m)",
      difficulty: "Easy",
      season: "Sep – Jun",
      route: "Rishikesh · Shivpuri Riverside Camp · Laxman Jhula",
      days: [
        { day: "Day 1", title: "Check-in at Riverside Camp & Bonfire", meta: "Shivpuri / Rishikesh", desc: "Arrive at the riverside camp surrounded by forested foothills. Enjoy welcome drinks, beach volleyball, riverside walk, evening snacks, bonfire, and buffet dinner." },
        { day: "Day 2", title: "White-Water Rafting & Adventure Day", meta: "16 km Shivpuri stretch (optional)", desc: "After breakfast, experience optional Ganga river rafting, cliff jumping, and body surfing. Return to camp for hot lunch, relaxing evening by the river, and music/bonfire." },
        { day: "Day 3", title: "Morning Yoga / Walk & Departure", meta: "Check-out after breakfast", desc: "Start the day with crisp river air and a hearty breakfast. Check out with optional time to visit Laxman Jhula or Parmarth Niketan Ganga Aarti." }
      ]
    },

    /* -------------------- ADVENTURE PACKAGES (4) -------------------- */
    "Rafting": {
      category: "Rishikesh & Mori",
      duration: "Half-Day / 1 Day Session",
      altitude: "Ganga & Tons Rivers",
      difficulty: "Grade I – IV Rapids",
      season: "Sep – Jun (Rishikesh) · Apr – Jun (Mori)",
      route: "Brahmapuri (9 km) · Shivpuri (16 km) · Marine Drive (26 km) · Mori",
      days: [
        { day: "Step 1", title: "Reporting & Safety Briefing", meta: "30 mins", desc: "Meet certified river guides at the launch point. Get fitted with helmets, life jackets, and paddles, followed by a complete safety and command briefing." },
        { day: "Step 2", title: "White-Water Rapids Run", meta: "2–3.5 hrs on river", desc: "Tackle exhilarating named rapids such as Roller Coaster, Golf Course, and Clubhouse across Rishikesh (or continuous alpine rapids on the Tons at Mori)." },
        { day: "Step 3", title: "Cliff Jumping & Body Surfing", meta: "Mid-run breaks", desc: "Pause on calm emerald stretches for guided body surfing and optional cliff jumps under guide supervision." },
        { day: "Step 4", title: "Finish Point & Return Transfer", meta: "NIM Beach / Ram Jhula", desc: "Conclude at the take-out beach with light refreshments and shuttle transfer back to the base point." }
      ]
    },

    "Auli Snow Skiing": {
      category: "Auli",
      duration: "Custom 1 to 7 Day Courses",
      altitude: "9,500 – 10,000 ft",
      difficulty: "Beginner to Intermediate",
      season: "Jan – Mar",
      route: "Joshimath · Auli Ropeway · Ski Slopes",
      days: [
        { day: "Step 1", title: "Arrival at Joshimath / Auli & Gear Fitting", meta: "Day 1", desc: "Reach Auli by road or scenic cable car. Meet instructors, collect skis, boots, and poles, and get oriented on the beginner snow slopes." },
        { day: "Step 2", title: "Basic Balance, Snowplough & Braking", meta: "Morning & Afternoon sessions", desc: "Learn falling safely, gliding, snowplough stops, and chairlift etiquette framed by stunning Nanda Devi views." },
        { day: "Step 3", title: "Guided Slope Runs & Turning Practice", meta: "Full session", desc: "Progress from gentle nursery runs to linked turns and longer powder slopes under close instructor supervision." }
      ]
    },

    "Paragliding": {
      category: "Dehradun & Tehri",
      duration: "15 – 25 Min Flight (Half-Day Slot)",
      altitude: "Launch: 5,000 – 6,500 ft",
      difficulty: "Easy (Tandem with Pilot)",
      season: "Oct – Jun",
      route: "Maldevta (Dehradun) · New Tehri · Koti Colony",
      days: [
        { day: "Step 1", title: "Launch Point Briefing & Harness Setup", meta: "20 mins", desc: "Arrive at the ridge launch site and meet your licensed tandem pilot. Quick walkthrough of take-off, flight posture, and landing." },
        { day: "Step 2", title: "Tandem Take-Off & Scenic Soaring", meta: "15–25 mins airborne", desc: "Glide effortlessly over rolling Doon foothills or the shimmering turquoise expanse of Tehri Lake with panoramic Himalayan backdrops." },
        { day: "Step 3", title: "Smooth Landing & Transfer Back", meta: "Optional GoPro footage", desc: "Touch down gently at the designated landing zone and return to the launch desk." }
      ]
    },

    "Water Sports": {
      category: "Tehri Lake",
      duration: "Half-Day / Full-Day Pass",
      altitude: "Tehri Reservoir (2,700 ft)",
      difficulty: "Easy (Family Friendly)",
      season: "Year-round (Peak: Oct – Jun)",
      route: "Koti Colony Boating Point · Tehri Lake",
      days: [
        { day: "Step 1", title: "Check-in & Life Jacket Briefing", meta: "Koti Colony jetty", desc: "Report to the floating jetty at Tehri Lake, collect life vests, and review safety instructions with trained water-sport operators." },
        { day: "Step 2", title: "High-Thrill & Leisure Rides", meta: "2–4 hrs", desc: "Choose from jet skiing, banana boat rides, bumper rides, speed boating, kayaking, or relaxed shikara/pontoon cruises." },
        { day: "Step 3", title: "Lakeside Sunset & Wrap-up", meta: "Optional cafe break", desc: "Unwind overlooking the emerald mountain-ringed reservoir before departing back toward Mussoorie, Rishikesh, or Dehradun." }
      ]
    }
  };

  /* Alias used on index.html Featured Adventure card */
  DATA["Skiing"] = DATA["Auli Snow Skiing"];

  window.HILLS101_ITINERARIES = DATA;
})();
