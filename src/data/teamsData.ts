import { Sticker, Team, Rarity, StickerType } from '../types';

interface PlayerDef {
  name: string;
  position: string;
}

interface TeamTemplate {
  code: string;
  name: string;
  group: string;
  flag: string;
  players: PlayerDef[];
}

const teamTemplates: TeamTemplate[] = [
  // ===== GRUPO A =====
  { code: 'MEX', name: 'México', group: 'A', flag: '🇲🇽', players: [
    { name: 'Hirving Lozano', position: 'DEL' }, { name: 'Santiago Giménez', position: 'DEL' },
    { name: 'Guillermo Ochoa', position: 'POR' }, { name: 'Edson Álvarez', position: 'MED' },
    { name: 'Andrés Guardado', position: 'MED' }, { name: 'Raúl Jiménez', position: 'DEL' },
    { name: 'César Montes', position: 'DEF' }, { name: 'Johan Vásquez', position: 'DEF' },
    { name: 'Luis Chávez', position: 'MED' }, { name: 'Orbelín Pineda', position: 'MED' },
    { name: 'Uriel Antuna', position: 'DEL' }, { name: 'Jorge Sánchez', position: 'DEF' },
    { name: 'Gerardo Arteaga', position: 'DEF' }, { name: 'Carlos Rodríguez', position: 'MED' },
    { name: 'Roberto Alvarado', position: 'DEL' }, { name: 'Julián Araujo', position: 'DEF' },
    { name: 'Luis Romo', position: 'MED' }, { name: 'Memo Ochoa', position: 'POR' }
  ]},
  { code: 'RSA', name: 'Sudáfrica', group: 'A', flag: '🇿🇦', players: [
    { name: 'Percy Tau', position: 'DEL' }, { name: 'Themba Zwane', position: 'MED' },
    { name: 'Ronwen Williams', position: 'POR' }, { name: 'Mothobi Mvala', position: 'MED' },
    { name: 'Teboho Mokoena', position: 'MED' }, { name: 'Evidence Makgopa', position: 'DEL' },
    { name: 'Aubrey Modiba', position: 'DEF' }, { name: 'Nyiko Mobbie', position: 'DEF' },
    { name: 'Siyanda Xulu', position: 'DEF' }, { name: 'Grant Kekana', position: 'DEF' },
    { name: 'Lyle Foster', position: 'DEL' }, { name: 'Sphephelo Sithole', position: 'MED' },
    { name: 'Oswin Appollis', position: 'DEL' }, { name: 'Bradley Cross', position: 'DEF' },
    { name: 'Khuliso Mudau', position: 'DEF' }, { name: 'Patrick Maswanganyi', position: 'MED' },
    { name: 'Relebohile Mofokeng', position: 'DEL' }, { name: 'Bruce Bvuma', position: 'POR' }
  ]},
  { code: 'KOR', name: 'Corea del Sur', group: 'A', flag: '🇰🇷', players: [
    { name: 'Son Heung-min', position: 'DEL' }, { name: 'Kim Min-jae', position: 'DEF' },
    { name: 'Lee Kang-in', position: 'MED' }, { name: 'Hwang Hee-chan', position: 'DEL' },
    { name: 'Kim Seung-gyu', position: 'POR' }, { name: 'Jung Woo-young', position: 'MED' },
    { name: 'Cho Gue-sung', position: 'DEL' }, { name: 'Park Yong-woo', position: 'MED' },
    { name: 'Seol Young-woo', position: 'DEF' }, { name: 'Kim Young-gwon', position: 'DEF' },
    { name: 'Lee Jae-sung', position: 'MED' }, { name: 'Paik Seung-ho', position: 'MED' },
    { name: 'Hong Hyun-seok', position: 'MED' }, { name: 'Kwak Kyung-keun', position: 'DEF' },
    { name: 'Cho Hyun-woo', position: 'POR' }, { name: 'Um Won-sang', position: 'DEL' },
    { name: 'Kim Jin-su', position: 'DEF' }, { name: 'Oh Hyeon-gyu', position: 'DEL' }
  ]},
  { code: 'CZE', name: 'República Checa', group: 'A', flag: '🇨🇿', players: [
    { name: 'Patrik Schick', position: 'DEL' }, { name: 'Tomáš Souček', position: 'MED' },
    { name: 'Vladimír Coufal', position: 'DEF' }, { name: 'Jaroslav Zelený', position: 'DEF' },
    { name: 'Jindřich Staněk', position: 'POR' }, { name: 'Antonín Barák', position: 'MED' },
    { name: 'Lukáš Provod', position: 'MED' }, { name: 'Adam Hložek', position: 'DEL' },
    { name: 'Jan Kuchta', position: 'DEL' }, { name: 'Michal Sadílek', position: 'MED' },
    { name: 'David Jurásek', position: 'DEF' }, { name: 'Tomáš Čvančara', position: 'DEL' },
    { name: 'Matěj Vydra', position: 'DEL' }, { name: 'Ladislav Krejčí', position: 'DEF' },
    { name: 'Ondřej Kúdela', position: 'DEF' }, { name: 'Lukáš Masopust', position: 'MED' },
    { name: 'Aleš Mandous', position: 'POR' }, { name: 'Tomáš Holeš', position: 'DEF' }
  ]},
  // ===== GRUPO B =====
  { code: 'CAN', name: 'Canadá', group: 'B', flag: '🇨🇦', players: [
    { name: 'Alphonso Davies', position: 'DEF' }, { name: 'Jonathan David', position: 'DEL' },
    { name: 'Cyle Larin', position: 'DEL' }, { name: 'Stephen Eustáquio', position: 'MED' },
    { name: 'Milan Borjan', position: 'POR' }, { name: 'Tajon Buchanan', position: 'DEL' },
    { name: 'Alistair Johnston', position: 'DEF' }, { name: 'Richie Laryea', position: 'DEF' },
    { name: 'Ismaël Koné', position: 'MED' }, { name: 'Kamal Miller', position: 'DEF' },
    { name: 'Liam Millar', position: 'DEL' }, { name: 'Junior Hoilett', position: 'MED' },
    { name: 'Samuel Piette', position: 'MED' }, { name: 'Jonathan Osorio', position: 'MED' },
    { name: 'Moïse Bombito', position: 'DEF' }, { name: 'Mathieu Choinière', position: 'MED' },
    { name: 'Jacob Shaffelburg', position: 'DEL' }, { name: 'Dayne St. Clair', position: 'POR' }
  ]},
  { code: 'BIH', name: 'Bosnia y Herzegovina', group: 'B', flag: '🇧🇦', players: [
    { name: 'Edin Džeko', position: 'DEL' }, { name: 'Miralem Pjanić', position: 'MED' },
    { name: 'Sead Kolašinac', position: 'DEF' }, { name: 'Rade Krunić', position: 'MED' },
    { name: 'Ibrahim Šehić', position: 'POR' }, { name: 'Luka Menalo', position: 'DEL' },
    { name: 'Haris Hajradinović', position: 'MED' }, { name: 'Adnan Kovačević', position: 'DEF' },
    { name: 'Amer Gojak', position: 'MED' }, { name: 'Ermin Bičakčić', position: 'DEF' },
    { name: 'Dennis Hadžikadunić', position: 'DEF' }, { name: 'Smail Prevljak', position: 'DEL' },
    { name: 'Anel Ahmedhodžić', position: 'DEF' }, { name: 'Benjamin Tašić', position: 'DEL' },
    { name: 'Nihad Mujakić', position: 'DEF' }, { name: 'Mario Vrančić', position: 'MED' },
    { name: 'Elvir Koljić', position: 'DEL' }, { name: 'Vladan Danilović', position: 'POR' }
  ]},
  { code: 'QAT', name: 'Qatar', group: 'B', flag: '🇶🇦', players: [
    { name: 'Akram Afif', position: 'DEL' }, { name: 'Almoez Ali', position: 'DEL' },
    { name: 'Hassan Al-Haydos', position: 'MED' }, { name: 'Boualem Khoukhi', position: 'DEF' },
    { name: 'Saad Al-Sheeb', position: 'POR' }, { name: 'Abdelkarim Hassan', position: 'DEF' },
    { name: 'Tarek Salman', position: 'DEF' }, { name: 'Ali Asad', position: 'MED' },
    { name: 'Mohammed Waad', position: 'MED' }, { name: 'Karim Boudiaf', position: 'MED' },
    { name: 'Ismaeel Mohammad', position: 'MED' }, { name: 'Yusuf Abdurisag', position: 'DEL' },
    { name: 'Musab Kheder', position: 'DEF' }, { name: 'Homam Ahmed', position: 'DEF' },
    { name: 'Bassam Al-Rawi', position: 'DEF' }, { name: 'Abdullah Al-Ahrak', position: 'MED' },
    { name: 'Mohamed Muntari', position: 'DEL' }, { name: 'Meshaal Barsham', position: 'POR' }
  ]},
  { code: 'SUI', name: 'Suiza', group: 'B', flag: '🇨🇭', players: [
    { name: 'Granit Xhaka', position: 'MED' }, { name: 'Manuel Akanji', position: 'DEF' },
    { name: 'Xherdan Shaqiri', position: 'DEL' }, { name: 'Yann Sommer', position: 'POR' },
    { name: 'Breel Embolo', position: 'DEL' }, { name: 'Ruben Vargas', position: 'DEL' },
    { name: 'Remo Freuler', position: 'MED' }, { name: 'Denis Zakaria', position: 'MED' },
    { name: 'Nico Elvedi', position: 'DEF' }, { name: 'Ricardo Rodríguez', position: 'DEF' },
    { name: 'Fabian Schär', position: 'DEF' }, { name: 'Noah Okafor', position: 'DEL' },
    { name: 'Djibril Sow', position: 'MED' }, { name: 'Michel Aebischer', position: 'MED' },
    { name: 'Silvan Widmer', position: 'DEF' }, { name: 'Zeki Amdouni', position: 'DEL' },
    { name: 'Jordan Lotomba', position: 'DEF' }, { name: 'Gregor Kobel', position: 'POR' }
  ]},
  // ===== GRUPO C =====
  { code: 'BRA', name: 'Brasil', group: 'C', flag: '🇧🇷', players: [
    { name: 'Neymar Jr.', position: 'DEL' }, { name: 'Vinícius Jr.', position: 'DEL' },
    { name: 'Rodrygo', position: 'DEL' }, { name: 'Alisson Becker', position: 'POR' },
    { name: 'Marquinhos', position: 'DEF' }, { name: 'Casemiro', position: 'MED' },
    { name: 'Raphinha', position: 'DEL' }, { name: 'Éder Militão', position: 'DEF' },
    { name: 'Bruno Guimarães', position: 'MED' }, { name: 'Gabriel Jesus', position: 'DEL' },
    { name: 'Lucas Paquetá', position: 'MED' }, { name: 'Danilo', position: 'DEF' },
    { name: 'Gabriel Martinelli', position: 'DEL' }, { name: 'Joelinton', position: 'MED' },
    { name: 'André', position: 'MED' }, { name: 'Wendell', position: 'DEF' },
    { name: 'Ederson', position: 'POR' }, { name: 'Savinho', position: 'DEL' }
  ]},
  { code: 'MAR', name: 'Marruecos', group: 'C', flag: '🇲🇦', players: [
    { name: 'Achraf Hakimi', position: 'DEF' }, { name: 'Hakim Ziyech', position: 'DEL' },
    { name: 'Yassine Bounou', position: 'POR' }, { name: 'Sofyan Amrabat', position: 'MED' },
    { name: 'Noussair Mazraoui', position: 'DEF' }, { name: 'Romain Saïss', position: 'DEF' },
    { name: 'Youssef En-Nesyri', position: 'DEL' }, { name: 'Azzeddine Ounahi', position: 'MED' },
    { name: 'Bilal El Khannous', position: 'MED' }, { name: 'Ayoub El Kaabi', position: 'DEL' },
    { name: 'Eliesse Ben Seghir', position: 'DEL' }, { name: 'Nayef Aguerd', position: 'DEF' },
    { name: 'Yahya Attiat-Allah', position: 'DEF' }, { name: 'Amine Harit', position: 'MED' },
    { name: 'Abdoulaye Sabo', position: 'DEL' }, { name: 'Ismael Saibari', position: 'MED' },
    { name: 'Zakaria Aboukhlal', position: 'DEL' }, { name: 'Munir Mohamdi', position: 'POR' }
  ]},
  { code: 'HAI', name: 'Haití', group: 'C', flag: '🇭🇹', players: [
    { name: 'Duckens Nazon', position: 'DEL' }, { name: 'Frantzdy Pierrot', position: 'DEL' },
    { name: 'Johnny Placide', position: 'POR' }, { name: 'Ricardo Adé', position: 'DEF' },
    { name: 'Carl Fred Sainté', position: 'MED' }, { name: 'Carnejy Antoine', position: 'DEL' },
    { name: 'Bryan Alceus', position: 'MED' }, { name: 'Andrew Jean-Baptiste', position: 'DEF' },
    { name: 'Alex Junior Christian', position: 'DEF' }, { name: 'Steeven Saba', position: 'MED' },
    { name: 'Mondy Prunier', position: 'DEF' }, { name: 'Léder Christophe', position: 'DEF' },
    { name: 'Kevin Lafrance', position: 'DEF' }, { name: 'Derrick Etienne', position: 'DEL' },
    { name: 'Jeppe Simonsen', position: 'MED' }, { name: 'Bendjy St-Preux', position: 'DEL' },
    { name: 'Francois Dulysse', position: 'DEF' }, { name: 'Josué Duverger', position: 'POR' }
  ]},
  { code: 'SCO', name: 'Escocia', group: 'C', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', players: [
    { name: 'Andy Robertson', position: 'DEF' }, { name: 'John McGinn', position: 'MED' },
    { name: 'Scott McTominay', position: 'MED' }, { name: 'Angus Gunn', position: 'POR' },
    { name: 'Kieran Tierney', position: 'DEF' }, { name: 'Che Adams', position: 'DEL' },
    { name: 'Ryan Christie', position: 'MED' }, { name: 'Billy Gilmour', position: 'MED' },
    { name: 'Grant Hanley', position: 'DEF' }, { name: 'Aaron Hickey', position: 'DEF' },
    { name: 'Lyndon Dykes', position: 'DEL' }, { name: 'Stuart Armstrong', position: 'MED' },
    { name: 'Lawrence Shankland', position: 'DEL' }, { name: 'Jack Hendry', position: 'DEF' },
    { name: 'Ryan Porteous', position: 'DEF' }, { name: 'Lewis Ferguson', position: 'MED' },
    { name: 'Nathan Patterson', position: 'DEF' }, { name: 'Liam Kelly', position: 'POR' }
  ]},
  // ===== GRUPO D =====
  { code: 'USA', name: 'Estados Unidos', group: 'D', flag: '🇺🇸', players: [
    { name: 'Christian Pulisic', position: 'DEL' }, { name: 'Weston McKennie', position: 'MED' },
    { name: 'Tyler Adams', position: 'MED' }, { name: 'Matt Turner', position: 'POR' },
    { name: 'Sergiño Dest', position: 'DEF' }, { name: 'Gio Reyna', position: 'MED' },
    { name: 'Tim Weah', position: 'DEL' }, { name: 'Folarin Balogun', position: 'DEL' },
    { name: 'Antonee Robinson', position: 'DEF' }, { name: 'Chris Richards', position: 'DEF' },
    { name: 'Ricardo Pepi', position: 'DEL' }, { name: 'Yunus Musah', position: 'MED' },
    { name: 'Cameron Carter-Vickers', position: 'DEF' }, { name: 'Brenden Aaronson', position: 'MED' },
    { name: 'Malik Tillman', position: 'MED' }, { name: 'Joe Scally', position: 'DEF' },
    { name: 'Josh Sargent', position: 'DEL' }, { name: 'Ethan Horvath', position: 'POR' }
  ]},
  { code: 'PAR', name: 'Paraguay', group: 'D', flag: '🇵🇾', players: [
    { name: 'Miguel Almirón', position: 'DEL' }, { name: 'Derlis González', position: 'DEL' },
    { name: 'Julio Enciso', position: 'DEL' }, { name: 'Gustavo Gómez', position: 'DEF' },
    { name: 'Carlos Coronel', position: 'POR' }, { name: 'Mathías Villasanti', position: 'MED' },
    { name: 'Ángel Romero', position: 'DEL' }, { name: 'Óscar Romero', position: 'MED' },
    { name: 'Junior Alonso', position: 'DEF' }, { name: 'Robert Rojas', position: 'DEF' },
    { name: 'Diego Gómez', position: 'MED' }, { name: 'Alan Núñez', position: 'DEF' },
    { name: 'Matías Rojas', position: 'MED' }, { name: 'Héctor Martínez', position: 'DEF' },
    { name: 'Ramón Sosa', position: 'DEL' }, { name: 'Fabrizio Peralta', position: 'MED' },
    { name: 'Blas Riveros', position: 'DEF' }, { name: 'Juan Espínola', position: 'POR' }
  ]},
  { code: 'AUS', name: 'Australia', group: 'D', flag: '🇦🇺', players: [
    { name: 'Mathew Ryan', position: 'POR' }, { name: 'Harry Souttar', position: 'DEF' },
    { name: 'Jackson Irvine', position: 'MED' }, { name: 'Craig Goodwin', position: 'DEL' },
    { name: 'Mitchell Duke', position: 'DEL' }, { name: 'Aziz Behich', position: 'DEF' },
    { name: 'Riley McGree', position: 'MED' }, { name: 'Connor Metcalfe', position: 'MED' },
    { name: 'Kye Rowles', position: 'DEF' }, { name: 'Miloš Degenek', position: 'DEF' },
    { name: 'Awer Mabil', position: 'DEL' }, { name: 'Keanu Baccus', position: 'MED' },
    { name: 'Cameron Burgess', position: 'DEF' }, { name: 'Jordan Bos', position: 'DEF' },
    { name: 'Samuel Silvera', position: 'DEL' }, { name: 'Nestory Irankunda', position: 'DEL' },
    { name: 'Mitch Langerak', position: 'POR' }, { name: 'Ryan Strain', position: 'DEF' }
  ]},
  { code: 'TUR', name: 'Turquía', group: 'D', flag: '🇹🇷', players: [
    { name: 'Hakan Çalhanoğlu', position: 'MED' }, { name: 'Cengiz Ünder', position: 'DEL' },
    { name: 'Çağlar Söyüncü', position: 'DEF' }, { name: 'Mert Müldür', position: 'DEF' },
    { name: 'Uğurcan Çakır', position: 'POR' }, { name: 'Orkun Kökçü', position: 'MED' },
    { name: 'Kaan Ayhan', position: 'DEF' }, { name: 'İrfan Can Kahveci', position: 'MED' },
    { name: 'Abdülkerim Bardakcı', position: 'DEF' }, { name: 'Kerem Aktürkoğlu', position: 'DEL' },
    { name: 'Kenan Yıldız', position: 'DEL' }, { name: 'Yunus Akgün', position: 'DEL' },
    { name: 'Salih Özcan', position: 'MED' }, { name: 'Ferdi Kadıoğlu', position: 'DEF' },
    { name: 'Okay Yokuşlu', position: 'MED' }, { name: 'Semih Kılıçsoy', position: 'DEL' },
    { name: 'Samet Akaydin', position: 'DEF' }, { name: 'Doğan Alemdar', position: 'POR' }
  ]},
  // ===== GRUPO E =====
  { code: 'GER', name: 'Alemania', group: 'E', flag: '🇩🇪', players: [
    { name: 'Jamal Musiala', position: 'MED' }, { name: 'Florian Wirtz', position: 'MED' },
    { name: 'Kai Havertz', position: 'DEL' }, { name: 'Manuel Neuer', position: 'POR' },
    { name: 'Antonio Rüdiger', position: 'DEF' }, { name: 'İlkay Gündoğan', position: 'MED' },
    { name: 'Joshua Kimmich', position: 'MED' }, { name: 'Leroy Sané', position: 'DEL' },
    { name: 'Jonathan Tah', position: 'DEF' }, { name: 'David Raum', position: 'DEF' },
    { name: 'Niclas Füllkrug', position: 'DEL' }, { name: 'Serge Gnabry', position: 'DEL' },
    { name: 'Robert Andrich', position: 'MED' }, { name: 'Robin Gosens', position: 'DEF' },
    { name: 'Nico Schlotterbeck', position: 'DEF' }, { name: 'Chris Führich', position: 'DEL' },
    { name: 'Marc-André ter Stegen', position: 'POR' }, { name: 'Aleksandar Pavlović', position: 'MED' }
  ]},
  { code: 'CUW', name: 'Curazao', group: 'E', flag: '🇨🇼', players: [
    { name: 'Leandro Bacuna', position: 'MED' }, { name: 'Charlison Benschop', position: 'DEL' },
    { name: 'Juriën Gaari', position: 'DEF' }, { name: 'Cuco Martina', position: 'DEF' },
    { name: 'Juninho Bacuna', position: 'MED' }, { name: 'Anthony van den Hurk', position: 'DEL' },
    { name: 'Rangelo Janga', position: 'DEL' }, { name: 'Blessing Eleke', position: 'DEL' },
    { name: 'Kenji Gorré', position: 'DEL' }, { name: 'Darryl Lachman', position: 'DEF' },
    { name: 'Shermar Martina', position: 'DEF' }, { name: 'Quentin Jakoba', position: 'MED' },
    { name: 'Godfried Roemeratoe', position: 'MED' }, { name: 'Nathangelo Markelo', position: 'DEF' },
    { name: 'Shanon Carmelia', position: 'MED' }, { name: 'Vurnon Anita', position: 'MED' },
    { name: 'Tyrick Bodak', position: 'POR' }, { name: 'Tristan Gooss', position: 'DEF' }
  ]},
  { code: 'CIV', name: 'Costa de Marfil', group: 'E', flag: '🇨🇮', players: [
    { name: 'Sébastien Haller', position: 'DEL' }, { name: 'Franck Kessié', position: 'MED' },
    { name: 'Nicolas Pépé', position: 'DEL' }, { name: 'Yahia Fofana', position: 'POR' },
    { name: 'Evan Ndicka', position: 'DEF' }, { name: 'Seko Fofana', position: 'MED' },
    { name: 'Wilfried Zaha', position: 'DEL' }, { name: 'Jean-Eudes Aholou', position: 'MED' },
    { name: 'Eric Bailly', position: 'DEF' }, { name: 'Willy Boly', position: 'DEF' },
    { name: 'Jérémie Boga', position: 'DEL' }, { name: 'Simon Adingra', position: 'DEL' },
    { name: 'Oumar Diakité', position: 'DEL' }, { name: 'Sery Bailly', position: 'DEF' },
    { name: 'Hamed Traorè', position: 'MED' }, { name: 'Max Gradel', position: 'DEL' },
    { name: 'Odilon Kossounou', position: 'DEF' }, { name: 'Badra Ali Sangaré', position: 'POR' }
  ]},
  { code: 'ECU', name: 'Ecuador', group: 'E', flag: '🇪🇨', players: [
    { name: 'Enner Valencia', position: 'DEL' }, { name: 'Pervis Estupiñán', position: 'DEF' },
    { name: 'Moisés Caicedo', position: 'MED' }, { name: 'Piero Hincapié', position: 'DEF' },
    { name: 'Willian Pacho', position: 'DEF' }, { name: 'Gonzalo Plata', position: 'DEL' },
    { name: 'Ángel Mena', position: 'DEL' }, { name: 'Alan Franco', position: 'MED' },
    { name: 'Carlos Gruezo', position: 'MED' }, { name: 'Jhegson Méndez', position: 'MED' },
    { name: 'Jeremy Sarmiento', position: 'DEL' }, { name: 'Kevin Rodríguez', position: 'DEL' },
    { name: 'Alexander Domínguez', position: 'POR' }, { name: 'Félix Torres', position: 'DEF' },
    { name: 'José Hurtado', position: 'DEF' }, { name: 'John Yeboah', position: 'DEL' },
    { name: 'Joao Quiñónez', position: 'DEF' }, { name: 'Moisés Ramírez', position: 'POR' }
  ]},
  // ===== GRUPO F =====
  { code: 'NED', name: 'Países Bajos', group: 'F', flag: '🇳🇱', players: [
    { name: 'Virgil van Dijk', position: 'DEF' }, { name: 'Frenkie de Jong', position: 'MED' },
    { name: 'Memphis Depay', position: 'DEL' }, { name: 'Cody Gakpo', position: 'DEL' },
    { name: 'Bart Verbruggen', position: 'POR' }, { name: 'Xavi Simons', position: 'MED' },
    { name: 'Denzel Dumfries', position: 'DEF' }, { name: 'Mats Wieffer', position: 'MED' },
    { name: 'Jurriën Timber', position: 'DEF' }, { name: 'Nathan Aké', position: 'DEF' },
    { name: 'Tijjani Reijnders', position: 'MED' }, { name: 'Daley Blind', position: 'DEF' },
    { name: 'Donyell Malen', position: 'DEL' }, { name: 'Lutsharel Geertruida', position: 'DEF' },
    { name: 'Joey Veerman', position: 'MED' }, { name: 'Wout Weghorst', position: 'DEL' },
    { name: 'Jeremie Frimpong', position: 'DEF' }, { name: 'Justin Bijlow', position: 'POR' }
  ]},
  { code: 'JPN', name: 'Japón', group: 'F', flag: '🇯🇵', players: [
    { name: 'Takehiro Tomiyasu', position: 'DEF' }, { name: 'Kaoru Mitoma', position: 'DEL' },
    { name: 'Wataru Endo', position: 'MED' }, { name: 'Daichi Kamada', position: 'MED' },
    { name: 'Shuichi Gonda', position: 'POR' }, { name: 'Ritsu Doan', position: 'DEL' },
    { name: 'Hidemasa Morita', position: 'MED' }, { name: 'Junya Ito', position: 'DEL' },
    { name: 'Ayase Ueda', position: 'DEL' }, { name: 'Takefusa Kubo', position: 'DEL' },
    { name: 'Koki Ogawa', position: 'DEL' }, { name: 'Ko Itakura', position: 'DEF' },
    { name: 'Hiroki Ito', position: 'DEF' }, { name: 'Yukinari Sugawara', position: 'DEF' },
    { name: 'Ao Tanaka', position: 'MED' }, { name: 'Keito Nakamura', position: 'DEL' },
    { name: 'Seiya Maikuma', position: 'DEF' }, { name: 'Daniel Schmidt', position: 'POR' }
  ]},
  { code: 'SWE', name: 'Suecia', group: 'F', flag: '🇸🇪', players: [
    { name: 'Alexander Isak', position: 'DEL' }, { name: 'Dejan Kulusevski', position: 'MED' },
    { name: 'Victor Lindelöf', position: 'DEF' }, { name: 'Robin Olsen', position: 'POR' },
    { name: 'Emil Forsberg', position: 'MED' }, { name: 'Ken Sema', position: 'DEL' },
    { name: 'Anthony Elanga', position: 'DEL' }, { name: 'Yan Couto', position: 'DEF' },
    { name: 'Hugo Larsson', position: 'MED' }, { name: 'Jens Cajuste', position: 'MED' },
    { name: 'Ludwig Augustinsson', position: 'DEF' }, { name: 'Isak Hien', position: 'DEF' },
    { name: 'Viktor Gyökeres', position: 'DEL' }, { name: 'Samuel Gustafson', position: 'MED' },
    { name: 'Gabriel Gudmundsson', position: 'DEF' }, { name: 'Jesper Karlström', position: 'MED' },
    { name: 'Mattias Svanberg', position: 'MED' }, { name: 'Kristoffer Nordfeldt', position: 'POR' }
  ]},
  { code: 'TUN', name: 'Túnez', group: 'F', flag: '🇹🇳', players: [
    { name: 'Wahbi Khazri', position: 'DEL' }, { name: 'Youssef Msakni', position: 'DEL' },
    { name: 'Ellyes Skhiri', position: 'MED' }, { name: 'Aymen Dahmen', position: 'POR' },
    { name: 'Montassar Talbi', position: 'DEF' }, { name: 'Ali Maâloul', position: 'DEF' },
    { name: 'Mohamed Ali Ben Romdhane', position: 'MED' }, { name: 'Anis Slimane', position: 'MED' },
    { name: 'Nader Ghandri', position: 'DEF' }, { name: 'Issam Jebali', position: 'DEL' },
    { name: 'Seifeddine Jaziri', position: 'DEL' }, { name: 'Aïssa Laïdouni', position: 'MED' },
    { name: 'Ali Abdi', position: 'DEF' }, { name: 'Dylan Bronn', position: 'DEF' },
    { name: 'Yassine Meriah', position: 'DEF' }, { name: 'Bechir Ben Saïd', position: 'POR' },
    { name: 'Hannibal Mejbri', position: 'MED' }, { name: 'Elias Achouri', position: 'DEL' }
  ]},
  // ===== GRUPO G =====
  { code: 'BEL', name: 'Bélgica', group: 'G', flag: '🇧🇪', players: [
    { name: 'Kevin De Bruyne', position: 'MED' }, { name: 'Romelu Lukaku', position: 'DEL' },
    { name: 'Kasper Schmeichel', position: 'POR' }, { name: 'Loïs Openda', position: 'DEL' },
    { name: 'Leandro Trossard', position: 'DEL' }, { name: 'Youri Tielemans', position: 'MED' },
    { name: 'Wout Faes', position: 'DEF' }, { name: 'Jeremy Doku', position: 'DEL' },
    { name: 'Amadou Onana', position: 'MED' }, { name: 'Arthur Theate', position: 'DEF' },
    { name: 'Orel Mangala', position: 'MED' }, { name: 'Charles De Ketelaere', position: 'DEL' },
    { name: 'Timothy Castagne', position: 'DEF' }, { name: 'Dodi Lukebakio', position: 'DEL' },
    { name: 'Zeno Debast', position: 'DEF' }, { name: 'Mads Hermansen', position: 'POR' },
    { name: 'Romain Saïss', position: 'DEF' }, { name: 'Johan Bakayoko', position: 'DEL' }
  ]},
  { code: 'EGY', name: 'Egipto', group: 'G', flag: '🇪🇬', players: [
    { name: 'Mohamed Salah', position: 'DEL' }, { name: 'Mohamed Elneny', position: 'MED' },
    { name: 'Mahmoud Trezeguet', position: 'DEL' }, { name: 'Ahmed Hegazi', position: 'DEF' },
    { name: 'Mohamed Abdelmonem', position: 'DEF' }, { name: 'Mohamed Sherif', position: 'DEL' },
    { name: 'Omar Marmoush', position: 'DEL' }, { name: 'Hamdi Fathi', position: 'MED' },
    { name: 'Zizo', position: 'MED' }, { name: 'Ahmed Sayed', position: 'MED' },
    { name: 'Emam Ashour', position: 'MED' }, { name: 'Mohamed Hany', position: 'DEF' },
    { name: 'Ali Gabr', position: 'DEF' }, { name: 'Mostafa Fathi', position: 'DEL' },
    { name: 'Mohamed Sobhi', position: 'POR' }, { name: 'Ayman Ashraf', position: 'DEF' },
    { name: 'Karim Hafez', position: 'DEF' }, { name: 'Mohamed Abou Gabal', position: 'POR' }
  ]},
  { code: 'IRN', name: 'Irán', group: 'G', flag: '🇮🇷', players: [
    { name: 'Mehdi Taremi', position: 'DEL' }, { name: 'Sardar Azmoun', position: 'DEL' },
    { name: 'Alireza Jahanbakhsh', position: 'DEL' }, { name: 'Alireza Beiranvand', position: 'POR' },
    { name: 'Ehsan Hajsafi', position: 'MED' }, { name: 'Saeid Ezatolahi', position: 'MED' },
    { name: 'Milad Mohammadi', position: 'DEF' }, { name: 'Majid Hosseini', position: 'DEF' },
    { name: 'Shoja Khalilzadeh', position: 'DEF' }, { name: 'Omid Noorafkan', position: 'MED' },
    { name: 'Saman Ghoddos', position: 'MED' }, { name: 'Ali Gholizadeh', position: 'DEL' },
    { name: 'Ramin Rezaeian', position: 'DEF' }, { name: 'Ahmad Nourollahi', position: 'MED' },
    { name: 'Hossein Kanaanizadegan', position: 'DEF' }, { name: 'Mohammad Mohebi', position: 'DEL' },
    { name: 'Ali Nemati', position: 'DEF' }, { name: 'Payam Niazmand', position: 'POR' }
  ]},
  { code: 'NZL', name: 'Nueva Zelanda', group: 'G', flag: '🇳🇿', players: [
    { name: 'Chris Wood', position: 'DEL' }, { name: 'Liberato Cacace', position: 'DEF' },
    { name: 'Joe Bell', position: 'MED' }, { name: 'Oli Sail', position: 'POR' },
    { name: 'Bill Tuiloma', position: 'DEF' }, { name: 'Clayton Lewis', position: 'MED' },
    { name: 'Michael Boxall', position: 'DEF' }, { name: 'Nando Pijnaker', position: 'DEF' },
    { name: 'Ben Old', position: 'MED' }, { name: 'Alex Rufer', position: 'MED' },
    { name: 'Eli Just', position: 'DEL' }, { name: 'Tim Payne', position: 'DEF' },
    { name: 'Andre De Jong', position: 'DEL' }, { name: 'Tyler Bindon', position: 'DEF' },
    { name: 'Finn Surman', position: 'DEF' }, { name: 'Ben Waine', position: 'DEL' },
    { name: 'Sarpreet Singh', position: 'MED' }, { name: 'Max Crocombe', position: 'POR' }
  ]},
  // ===== GRUPO H =====
  { code: 'ESP', name: 'España', group: 'H', flag: '🇪🇸', players: [
    { name: 'Lamine Yamal', position: 'DEL' }, { name: 'Pedri', position: 'MED' },
    { name: 'Rodri', position: 'MED' }, { name: 'Unai Simón', position: 'POR' },
    { name: 'Álvaro Morata', position: 'DEL' }, { name: 'Nico Williams', position: 'DEL' },
    { name: 'Dani Olmo', position: 'MED' }, { name: 'Cucurella', position: 'DEF' },
    { name: 'Aymeric Laporte', position: 'DEF' }, { name: 'Robin Le Normand', position: 'DEF' },
    { name: 'Fermín López', position: 'MED' }, { name: 'Gavi', position: 'MED' },
    { name: 'Mikel Merino', position: 'MED' }, { name: 'Álex Baena', position: 'MED' },
    { name: 'Dani Carvajal', position: 'DEF' }, { name: 'David Raya', position: 'POR' },
    { name: 'Joselu', position: 'DEL' }, { name: 'Pau Cubarsí', position: 'DEF' }
  ]},
  { code: 'CPV', name: 'Cabo Verde', group: 'H', flag: '🇨🇻', players: [
    { name: 'Ryan Mendes', position: 'DEL' }, { name: 'Jovane Cabral', position: 'DEL' },
    { name: 'Garry Rodrigues', position: 'DEL' }, { name: 'Josimar Rodrigues', position: 'POR' },
    { name: 'Logan Costa', position: 'DEF' }, { name: 'Dylan Tavares', position: 'DEF' },
    { name: 'Kenny Rocha', position: 'MED' }, { name: 'Diney Borges', position: 'MED' },
    { name: 'Roberto Lopes', position: 'DEF' }, { name: 'Gilson Tavares', position: 'DEL' },
    { name: 'Jamiro Monteiro', position: 'MED' }, { name: 'Willian', position: 'MED' },
    { name: 'Deroy Duarte', position: 'MED' }, { name: 'Vozinha', position: 'POR' },
    { name: 'Patrick Andrade', position: 'MED' }, { name: 'Carlos Embaló', position: 'DEL' },
    { name: 'Jeffry Fortes', position: 'DEF' }, { name: 'Thiago Semedo', position: 'DEF' }
  ]},
  { code: 'KSA', name: 'Arabia Saudita', group: 'H', flag: '🇸🇦', players: [
    { name: 'Salem Al-Dawsari', position: 'DEL' }, { name: 'Firas Al-Buraikan', position: 'DEL' },
    { name: 'Mohamed Kanno', position: 'MED' }, { name: 'Yasser Al-Shahrani', position: 'DEF' },
    { name: 'Ali Al-Bulaihi', position: 'DEF' }, { name: 'Saud Abdulhamid', position: 'DEF' },
    { name: 'Abdulellah Al-Malki', position: 'MED' }, { name: 'Fahad Al-Muwallad', position: 'DEL' },
    { name: 'Hassan Tambakti', position: 'DEF' }, { name: 'Nawaf Al-Aqidi', position: 'POR' },
    { name: 'Salman Al-Faraj', position: 'MED' }, { name: 'Sultan Al-Ghanam', position: 'DEF' },
    { name: 'Abdulrahman Ghareeb', position: 'MED' }, { name: 'Ayman Yahya', position: 'DEL' },
    { name: 'Saad Al-Najei', position: 'MED' }, { name: 'Mohammed Al-Owais', position: 'POR' },
    { name: 'Ali Lajami', position: 'DEF' }, { name: 'Muteb Al-Harbi', position: 'DEF' }
  ]},
  { code: 'URU', name: 'Uruguay', group: 'H', flag: '🇺🇾', players: [
    { name: 'Federico Valverde', position: 'MED' }, { name: 'Darwin Núñez', position: 'DEL' },
    { name: 'Ronald Araújo', position: 'DEF' }, { name: 'Sergio Rochet', position: 'POR' },
    { name: 'Manuel Ugarte', position: 'MED' }, { name: 'Facundo Pellistri', position: 'DEL' },
    { name: 'José María Giménez', position: 'DEF' }, { name: 'Mathías Olivera', position: 'DEF' },
    { name: 'Rodrigo Bentancur', position: 'MED' }, { name: 'Giorgian De Arrascaeta', position: 'MED' },
    { name: 'Nicolás De La Cruz', position: 'MED' }, { name: 'Maxi Araújo', position: 'DEL' },
    { name: 'Sebastián Cáceres', position: 'DEF' }, { name: 'Luis Suárez', position: 'DEL' },
    { name: 'Brian Rodríguez', position: 'DEL' }, { name: 'Emiliano Martínez', position: 'DEF' },
    { name: 'Lucas Olaza', position: 'DEF' }, { name: 'Franco Israel', position: 'POR' }
  ]},
  // ===== GRUPO I =====
  { code: 'FRA', name: 'Francia', group: 'I', flag: '🇫🇷', players: [
    { name: 'Kylian Mbappé', position: 'DEL' }, { name: 'Antoine Griezmann', position: 'DEL' },
    { name: 'Aurélien Tchouaméni', position: 'MED' }, { name: 'Mike Maignan', position: 'POR' },
    { name: 'William Saliba', position: 'DEF' }, { name: 'Ousmane Dembélé', position: 'DEL' },
    { name: 'Eduardo Camavinga', position: 'MED' }, { name: 'Dayot Upamecano', position: 'DEF' },
    { name: 'Theo Hernandez', position: 'DEF' }, { name: 'Jules Koundé', position: 'DEF' },
    { name: 'Bradley Barcola', position: 'DEL' }, { name: 'Warren Zaïre-Emery', position: 'MED' },
    { name: 'Youssouf Fofana', position: 'MED' }, { name: 'Randal Kolo Muani', position: 'DEL' },
    { name: 'Ibrahima Konaté', position: 'DEF' }, { name: 'Lucas Hernandez', position: 'DEF' },
    { name: 'Kingsley Coman', position: 'DEL' }, { name: 'Alphonse Areola', position: 'POR' }
  ]},
  { code: 'SEN', name: 'Senegal', group: 'I', flag: '🇸🇳', players: [
    { name: 'Sadio Mané', position: 'DEL' }, { name: 'Kalidou Koulibaly', position: 'DEF' },
    { name: 'Ismaïla Sarr', position: 'DEL' }, { name: 'Édouard Mendy', position: 'POR' },
    { name: 'Idrissa Gueye', position: 'MED' }, { name: 'Pape Matar Sarr', position: 'MED' },
    { name: 'Boulaye Dia', position: 'DEL' }, { name: 'Nampalys Mendy', position: 'MED' },
    { name: 'Krépin Diatta', position: 'MED' }, { name: 'Abdou Diallo', position: 'DEF' },
    { name: 'Moussa Niakhaté', position: 'DEF' }, { name: 'Iliman Ndiaye', position: 'DEL' },
    { name: 'Tanguy Nianzou', position: 'DEF' }, { name: 'Nicolas Jackson', position: 'DEL' },
    { name: 'Pathé Ciss', position: 'MED' }, { name: 'Pape Gueye', position: 'MED' },
    { name: 'Habib Diallo', position: 'DEL' }, { name: 'Mory Diaw', position: 'POR' }
  ]},
  { code: 'IRQ', name: 'Irak', group: 'I', flag: '🇮🇶', players: [
    { name: 'Mohamed Qasim', position: 'DEL' }, { name: 'Ali Adnan', position: 'DEF' },
    { name: 'Saad Natiq', position: 'DEF' }, { name: 'Jalal Hassan', position: 'POR' },
    { name: 'Amjed Attwan', position: 'MED' }, { name: 'Hussein Ali', position: 'DEF' },
    { name: 'Bashar Resan', position: 'MED' }, { name: 'Ibrahim Bayesh', position: 'MED' },
    { name: 'Mohammed Ali', position: 'DEL' }, { name: 'Manaf Younis', position: 'DEL' },
    { name: 'Ali Al-Hamadi', position: 'DEL' }, { name: 'Osama Rashid', position: 'MED' },
    { name: 'Rewan Amin', position: 'MED' }, { name: 'Omar Khribin', position: 'DEL' },
    { name: 'Mahdi Kamel', position: 'DEF' }, { name: 'Zidane Iqbal', position: 'MED' },
    { name: 'Hassan Al-Dawoodi', position: 'DEF' }, { name: 'Ahmad Basil', position: 'POR' }
  ]},
  { code: 'NOR', name: 'Noruega', group: 'I', flag: '🇳🇴', players: [
    { name: 'Erling Haaland', position: 'DEL' }, { name: 'Martin Ødegaard', position: 'MED' },
    { name: 'Morten Thorsby', position: 'MED' }, { name: 'Ørjan Nyland', position: 'POR' },
    { name: 'Stian Gregersen', position: 'DEF' }, { name: 'Leo Skiri Østigård', position: 'DEF' },
    { name: 'Ola Solbakken', position: 'DEL' }, { name: 'Jørgen Strand Larsen', position: 'DEL' },
    { name: 'Kristian Thorstvedt', position: 'MED' }, { name: 'Julian Ryerson', position: 'DEF' },
    { name: 'David Møller Wolfe', position: 'DEF' }, { name: 'Andreas Schjelderup', position: 'DEL' },
    { name: 'Sander Berge', position: 'MED' }, { name: 'Hugo Duro', position: 'DEF' },
    { name: 'Jesper Daland', position: 'DEF' }, { name: 'Johan Hove', position: 'MED' },
    { name: 'Antonio Nusa', position: 'DEL' }, { name: 'Mathias Dyngeland', position: 'POR' }
  ]},
  // ===== GRUPO J =====
  { code: 'ARG', name: 'Argentina', group: 'J', flag: '🇦🇷', players: [
    { name: 'Lionel Messi', position: 'DEL' }, { name: 'Julián Álvarez', position: 'DEL' },
    { name: 'Emiliano Martínez', position: 'POR' }, { name: 'Enzo Fernández', position: 'MED' },
    { name: 'Ángel Di María', position: 'DEL' }, { name: 'Cristian Romero', position: 'DEF' },
    { name: 'Alexis Mac Allister', position: 'MED' }, { name: 'Rodrigo De Paul', position: 'MED' },
    { name: 'Nicolás Otamendi', position: 'DEF' }, { name: 'Nahuel Molina', position: 'DEF' },
    { name: 'Leandro Paredes', position: 'MED' }, { name: 'Lautaro Martínez', position: 'DEL' },
    { name: 'Paulo Dybala', position: 'DEL' }, { name: 'Marcos Acuña', position: 'DEF' },
    { name: 'Germán Pezzella', position: 'DEF' }, { name: 'Gonzalo Montiel', position: 'DEF' },
    { name: 'Nicolás González', position: 'DEL' }, { name: 'Exequiel Palacios', position: 'MED' }
  ]},
  { code: 'ALG', name: 'Argelia', group: 'J', flag: '🇩🇿', players: [
    { name: 'Riyad Mahrez', position: 'DEL' }, { name: 'Ismaël Bennacer', position: 'MED' },
    { name: 'Islam Slimani', position: 'DEL' }, { name: 'Alexandre Oukidja', position: 'POR' },
    { name: 'Aïssa Mandi', position: 'DEF' }, { name: 'Ramzy Bensebaïni', position: 'DEF' },
    { name: 'Donis Avdijaj', position: 'DEL' }, { name: 'Houssem Aouar', position: 'MED' },
    { name: 'Yacine Brahimi', position: 'DEL' }, { name: 'Farid Boulaya', position: 'MED' },
    { name: 'Rayan Aït-Nouri', position: 'DEF' }, { name: 'Mohamed Amoura', position: 'DEL' },
    { name: 'Ahmed Touba', position: 'DEF' }, { name: 'Tahar Bouterbiat', position: 'MED' },
    { name: 'Billel Omrani', position: 'DEL' }, { name: 'Abdallah Said', position: 'MED' },
    { name: 'Zineddine Belaid', position: 'DEF' }, { name: 'Anthony Mandrea', position: 'POR' }
  ]},
  { code: 'AUT', name: 'Austria', group: 'J', flag: '🇦🇹', players: [
    { name: 'David Alaba', position: 'DEF' }, { name: 'Marko Arnautović', position: 'DEL' },
    { name: 'Marcel Sabitzer', position: 'MED' }, { name: 'Alexander Schlager', position: 'POR' },
    { name: 'Xaver Schlager', position: 'MED' }, { name: 'Konrad Laimer', position: 'MED' },
    { name: 'Nicolas Seiwald', position: 'MED' }, { name: 'Christoph Baumgartner', position: 'MED' },
    { name: 'Michael Gregoritsch', position: 'DEL' }, { name: 'Stefan Posch', position: 'DEF' },
    { name: 'Philipp Lienhart', position: 'DEF' }, { name: 'Kevin Danso', position: 'DEF' },
    { name: 'Roman Kerschbaum', position: 'MED' }, { name: 'Karim Onisiwo', position: 'DEL' },
    { name: 'Mathias Honsak', position: 'DEL' }, { name: 'Andreas Ulmer', position: 'DEF' },
    { name: 'Florian Grillitsch', position: 'MED' }, { name: 'Patrick Pentz', position: 'POR' }
  ]},
  { code: 'JOR', name: 'Jordania', group: 'J', flag: '🇯🇴', players: [
    { name: 'Mousa Al-Tamari', position: 'DEL' }, { name: 'Ali Al-Naimat', position: 'DEL' },
    { name: 'Yazan Al-Arab', position: 'DEF' }, { name: 'Yazeed Abu Layla', position: 'POR' },
    { name: 'Saeed Murjan', position: 'MED' }, { name: 'Mohammad Abu Hashish', position: 'DEF' },
    { name: 'Ihsan Haddad', position: 'DEF' }, { name: 'Nizar Al-Rashdan', position: 'MED' },
    { name: 'Saleh Ratib', position: 'MED' }, { name: 'Moath Al-Khaldi', position: 'DEL' },
    { name: 'Shehdeh Abu Abboud', position: 'DEL' }, { name: 'Fadi Awad', position: 'DEF' },
    { name: 'Abdallah Nassib', position: 'DEF' }, { name: 'Mahmoud Khadr', position: 'MED' },
    { name: 'Rashid Al-Bustami', position: 'DEL' }, { name: 'Ahmad Sariweh', position: 'MED' },
    { name: 'Thaer Bawab', position: 'DEL' }, { name: 'Ahmed Al-Zugheir', position: 'POR' }
  ]},
  // ===== GRUPO K =====
  { code: 'POR', name: 'Portugal', group: 'K', flag: '🇵🇹', players: [
    { name: 'Cristiano Ronaldo', position: 'DEL' }, { name: 'Bruno Fernandes', position: 'MED' },
    { name: 'Bernardo Silva', position: 'MED' }, { name: 'Diogo Costa', position: 'POR' },
    { name: 'Rúben Dias', position: 'DEF' }, { name: 'Rafael Leão', position: 'DEL' },
    { name: 'João Félix', position: 'DEL' }, { name: 'Rúben Neves', position: 'MED' },
    { name: 'Nuno Mendes', position: 'DEF' }, { name: 'João Cancelo', position: 'DEF' },
    { name: 'Otávio', position: 'MED' }, { name: 'Vitinha', position: 'MED' },
    { name: 'Gonçalo Ramos', position: 'DEL' }, { name: 'Diogo Jota', position: 'DEL' },
    { name: 'Pepe', position: 'DEF' }, { name: 'Nélson Semedo', position: 'DEF' },
    { name: 'Pedro Neto', position: 'DEL' }, { name: 'José Sá', position: 'POR' }
  ]},
  { code: 'CGO', name: 'República del Congo', group: 'K', flag: '🇨🇬', players: [
    { name: 'Silvère Ganvoula', position: 'DEL' }, { name: 'Guy Mbenza', position: 'DEL' },
    { name: 'Cedric NTountoun', position: 'MED' }, { name: 'Christoffer Mafoumbi', position: 'POR' },
    { name: 'Ravy Tsouka', position: 'DEF' }, { name: 'Arnold Bouka Moutou', position: 'DEF' },
    { name: 'Durel Avounou', position: 'MED' }, { name: 'Antoine Makoumbou', position: 'MED' },
    { name: 'Julis Koubemba', position: 'DEL' }, { name: 'Morgan Poaty', position: 'DEF' },
    { name: 'Bryan Ngwabije', position: 'DEF' }, { name: 'Merveil Ndockyt', position: 'MED' },
    { name: 'Berthrand Bozoué', position: 'DEF' }, { name: 'Roland Nkounkou', position: 'DEL' },
    { name: 'Ferebory Doré', position: 'MED' }, { name: 'Lavagnon Iké', position: 'DEL' },
    { name: 'Kevin Bissiki', position: 'DEF' }, { name: 'Sylvain Gbohouo', position: 'POR' }
  ]},
  { code: 'UZB', name: 'Uzbekistán', group: 'K', flag: '🇺🇿', players: [
    { name: 'Eldor Shomurodov', position: 'DEL' }, { name: 'Odiljon Hamrobekov', position: 'MED' },
    { name: 'Oston Urunov', position: 'DEL' }, { name: 'Utkir Yusupov', position: 'POR' },
    { name: 'Khusniddin Alikulov', position: 'DEF' }, { name: 'Rustam Ashurmatov', position: 'DEF' },
    { name: 'Otabek Shukurov', position: 'MED' }, { name: 'Jaloliddin Masharipov', position: 'DEL' },
    { name: 'Aziz Turgunboev', position: 'DEL' }, { name: 'Sherzod Nasrullaev', position: 'DEF' },
    { name: 'Hojimat Erkinov', position: 'DEL' }, { name: 'Kozim Rakhmanov', position: 'MED' },
    { name: 'Farrukh Sayfiyev', position: 'DEF' }, { name: 'Bobur Abdikholikov', position: 'DEL' },
    { name: 'Javokhir Sidikov', position: 'MED' }, { name: 'Abdukodir Khusanov', position: 'DEF' },
    { name: 'Shokhboz Umarov', position: 'MED' }, { name: 'Adkhamjon Nematov', position: 'POR' }
  ]},
  { code: 'COL', name: 'Colombia', group: 'K', flag: '🇨🇴', players: [
    { name: 'James Rodríguez', position: 'MED' }, { name: 'Luis Díaz', position: 'DEL' },
    { name: 'Rafael Santos Borré', position: 'DEL' }, { name: 'David Ospina', position: 'POR' },
    { name: 'Davinson Sánchez', position: 'DEF' }, { name: 'Juan Cuadrado', position: 'DEF' },
    { name: 'Mateus Uribe', position: 'MED' }, { name: 'Jéfferson Lerma', position: 'MED' },
    { name: 'Yerry Mina', position: 'DEF' }, { name: 'William Tesillo', position: 'DEF' },
    { name: 'Luis Muriel', position: 'DEL' }, { name: 'Johan Mojica', position: 'DEF' },
    { name: 'Jhon Arias', position: 'MED' }, { name: 'Carlos Cuesta', position: 'DEF' },
    { name: 'Ian Poveda', position: 'DEL' }, { name: 'Kevin Castaño', position: 'MED' },
    { name: 'Diego Valoyes', position: 'DEL' }, { name: 'Camilo Vargas', position: 'POR' }
  ]},
  // ===== GRUPO L =====
  { code: 'ENG', name: 'Inglaterra', group: 'L', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', players: [
    { name: 'Harry Kane', position: 'DEL' }, { name: 'Jude Bellingham', position: 'MED' },
    { name: 'Bukayo Saka', position: 'DEL' }, { name: 'Jordan Pickford', position: 'POR' },
    { name: 'Declan Rice', position: 'MED' }, { name: 'Phil Foden', position: 'MED' },
    { name: 'Cole Palmer', position: 'DEL' }, { name: 'John Stones', position: 'DEF' },
    { name: 'Kyle Walker', position: 'DEF' }, { name: 'Trent Alexander-Arnold', position: 'DEF' },
    { name: 'Marcus Rashford', position: 'DEL' }, { name: 'Kobbie Mainoo', position: 'MED' },
    { name: 'Mason Mount', position: 'MED' }, { name: 'Aaron Ramsdale', position: 'POR' },
    { name: 'Luke Shaw', position: 'DEF' }, { name: 'Ben Chilwell', position: 'DEF' },
    { name: 'Ollie Watkins', position: 'DEL' }, { name: 'Levi Colwill', position: 'DEF' }
  ]},
  { code: 'CRO', name: 'Croacia', group: 'L', flag: '🇭🇷', players: [
    { name: 'Luka Modrić', position: 'MED' }, { name: 'Mateo Kovačić', position: 'MED' },
    { name: 'Marcelo Brozović', position: 'MED' }, { name: 'Dominik Livaković', position: 'POR' },
    { name: 'Joško Gvardiol', position: 'DEF' }, { name: 'Andrej Kramarić', position: 'DEL' },
    { name: 'Ivan Perišić', position: 'DEL' }, { name: 'Mario Pašalić', position: 'DEL' },
    { name: 'Borna Sosa', position: 'DEF' }, { name: 'Josip Šutalo', position: 'DEF' },
    { name: 'Lovro Majer', position: 'MED' }, { name: 'Luka Sučić', position: 'MED' },
    { name: 'Bruno Petković', position: 'DEL' }, { name: 'Nikola Vlašić', position: 'MED' },
    { name: 'Martin Erlić', position: 'DEF' }, { name: 'Marko Livaja', position: 'DEL' },
    { name: 'Duje Ćaleta-Car', position: 'DEF' }, { name: 'Ivan Mamić', position: 'POR' }
  ]},
  { code: 'GHA', name: 'Ghana', group: 'L', flag: '🇬🇭', players: [
    { name: 'Mohammed Kudus', position: 'DEL' }, { name: 'Thomas Partey', position: 'MED' },
    { name: 'André Ayew', position: 'DEL' }, { name: 'Lawrence Ati-Zigi', position: 'POR' },
    { name: 'Tariq Lamptey', position: 'DEF' }, { name: 'Daniel Amartey', position: 'DEF' },
    { name: 'Salisu Mohammed', position: 'DEF' }, { name: 'Jordan Ayew', position: 'DEL' },
    { name: 'Iñaki Williams', position: 'DEL' }, { name: 'Kamaldeen Sulemana', position: 'DEL' },
    { name: 'Gideon Mensah', position: 'DEF' }, { name: 'Elisha Owusu', position: 'MED' },
    { name: 'Joseph Paintsil', position: 'DEL' }, { name: 'Abdul Fatawu', position: 'DEL' },
    { name: 'Jonathan Mensah', position: 'DEF' }, { name: 'Rashid Dauda', position: 'POR' },
    { name: 'Ernest Nuamah', position: 'DEL' }, { name: 'Alidu Seidu', position: 'DEF' }
  ]},
  { code: 'PAN', name: 'Panamá', group: 'L', flag: '🇵🇦', players: [
    { name: 'Fidel Escobar', position: 'DEF' }, { name: 'Ismael Díaz', position: 'DEL' },
    { name: 'Eric Davis', position: 'DEF' }, { name: 'José Luis Rodríguez', position: 'MED' },
    { name: 'Yoel Bárcenas', position: 'MED' }, { name: 'José Fajardo', position: 'DEL' },
    { name: 'Alberto Quintero', position: 'DEL' }, { name: 'Jovani Welch', position: 'MED' },
    { name: 'Andrés Andrade', position: 'DEF' }, { name: 'Roderick Miller', position: 'DEF' },
    { name: 'César Yanis', position: 'DEL' }, { name: 'Luis Mejía', position: 'POR' },
    { name: 'Carlos Harvey', position: 'MED' }, { name: 'Edward Cedeño', position: 'DEF' },
    { name: 'Freddy Góndola', position: 'DEL' }, { name: 'Jorge Gutiérrez', position: 'DEF' },
    { name: 'Azad Lozano', position: 'MED' }, { name: 'Orlando Mosquera', position: 'POR' }
  ]}
];

