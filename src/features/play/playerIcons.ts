import pokeball from '../../assets/Dream_Poké_Ball_Sprite.png';
import icon0059 from '../../assets/LB0059.png';
import icon0248 from '../../assets/LB0248.png';
import icon0254 from '../../assets/LB0254.png';
import icon0257 from '../../assets/LB0257.png';
import icon0368 from '../../assets/LB368.png';

export const playerIcons = {
  pokeball: { src: pokeball, label: 'Poké Ball' },
  '0059': { src: icon0059, label: 'Pokémon 0059' },
  '0248': { src: icon0248, label: 'Pokémon 0248' },
  '0254': { src: icon0254, label: 'Pokémon 0254' },
  '0257': { src: icon0257, label: 'Pokémon 0257' },
  '0368': { src: icon0368, label: 'Pokémon 0368' },
} as const;

export type PlayerIconId = keyof typeof playerIcons;

export const defaultPlayerIconId: PlayerIconId = 'pokeball';

export const selectablePlayerIcons = Object.keys(playerIcons) as PlayerIconId[];

export function getPlayerIcon(id?: PlayerIconId) {
  return id && Object.hasOwn(playerIcons, id) ? playerIcons[id] : playerIcons[defaultPlayerIconId];
}
