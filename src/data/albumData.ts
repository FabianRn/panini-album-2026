import { Sticker, AlbumGroup } from '../types';

export const generateStickers = (): Sticker[] => {
  const stickers: Sticker[] = [];
  let stickerNumber = 1;

  // Teams (Groups A-H, 48 teams = 48 stickers)
  const teams = [
    { code: 'ARG', name: 'Argentina', group: 'A' },
    { code: 'BRA', name: 'Brasil', group: 'A' },
    { code: 'COL', name: 'Colombia', group: 'A' },
    { code: 'ECU', name: 'Ecuador', group: 'A' },
    { code: 'MEX', name: 'México', group: 'A' },
    { code: 'USA', name: 'Estados Unidos', group: 'A' },
    { code: 'URU', name: 'Uruguay', group: 'B' },
    { code: 'POR', name: 'Portugal', group: 'B' },
    { code: 'ESP', name: 'España', group: 'B' },
    { code: 'FRA', name: 'Francia', group: 'B' },
    { code: 'GER', name: 'Alemania', group: 'B' },
    { code: 'ITA', name: 'Italia', group: 'B' },
    { code: 'ENG', name: 'Inglaterra', group: 'C' },
    { code: 'NED', name: 'Países Bajos', group: 'C' },
    { code: 'BEL', name: 'Bélgica', group: 'C' },
    { code: 'CRO', name: 'Croacia', group: 'C' },
    { code: 'DEN', name: 'Dinamarca', group: 'C' },
    { code: 'POL', name: 'Polonia', group: 'C' },
    { code: 'SUI', name: 'Suiza', group: 'D' },
    { code: 'AUT', name: 'Austria', group: 'D' },
    { code: 'SWE', name: 'Suecia', group: 'D' },
    { code: 'NOR', name: 'Noruega', group: 'D' },
    { code: 'CZE', name: 'República Checa', group: 'D' },
    { code: 'UKR', name: 'Ucrania', group: 'D' },
    { code: 'JPN', name: 'Japón', group: 'E' },
    { code: 'KOR', name: 'Corea del Sur', group: 'E' },
    { code: 'CHN', name: 'China', group: 'E' },
    { code: 'AUS', name: 'Australia', group: 'E' },
    { code: 'KSA', name: 'Arabia Saudita', group: 'E' },
    { code: 'IRN', name: 'Irán', group: 'E' },
    { code: 'MAR', name: 'Marruecos', group: 'F' },
    { code: 'SEN', name: 'Senegal', group: 'F' },
    { code: 'NGA', name: 'Nigeria', group: 'F' },
    { code: 'GHA', name: 'Ghana', group: 'F' },
    { code: 'CMR', name: 'Camerún', group: 'F' },
    { code: 'EGY', name: 'Egipto', group: 'F' },
    { code: 'CAN', name: 'Canadá', group: 'G' },
    { code: 'USA2', name: 'Estados Unidos 2', group: 'G' },
    { code: 'PAN', name: 'Panamá', group: 'G' },
    { code: 'CRC', name: 'Costa Rica', group: 'G' },
    { code: 'JAM', name: 'Jamaica', group: 'G' },
    { code: 'HON', name: 'Honduras', group: 'G' },
    { code: 'CHI', name: 'Chile', group: 'H' },
    { code: 'PER', name: 'Perú', group: 'H' },
    { code: 'VEN', name: 'Venezuela', group: 'H' },
    { code: 'PAR', name: 'Paraguay', group: 'H' },
    { code: 'BOL', name: 'Bolivia', group: 'H' },
    { code: 'ECU2', name: 'Ecuador 2', group: 'H' },
  ];

  // Add team stickers
  teams.forEach(team => {
    stickers.push({
      id: `team-${team.code}`,
      number: stickerNumber++,
      name: team.name,
      team: team.code,
      type: 'team',
      teamCode: team.code,
      rarity: 'common'
    });
  });

  // Add player stickers for top teams (each team has 12 player stickers)
  const playerData: Record<string, { name: string; position: string }[]> = {
    ARG: [
      { name: 'Lionel Messi', position: 'FW' },
      { name: 'Julián Álvarez', position: 'FW' },
      { name: 'Cristian Romero', position: 'DF' },
      { name: 'Emiliano Martínez', position: 'GK' },
      { name: 'Ángel Di María', position: 'FW' },
      { name: 'Enzo Fernández', position: 'MF' },
      { name: 'Leandro Paredes', position: 'MF' },
      { name: 'Nicolás Otamendi', position: 'DF' },
      { name: 'Nahuel Molina', position: 'DF' },
      { name: 'Gonzalo Montiel', position: 'DF' },
      { name: 'Paulo Dybala', position: 'FW' },
      { name: 'Giovani Lo Celso', position: 'MF' }
    ],
    BRA: [
      { name: 'Vinícius Jr.', position: 'FW' },
      { name: 'Neymar Jr.', position: 'FW' },
      { name: 'Rodrygo', position: 'FW' },
      { name: 'Alisson Becker', position: 'GK' },
      { name: 'Casemiro', position: 'MF' },
      { name: 'Raphinha', position: 'FW' },
      { name: 'Gabriel Jesus', position: 'FW' },
      { name: 'Marquinhos', position: 'DF' },
      { name: 'Eder Militão', position: 'DF' },
      { name: 'Thiago Silva', position: 'DF' },
      { name: 'Antony', position: 'FW' },
      { name: 'Bruno Guimarães', position: 'MF' }
    ],
    FRA: [
      { name: 'Kylian Mbappé', position: 'FW' },
      { name: 'Antoine Griezmann', position: 'FW' },
      { name: 'Aurélien Tchouaméni', position: 'MF' },
      { name: 'Hugo Lloris', position: 'GK' },
      { name: 'Ousmane Dembélé', position: 'FW' },
      { name: 'Eduardo Camavinga', position: 'MF' },
      { name: 'William Saliba', position: 'DF' },
      { name: 'Jules Koundé', position: 'DF' },
      { name: 'Theo Hernandez', position: 'DF' },
      { name: 'Benjamin Pavard', position: 'DF' },
      { name: 'Karim Benzema', position: 'FW' },
      { name: 'Paul Pogba', position: 'MF' }
    ],
    ENG: [
      { name: 'Harry Kane', position: 'FW' },
      { name: 'Bukayo Saka', position: 'FW' },
      { name: 'Jude Bellingham', position: 'MF' },
      { name: 'Jordan Pickford', position: 'GK' },
      { name: 'Phil Foden', position: 'MF' },
      { name: 'Declan Rice', position: 'MF' },
      { name: 'Marc Cucurella', position: 'DF' },
      { name: 'John Stones', position: 'DF' },
      { name: 'Kyle Walker', position: 'DF' },
      { name: 'Trent Alexander-Arnold', position: 'DF' },
      { name: 'Raheem Sterling', position: 'FW' },
      { name: 'Mason Mount', position: 'MF' }
    ],
    GER: [
      { name: 'Jamal Musiala', position: 'FW' },
      { name: 'Florian Wirtz', position: 'MF' },
      { name: 'Kai Havertz', position: 'FW' },
      { name: 'Manuel Neuer', position: 'GK' },
      { name: 'İlkay Gündogan', position: 'MF' },
      { name: 'Leroy Sané', position: 'FW' },
      { name: 'Antonio Rüdiger', position: 'DF' },
      { name: 'Niklas Süle', position: 'DF' },
      { name: 'David Raum', position: 'DF' },
      { name: 'Matthijs de Ligt', position: 'DF' },
      { name: 'Thomas Müller', position: 'FW' },
      { name: 'Serge Gnabry', position: 'FW' }
    ],
    ESP: [
      { name: 'Lamine Yamal', position: 'FW' },
      { name: 'Pedri', position: 'MF' },
      { name: 'Gavi', position: 'MF' },
      { name: 'Unai Simón', position: 'GK' },
      { name: 'Rodri', position: 'MF' },
      { name: 'Dani Olmo', position: 'MF' },
      { name: 'Ayoze Pérez', position: 'FW' },
      { name: 'Aymeric Laporte', position: 'DF' },
      { name: 'Julián Álvarez', position: 'DF' },
      { name: 'Alejandro Grimaldo', position: 'DF' },
      { name: 'Álvaro Morata', position: 'FW' },
      { name: 'Mikel Oyarzabal', position: 'FW' }
    ],
    POR: [
      { name: 'Cristiano Ronaldo', position: 'FW' },
      { name: 'Bruno Fernandes', position: 'MF' },
      { name: 'Bernardo Silva', position: 'MF' },
      { name: 'Diogo Costa', position: 'GK' },
      { name: 'Rúben Dias', position: 'DF' },
      { name: 'João Félix', position: 'FW' },
      { name: 'Rafael Leão', position: 'FW' },
      { name: 'Nélson Semedo', position: 'DF' },
      { name: 'Rúben Neves', position: 'MF' },
      { name: 'Otávio', position: 'MF' },
      { name: 'Pedro Neto', position: 'FW' },
      { name: 'Diogo Jota', position: 'FW' }
    ],
    ITA: [
      { name: 'Gianluigi Donnarumma', position: 'GK' },
      { name: 'Jorginho', position: 'MF' },
      { name: 'Nicolò Barella', position: 'MF' },
      { name: 'Ciro Immobile', position: 'FW' },
      { name: 'Lorenzo Insigne', position: 'FW' },
      { name: 'Alessandro Bastoni', position: 'DF' },
      { name: 'Leonardo Bonucci', position: 'DF' },
      { name: 'Giorgio Chiellini', position: 'DF' },
      { name: 'Federico Chiesa', position: 'FW' },
      { name: 'Manuel Locatelli', position: 'MF' },
      { name: 'Alessandro Florenzi', position: 'DF' },
      { name: 'Gianluca Scamacca', position: 'FW' }
    ],
    NED: [
      { name: 'Virgil van Dijk', position: 'DF' },
      { name: 'Memphis Depay', position: 'FW' },
      { name: 'Frenkie de Jong', position: 'MF' },
      { name: 'Andries Noppert', position: 'GK' },
      { name: 'Cody Gakpo', position: 'FW' },
      { name: 'Denzel Dumfries', position: 'DF' },
      { name: ' Matthijs de Ligt', position: 'DF' },
      { name: 'Daley Blind', position: 'DF' },
      { name: 'Steven Bergwijn', position: 'FW' },
      { name: 'Steven Berghuis', position: 'MF' },
      { name: 'Davy Klaassen', position: 'MF' },
      { name: 'Wout Weghorst', position: 'FW' }
    ],
    BEL: [
      { name: 'Kevin De Bruyne', position: 'MF' },
      { name: 'Erling Haaland', position: 'FW' },
      { name: 'Romelu Lukaku', position: 'FW' },
      { name: 'Thibaut Courtois', position: 'GK' },
      { name: 'Youri Tielemans', position: 'MF' },
      { name: 'Jeremy Doku', position: 'FW' },
      { name: 'Leandro Trossard', position: 'FW' },
      { name: 'Romelu Alderweireld', position: 'DF' },
      { name: 'Jan Vertonghen', position: 'DF' },
      { name: 'Axel Witsel', position: 'MF' },
      { name: 'Charles De Ketelaere', position: 'FW' },
      { name: 'Dries Mertens', position: 'FW' }
    ],
    CRO: [
      { name: 'Luka Modrić', position: 'MF' },
      { name: 'Mateo Kovačić', position: 'MF' },
      { name: 'Marcelo Brozović', position: 'MF' },
      { name: 'Dominik Livaković', position: 'GK' },
      { name: 'Andrej Kramarić', position: 'FW' },
      { name: 'Ivan Perišić', position: 'FW' },
      { name: 'Josko Gvardiol', position: 'DF' },
      { name: 'Domagoj Vida', position: 'DF' },
      { name: 'Dejan Lovren', position: 'DF' },
      { name: 'Mario Mandžukić', position: 'FW' },
      { name: 'Ante Rebić', position: 'FW' },
      { name: 'Lovro Majer', position: 'MF' }
    ]
  };

  const starPlayerNames = ['Mbappé', 'Messi', 'Bellingham', 'Haaland'];

  Object.entries(playerData).forEach(([team, players]) => {
    players.forEach(player => {
      const rarity = starPlayerNames.some(name => player.name.includes(name))
        ? 'rare' : 'common';

      stickers.push({
        id: `player-${team}-${stickerNumber}`,
        number: stickerNumber++,
        name: player.name,
        team: team,
        type: 'player',
        playerCode: player.position,
        rarity
      });
    });
  });

  // Add Special Sticker cards (20 special cards)
  const specialCards: { name: string; type: 'special' | 'logo' | 'fifa'; isLegendary?: boolean }[] = [
    { name: 'Copa Mundial FIFA 2026', type: 'special' },
    { name: 'Legends Collection', type: 'special' },
    { name: 'Goalkeepers Elite', type: 'special' },
    { name: 'Young Stars Rising', type: 'special' },
    { name: 'Goal Machines', type: 'special' },
    { name: 'Playmaker Masters', type: 'special' },
    { name: 'Defensive Wall', type: 'special' },
    { name: 'Speedsters', type: 'special' },
    { name: 'Set Piece Specialists', type: 'special' },
    { name: 'Dream Team', type: 'special' },
    { name: 'Host Nation USA', type: 'special' },
    { name: 'Tournament Stars', type: 'special' },
    { name: 'Fifa World Cup 2026 Logo', type: 'logo' },
    { name: 'Official Match Ball', type: 'special' },
    { name: 'Stadium Highlights', type: 'special' },
    { name: 'Historic Moments', type: 'special' },
    { name: 'National Anthems', type: 'fifa' },
    { name: 'Fan Zone', type: 'fifa' },
    { name: 'Host Cities', type: 'fifa' },
    { name: 'Champion Crown', type: 'special', isLegendary: true }
  ];

  specialCards.forEach((card, index) => {
    const rarity = card.isLegendary ? 'legendary' :
                   index < 5 ? 'chrome' : 'rare';

    stickers.push({
      id: `special-${index + 1}`,
      number: stickerNumber++,
      name: card.name,
      type: card.type,
      rarity
    });
  });

  return stickers;
};

export const albumGroups: AlbumGroup[] = [
  {
    id: 'group-a',
    name: 'Grupo A - Estados Unidos',
    stickers: []
  },
  {
    id: 'group-b',
    name: 'Grupo B - México',
    stickers: []
  },
  {
    id: 'group-c',
    name: 'Grupo C - Argentina',
    stickers: []
  },
  {
    id: 'group-d',
    name: 'Grupo D - Brasil',
    stickers: []
  },
  {
    id: 'group-e',
    name: 'Grupo E - España',
    stickers: []
  },
  {
    id: 'group-f',
    name: 'Grupo F - Inglaterra',
    stickers: []
  },
  {
    id: 'group-g',
    name: 'Grupo G - Alemania',
    stickers: []
  },
  {
    id: 'group-h',
    name: 'Grupo H - Francia',
    stickers: []
  },
  {
    id: 'fifa-official',
    name: 'Oficiales FIFA',
    stickers: []
  },
  {
    id: 'specials',
    name: 'Stickers Especiales',
    stickers: []
  }
];

export const totalStickers = 993;