export const EXTRA_STICKER_NAMES = [
  'Jugador en Acción 1', 'Jugador en Acción 2', 'Jugador en Acción 3',
  'Jugador en Acción 4', 'Jugador en Acción 5', 'Jugador en Acción 6',
  'Jugador en Acción 7', 'Jugador en Acción 8', 'Jugador en Acción 9',
  'Jugador en Acción 10',  'Jugador en Acción 11',  'Jugador en Acción 12',
  'Jugador en Acción 13',  'Jugador en Acción 14',  'Jugador en Acción 15',
  'Jugador en Acción 16',  'Jugador en Acción 17',  'Jugador en Acción 18',
  'Jugador en Acción 19',  'Jugador en Acción 20'
];

const GROUP_COLORS_DATA: Record<string, { name: string; gradient: string; lightBg: string }> = {
  A: { name: 'Rojo', gradient: 'from-red-600 to-red-500', lightBg: 'bg-red-50' },
  B: { name: 'Azul', gradient: 'from-blue-600 to-blue-500', lightBg: 'bg-blue-50' },
  C: { name: 'Verde', gradient: 'from-green-600 to-green-500', lightBg: 'bg-green-50' },
  D: { name: 'Naranja', gradient: 'from-orange-600 to-orange-500', lightBg: 'bg-orange-50' },
  E: { name: 'Púrpura', gradient: 'from-purple-600 to-purple-500', lightBg: 'bg-purple-50' },
  F: { name: 'Rosa', gradient: 'from-pink-600 to-pink-500', lightBg: 'bg-pink-50' },
  G: { name: 'Teal', gradient: 'from-teal-600 to-teal-500', lightBg: 'bg-teal-50' },
  H: { name: 'Ámbar', gradient: 'from-amber-600 to-amber-500', lightBg: 'bg-amber-50' },
  I: { name: 'Cian', gradient: 'from-cyan-600 to-cyan-500', lightBg: 'bg-cyan-50' },
  J: { name: 'Lima', gradient: 'from-lime-600 to-lime-500', lightBg: 'bg-lime-50' },
  K: { name: 'Coral', gradient: 'from-rose-600 to-rose-500', lightBg: 'bg-rose-50' },
  L: { name: 'Índigo', gradient: 'from-indigo-600 to-indigo-500', lightBg: 'bg-indigo-50' },
};

