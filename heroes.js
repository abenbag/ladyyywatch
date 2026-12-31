const heroes=`D.Va|1|While everyone runs from Self-Destruct, ladyyykillaa has time to eject, fix his bangs and read a donation out loud.
Mercy|3|He’ll revive you under heavy fire. First, he’d like you to finish explaining how you never get any healing.
Tracer|2|Recalled three seconds into the past. Missed the same Pulse Bomb again, this time with witnesses.
Kiriko|3|Teleported to a teammate on 1 HP behind the garage. Now there are two people on 1 HP behind the garage.
Mei|2|One ice wall saved five lives. Judging by the screaming in voice chat, they were the wrong five.
Widowmaker|2|Twenty minutes at the window. One shot, one kill. That spider on the monitor won’t bother him again.
Sombra|3|Hacked the nearest health pack and switched it to sub-only mode.
Juno|3|Growing up on Mars, he dreamed of seeing Earth. Then he saw the team comp and checked the return flights.
Brigitte|3|He heals his friends by hitting strangers with a flail. We’ve asked to see his medical license twice.
Reinhardt|1|Said “Follow me!” and hit Charge. The other four figured he could handle the trip off the cliff on his own.
Winston|1|The glasses help him read “DON’T JUMP” in team chat while he’s airborne.
Wrecking Ball|1|Eight laps around the point. On lap nine he realized it was just his gaming chair spinning.
Orisa|1|The javelin comes back in seconds. The Genji he pinned to the wall takes a little longer.
Ramattra|1|“Suffer, as I have!” Then ladyyykillaa made his friends sit through every single one of his placement matches.
Sigma|1|He hears a mysterious melody. Chat’s been telling him for half an hour that his stream is open in another tab.
Doomfist|1|One punch can level a skyscraper. The doorframe outside spawn remains undefeated.
Zarya|1|Asked them to stop shooting the bubble. They took it personally. Energy at 100%.
Mauga|1|Named his chainguns after his supports. Those are the two names he screams when he runs out of health.
Ashe|2|B.O.B. pushes the payload, holds the point and gets Play of the Game. Somehow ladyyykillaa still collects the Twitch payout.
Cassidy|2|It’s always high noon in his time zone. In the other four, he should’ve ulted a minute ago.
Soldier: 76|2|Fastest runner on the team, especially when the delivery guy buzzes the door.
Reaper|2|Tossed both shotguns and pulled out two more. There’s no room left under the desk and it’s still round one.
Genji|2|Can deflect bullets, rockets and even a dragon. Still takes criticism straight to the heart.
Hanzo|2|Fired an arrow down an empty hallway and went to make tea. Had to watch the replay with everyone else to find out what happened.
Bastion|2|The bird on his shoulder is the only one who understood the callout. Also the only one who took high ground.
Pharah|2|Mom said no flying in the apartment. One rocket barrage later, the two-bedroom is now a studio.
Echo|2|Copied the best player on the enemy team. The wig stayed on. That’s how they knew.
Ana|3|Slept a Nano-Bladed Genji. The team now has a full half second before someone wakes him up.
Baptiste|3|Dropped Immortality Field on the point. All four teammates stepped outside the circle in perfect sync. Beautiful choreography.
Lúcio|3|Wall-rides and heals with music. On the Twitch VOD, everyone mysteriously gets better in complete silence.
Moira|3|Sent a healing orb into a tiny room. It found the only open window.
Zenyatta|3|Achieved enlightenment and no longer touches the ground. The squeaking gaming chair remains a mystery.
Lifeweaver|3|Pulled a friend out of a toxic relationship with the enemy team. One second later, he charged right back in.
Illari|3|The team’s best healer hangs on a wall. Sometimes ladyyykillaa visits to move it to another wall.
Symmetra|2|Built a teleporter from his chair to the fridge. His objective time has never been higher.
Wuyang|3|Controls water with his mind. Still uses both hands to carry a mug past his keyboard.
Junker Queen|1|Threw a knife and called it back. It brought Roadhog. Guess it’s dinner for two.
Roadhog|1|Hooked a 700 HP tank off a bridge. Every time he tells the story, it gains another 100 HP.
Junkrat|2|Calls the mine under his chair “height adjustment.” The upstairs neighbors recognize him on sight.
Torbjörn|2|His turret got a triple kill while he fixed his wig. Chat wants to give it the mic.
Venture|2|Dug underground looking for rare minerals. Found last week’s missing earbud and three croutons.
Sojourn|2|Fully charged the railgun on a shield. Just as he lined up the headshot, muscle memory kicked in and he fixed his bangs.
Freja|2|Put a bounty on ladyyykillaa’s head. He showed up to collect in person. Technically, he did bring the head.
Vendetta|2|Brought a giant sword to the arena. Someone asked why. Now the team has two smaller arenas.
Hazard|1|Grew crystal spikes out of his back. The gaming chair warranty department stopped returning his calls.
Anran|2|Rose from the ashes in spectacular fashion. The room still smells like burnt wig.
Domina|1|Built a hard-light wall, checked the rent per square foot and listed it as a cozy downtown loft.
Emre|2|An AI took over his body mid-fight. The first thing it did was lower his mouse sensitivity.
Jetpack Cat|3|Air-lifted a teammate to safety. Set him gently on the edge of a desk. Pushed him off with one paw.
Mizuki|3|Tipped his hat to a worthy opponent. Turns out a second support had been hiding under there the whole match.
Sierra|2|The drone spotted enemies behind a wall, on a roof and in the bushes. The search for the TV remote continues.
Shion|2|Took control of the entire Hashimoto clan. Still doesn’t have permission to rename the Discord channel.
D.Mon|1|Named the mech Beast. Every time he calls it into battle, the cat jumps into his lap.
Doctrine|3|Feeds on the life force of his enemies. Three late-night matches in, he’d settle for a coffee.
Hudson|2|Investigated the mysterious disappearance of his team from the point. Rolled back the tape. He was the first one to chase Mercy.`.split('\n').map((s,i)=>{let [name,role,joke]=s.split('|');return {name,role:+role,joke,i}})
