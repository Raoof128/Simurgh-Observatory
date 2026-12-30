import { clear } from './motion.js';
import { stations } from './stations.js';
import { clearOnMoon, lunarStops, nearOnMoon } from './lunar-motion.js';

// The guide turns once per request. Leave the pilot in control between bends.
export function approachHeading(player, spot) {
  const face = Math.atan2(player.x - spot.fx, player.z - spot.fz);
  const toward = point => Math.atan2(player.x - point.x, player.z - point.z);
  if (spot === lunarStops.relay || spot === lunarStops.witness) {
    // Returning from Core, a direct heading catches the side of the rack.
    // Use the centre aisle until the pilot can round the corner to the stop.
    if (player.z >= spot.fz + .4 || nearOnMoon(player, face)) return face;
    if (clearOnMoon(player, spot)) return toward(spot);
    const aisle = { x: 0, z: spot.z };
    return clearOnMoon(player, aisle) ? toward(aisle) : face;
  }
  if (spot !== stations.main && spot !== stations.archive) return face;

  // Within interaction range, frame the panel. From farther away its centre
  // can be inside a collider, so walk toward the station's approach point.
  if (clear(player, spot)) {
    return Math.hypot(player.x - spot.x, player.z - spot.z) <= 1.52 ? face : toward(spot);
  }
  if (spot === stations.archive) {
    // Recover from the side of the receiver cabinet using the nearest aisle.
    const edge = { x: spot.x + (player.x < spot.x ? -1.4 : 1.4), z: spot.z };
    if (clear(player, edge) && clear(edge, spot)) return toward(edge);
    // The Gate's outer corner can hide the entire walkway to the archive.
    return player.x < stations.gate.x && clear(player, stations.gate) ? toward(stations.gate) : face;
  }
  // Round the dais on the pilot's side, skipping the rear bend as soon
  // as the forward aisle is reachable. Respect the moving bulkheads.
  const x = player.x < 0 ? -2.6 : 2.6;
  const front = { x, z: .8 };
  const rear = { x, z: stations.archive.z };
  if (clear(player, front)) return toward(front);
  if (clear(player, rear) && clear(rear, front)) return toward(rear);
  return face;
}