function generateTeamStickers(template: TeamTemplate): Sticker[] {
  const stickers: Sticker[] = [];
  const groupColor = GROUP_COLORS_DATA[template.group];

  stickers.push({
    id: `${template.code}-1`,
    number: 1,
    name: `Escudo ${template.name}`,
    type: 'shield',
    rarity: 'rare',
    teamCode: template.code,
    teamName: template.name,
    teamFlag: template.flag
  });

  template.players.slice(0, 11).forEach((player, i) => {
    stickers.push({
      id: `${template.code}-${i + 2}`,
      number: i + 2,
      name: player.name,
      type: 'player',
      position: player.position,
      rarity: i === 0 ? 'rare' : 'common',
      teamCode: template.code,
      teamName: template.name,
      teamFlag: template.flag
    });
  });

  stickers.push({
    id: `${template.code}-13`,
    number: 13,
    name: `Foto de Grupo ${template.name}`,
    type: 'group',
    rarity: 'common',
    teamCode: template.code,
    teamName: template.name,
    teamFlag: template.flag
  });

  template.players.slice(11).forEach((player, i) => {
    stickers.push({
      id: `${template.code}-${i + 14}`,
      number: i + 14,
      name: player.name,
      type: 'player',
      position: player.position,
      rarity: 'common',
      teamCode: template.code,
      teamName: template.name,
      teamFlag: template.flag
    });
  });

  return stickers;
}

