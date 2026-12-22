// The town's colours. Shadow ink is plum, never black.
export const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
export const rgb = (c, a = 1) => (a === 1 ? `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})` : `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`);
export const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];

export const P = {
  ink: hex('#2a1f3d'),
  paper: hex('#efe3c8'),
  grass: ['#65aa70', '#79b969', '#8cc565', '#9ccd67', '#b3d96f'].map(hex),
  meadow: hex('#cce57a'),
  forestFloor: hex('#347058'),
  sand: ['#ffdfa0', '#ffe8b0', '#f7cb85'].map(hex),
  wetSand: hex('#e2ac71'),
  sea: hex('#248cc0'),
  shallow: hex('#54d7cf'),
  deep: hex('#31599b'),
  river: hex('#269eb8'),
  foam: hex('#e0fff3'),
  road: hex('#657080'),
  roadDark: hex('#5c5b69'),
  curb: hex('#e5d1b6'),
  lane: hex('#f2e6b8'),
  rail: hex('#8a8a96'),
  tie: hex('#7a5a40'),
  ballast: hex('#9d9284'),
  deck: hex('#ca8450'),
  deckDark: hex('#71434a'),
  runway: hex('#5b5d68'),
  window: hex('#2f4a66'),
  windowLit: hex('#ffd27a'),
  glow: hex('#ffbf5e'),
  walls: ['#ffebc2', '#fff1d9', '#ffe6aa', '#cff2e4', '#ffe0b8', '#ffefd5', '#ffe6cf', '#ffddb6'].map(hex),
  roofs: ['#db573a', '#197e90', '#ee8932', '#288879', '#d84b3e', '#ac4541', '#5062a1', '#d56d32'].map(hex),
  awnings: ['#d9534f', '#3e8ed0', '#3fa66b', '#e3a33b', '#9b59b6'].map(hex),
  leaf: ['#20765c', '#289356', '#53aa4f', '#85b839'].map(hex),
  trunk: hex('#6e4a33'),
  skin: ['#f2c9a0', '#d9a679', '#b57d56', '#8a5a3c'].map(hex),
  hair: ['#2b2233', '#5a3a28', '#8a5a2b', '#c9a35a', '#d0d0d0', '#a33b2b'].map(hex),
  shirts: ['#e05a4f', '#4f8fe0', '#f0c040', '#5fbf6f', '#b06fd0', '#f08a3a', '#3fbfbf', '#e0e0e0', '#ff7fa8', '#7a5fd0', '#c0d050', '#40506a'].map(hex),
  pants: ['#3a4a6a', '#5a4a3a', '#2a2a3a', '#6a7a8a', '#8a5a4a'].map(hex),
  cars: ['#d9473f', '#3f7fd9', '#f2c94c', '#ececec', '#3fae6a', '#7a5fd0', '#f08a3a', '#2a2f45'].map(hex),
  goods: { crops: hex('#9ccf4a'), fish: hex('#7fc4e0'), wood: hex('#a8743f'), wares: hex('#f0a040') },
};
