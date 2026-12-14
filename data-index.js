// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  game: { n: "Video games", count: 8823, min: 7, person: 0, f: ["Developer", "Publisher", "Platform", "Series", "Game engine", "Game mode", "Awards"] },
  series: { n: "Video game series and franchises", count: 780, min: 4, person: 0, f: ["Developer", "Publisher", "Platform"] },
  character: { n: "Video game characters", count: 839, min: 5, person: 0, f: ["Appears in", "Created by", "Voiced by"] },
  console: { n: "Consoles and handhelds", count: 317, min: 4, person: 0, f: ["Made by", "Follows", "Followed by"] },
  genre: { n: "Video game genres", count: 151, min: 4, person: 0, f: [] },
  studio: { n: "Developers and publishers", count: 924, min: 6, person: 0, f: ["Founded by", "Headquarters", "Owner"] },
  engine: { n: "Game engines", count: 162, min: 3, person: 0, f: ["Developer", "Written in"] },
  award: { n: "Video game awards and events", count: 33, min: 3, person: 0, f: ["Presented by"] },
  designer: { n: "Game designers and developers", count: 221, min: 8, person: 1, f: ["Known for", "Employer", "Awards"] },
  player: { n: "Esports players and streamers", count: 187, min: 5, person: 1, f: ["Team", "Game"] }
};