export const teamsData: Team[] = teamTemplates.map(t => ({
  code: t.code,
  name: t.name,
  group: t.group,
  flag: t.flag,
  stickers: generateTeamStickers(t),
  groupColor: GROUP_COLORS_DATA[t.group],
  color: GROUP_COLORS_DATA[t.group]?.gradient || 'from-green-600 to-green-500'
}));

export const introStickers: Sticker[] = [
  { id: 'INTRO-1', number: 1, name: 'Logo FIFA World Cup 2026', type: 'intro', rarity: 'holographic' },
  { id: 'INTRO-2', number: 2, name: 'Balón Oficial del Mundial', type: 'intro', rarity: 'holographic' },
  { id: 'INTRO-3', number: 3, name: 'Mascota del Torneo', type: 'intro', rarity: 'holographic' },
  { id: 'INTRO-4', number: 4, name: 'Trofeo de la Copa del Mundo', type: 'intro', rarity: 'holographic' },
  { id: 'INTRO-5', number: 5, name: 'Estadio Inaugural', type: 'intro', rarity: 'holographic' },
  { id: 'INTRO-6', number: 6, name: 'Ceremonia de Apertura', type: 'intro', rarity: 'holographic' },
  { id: 'INTRO-7', number: 7, name: 'Ciudades Anfitrionas', type: 'intro', rarity: 'holographic' },
  { id: 'INTRO-8', number: 8, name: 'Himno del Mundial', type: 'intro', rarity: 'holographic' },
  { id: 'INTRO-9', number: 9, name: 'Leyendas del Fútbol', type: 'intro', rarity: 'holographic' },
  { id: 'INTRO-10', number: 10, name: 'Mejor Jugador del Torneo', type: 'intro', rarity: 'holographic' },
  { id: 'INTRO-11', number: 11, name: 'Gol del Torneo', type: 'intro', rarity: 'holographic' },
  { id: 'INTRO-12', number: 12, name: 'Momentos Históricos', type: 'intro', rarity: 'holographic' },
  { id: 'INTRO-13', number: 13, name: 'Récords del Mundial', type: 'intro', rarity: 'holographic' },
  { id: 'INTRO-14', number: 14, name: 'Árbitros del Torneo', type: 'intro', rarity: 'holographic' },
  { id: 'INTRO-15', number: 15, name: 'Fan Zone', type: 'intro', rarity: 'holographic' },
  { id: 'INTRO-16', number: 16, name: 'Museo FIFA', type: 'intro', rarity: 'holographic' },
  { id: 'INTRO-17', number: 17, name: 'Cobertura Global', type: 'intro', rarity: 'holographic' },
  { id: 'INTRO-18', number: 18, name: 'Sostenibilidad', type: 'intro', rarity: 'holographic' },
  { id: 'INTRO-19', number: 19, name: 'Legado del Mundial', type: 'intro', rarity: 'holographic' },
  { id: 'INTRO-20', number: 20, name: 'FIFA Heritage', type: 'intro', rarity: 'holographic' }
];

