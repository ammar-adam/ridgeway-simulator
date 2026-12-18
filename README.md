# Ridgeway Simulator

**[Play on your phone or computer](https://ridgewaysimulator.xyz/)** · [First visit](#first-visit) · [Minigames](#minigames) · [Controls](#controls)

You came for one chai. Your friends are in the other plaza, someone’s waiting for your parking spot, and now you’re in goal for sudden death.

[![Ridgeway Simulator at night outside Nawab’s Legendary BBQ](preview.jpg)](https://ridgewaysimulator.xyz/)

Explore Erin Mills Centre and Platinum Centre in Mississauga, Ontario. Walk into 150 businesses, order at 108 food stops, or spend the evening trying to park. Free to play in a browser with WebGL 2. No account or installation required.

## First visit

1. Pick **Free Roam** and press **Play**. You’ll start on the sidewalk outside **Nawab’s Legendary BBQ**, unit 117.
2. Walk through the door or choose **Step inside**. Head to the counter, open **Menu**, pick a dish and pay with game tokens.
3. **Pick up tray**, choose **Tables** and take a seat. You can eat there, save food in your bag or talk to someone across the table.
4. Head outside, open the **Plaza guide** and search for **Jabal Coffee House**. Set a destination, follow the path or get in your car. Try finding the lounge behind the arch.

| Jabal Coffee House | Spice Villa |
| --- | --- |
| ![Coffee bar and the arch leading to the lounge](media/jabal.jpg) | ![Blue chairs and the planted wall at Spice Villa](media/spice-villa.jpg) |

Open **Things to do** to change your outfit or car, try a game or explore the plaza. Earn tokens by matching pickup tickets, meeting people and winning games. Bad parking and unsafe driving can cost you tokens.

Try the **Friday Food Run** for a three-stop challenge. Park, collect the orders, return to your car and share the score card with the friends who said they’d only be five minutes.

## Minigames

| Game | How to play |
| --- | --- |
| Pool | Race the CPU to four balls. Tap a ball to aim, set the power and shoot. A scratch puts that shot’s colours back. |
| Penalties | Pick a corner and time your kick. Next, take the gloves and dive or hold the middle. Ties go to sudden death. |
| Cricket | Bat or bowl first in a one-over chase. Set your line and length, choose a delivery and time the release. |
| Parking | Follow the **P** marker, pull up beside the bay and brake between the lines. Hit the green for the best reward. |

| Pool at the billiard lounge | Defending a penalty |
| --- | --- |
| ![Aiming across the pool table in a match against the CPU](media/pool.jpg) | ![A diving save on the parking lot pitch](media/penalties.jpg) |

## Controls

| Action | Keyboard and mouse | Phone |
| --- | --- | --- |
| Move or drive | WASD or arrows | Left stick |
| Look around | Drag or Q / R | Drag the scene |
| Talk, order or park | E for the current action, T to talk | Tap the action button |
| Get in or out | G | Get in / Get out |
| Brake, then reverse | Space to brake, hold S to reverse | Brake, then pull the stick down |
| Map outside, menu inside | M | Minimap or Menu |
| Activities, outfit, garage | F, U, J | Things to do |
| Bag, passport, camera | B, P, C | Bag, Passport, Camera |
| Leave a shop or pause | X to leave, Esc to pause | Exit or pause icon |

## Saves and privacy

Progress stays in this browser. Clearing site data clears the save. Tokens, orders and fines exist only in the game.

The live site uses [Umami](https://umami.is/privacy) for visits, referrals and game starts. [PostHog](https://posthog.com/privacy) counts starts, referral channels, active playtime and gameplay milestones. Both process IP and browser details to estimate visitors daily without analytics cookies. Local flags and a 30-minute timer distinguish first visits, first plays and a first return to play. Only the category goes to PostHog. The timer stays on this device. No player accounts, recordings, saved orders or driving routes go to either service.

Use **Privacy** on the title screen to turn counting off in this browser. Global Privacy Control and Do Not Track keep it off too. Offline play sends no analytics.

## About the project

An independent, unofficial game about a night out at Ridgeway. Shop names identify real businesses. Interiors, storefronts, menus, prices and locations are approximations and can change. The shops and the City of Mississauga are not affiliated with the game.

This repository serves the playable release on GitHub Pages. To run this build locally, serve the repository root with a static web server, for example `python -m http.server 8000 --bind localhost`, then open the loopback address it prints in your browser. No build step is needed.

Built with [Three.js](https://threejs.org/). Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/). [Additional credits](credits.txt).