export const cocaColaStickers: Sticker[] = [
  { id: 'CC-1', number: 1, name: 'Coca-Cola Logo Oficial', type: 'cocacola', rarity: 'common' },
  { id: 'CC-2', number: 2, name: 'World Cup Tour', type: 'cocacola', rarity: 'common' },
  { id: 'CC-3', number: 3, name: 'Fan Experience', type: 'cocacola', rarity: 'common' },
  { id: 'CC-4', number: 4, name: 'Trophy Tour', type: 'cocacola', rarity: 'rare' },
  { id: 'CC-5', number: 5, name: 'Sustainability', type: 'cocacola', rarity: 'common' },
  { id: 'CC-6', number: 6, name: 'Football Memories', type: 'cocacola', rarity: 'rare' },
  { id: 'CC-7', number: 7, name: 'Iconic Moments', type: 'cocacola', rarity: 'common' },
  { id: 'CC-8', number: 8, name: 'Player Messages', type: 'cocacola', rarity: 'common' },
  { id: 'CC-9', number: 9, name: 'Community Programs', type: 'cocacola', rarity: 'common' },
  { id: 'CC-10', number: 10, name: 'Partnership Banner', type: 'cocacola', rarity: 'common' },
  { id: 'CC-11', number: 11, name: 'Recycling Program', type: 'cocacola', rarity: 'common' },
  { id: 'CC-12', number: 12, name: 'Youth Tournament', type: 'cocacola', rarity: 'common' },
  { id: 'CC-13', number: 13, name: 'Official Partner', type: 'cocacola', rarity: 'rare' },
  { id: 'CC-14', number: 14, name: 'Coca-Cola Celebration', type: 'cocacola', rarity: 'common' }
];

const EXTRA_VARIANTS: { variant: 'normal' | 'bronze' | 'silver' | 'gold'; rarity: Rarity }[] = [
  { variant: 'normal', rarity: 'common' },
  { variant: 'bronze', rarity: 'bronze' },
  { variant: 'silver', rarity: 'silver' },
  { variant: 'gold', rarity: 'gold' }
];

export const extraStickers: Sticker[] = EXTRA_STICKER_NAMES.flatMap((name, i) =>
  EXTRA_VARIANTS.map(v => ({
    id: `EXTRA-${i + 1}-${v.variant.toUpperCase()}`,
    number: i + 1,
    name: `${name} (${v.variant === 'normal' ? 'Normal' : v.variant === 'bronze' ? 'Bronce' : v.variant === 'silver' ? 'Plata' : 'Oro'})`,
    type: 'extra' as StickerType,
    rarity: v.rarity,
    variant: v.variant
  }))
);

export const generateAllStickers = (): Sticker[] => {
  const allStickers: Sticker[] = [];

  teamsData.forEach(team => {
    team.stickers.forEach(sticker => {
      allStickers.push({ ...sticker });
    });
  });

  introStickers.forEach(sticker => {
    allStickers.push({ ...sticker });
  });

  cocaColaStickers.forEach(sticker => {
    allStickers.push({ ...sticker });
  });

  extraStickers.forEach(sticker => {
    allStickers.push({ ...sticker });
  });

  return allStickers;
};

export const getTeamByCode = (code: string): Team | undefined => {
  return teamsData.find(t => t.code === code);
};

export const getGroupTeams = (group: string): Team[] => {
  return teamsData.filter(t => t.group === group);
};

export const teamFlags: Record<string, string> = {};
teamTemplates.forEach(t => { teamFlags[t.code] = t.flag; });

export const totalTeamStickers = 48 * 20;
export const totalStickers = totalTeamStickers + introStickers.length + cocaColaStickers.length + extraStickers.length;

const FIFA_TO_FLAGSAPI: Record<string, string> = {
  MEX:'mx', RSA:'za', KOR:'kr', CZE:'cz', CAN:'ca', BIH:'ba', QAT:'qa',
  SUI:'ch', BRA:'br', MAR:'ma', HAI:'ht', SCO:'gb-sct', USA:'us', PAR:'py',
  AUS:'au', TUR:'tr', GER:'de', CUW:'cw', CIV:'ci', ECU:'ec', NED:'nl',
  JPN:'jp', SWE:'se', TUN:'tn', BEL:'be', EGY:'eg', IRN:'ir', NZL:'nz',
  ESP:'es', CPV:'cv', KSA:'sa', URU:'uy', FRA:'fr', SEN:'sn', IRQ:'iq',
  NOR:'no', ARG:'ar', ALG:'dz', AUT:'at', JOR:'jo', POR:'pt', CGO:'cg',
  UZB:'uz', COL:'co', ENG:'gb-eng', CRO:'hr', GHA:'gh', PAN:'pa'
};

export const getFlagUrl = (code: string): string => {
  const iso = FIFA_TO_FLAGSAPI[code] || code.slice(0, 2).toLowerCase();
  return `https://cdn.jsdelivr.net/gh/lipis/flag-icons@main/flags/4x3/${iso}.svg`;
};
