// Everything the pages say about the league lives here. Edit, then run: node build.mjs

// [city, nickname, stadium, place, lon, lat, shell, stripe, facemask, decal]
const rows = [
  ['Miami', 'Orcas', 'Pepsi Stadium / Khasan Field', 'Miami, FL', -80.19, 25.76, '#0d3b3e', '#ffffff', '#0b1517', 'O'],
  ['Charlotte', 'Plagues', "Lowe's Stadium", 'Charlotte, NC', -80.84, 35.23, '#5d6b1f', '#d9d3a0', '#23280d', 'P'],
  ['Alabama', 'Reds', 'USPS Stadium', 'Montgomery, AL', -86.3, 32.37, '#b3121d', '#ffffff', '#3a3d42', 'R'],
  ['Tampa Bay', 'Raptors', 'Tesla Stadium', 'Tampa, FL', -82.46, 27.95, '#e4572e', '#16302b', '#16302b', 'R'],
  ['Alaska', 'Dodgers', 'Nome Stadium', 'Nome, AK', -165.41, 64.5, '#1d4e89', '#f4d35e', '#f4d35e', 'D'],
  ['Chicago', 'Bishops', 'Flag Field', 'Chicago, IL', -87.63, 41.88, '#1a1a1d', '#d8b26e', '#d8b26e', 'B'],
  ['Green Bay', 'Ferns', 'Flake Stadium', 'Green Bay, WI', -88.02, 44.52, '#1f6f43', '#c8e26b', '#123d26', 'F'],
  ['Kansas City', 'Swift', 'Wind Field', 'Kansas City, KS', -94.63, 39.11, '#7cc4e8', '#16324f', '#16324f', 'S'],
  ['Los Angeles', 'Knives', 'IMDb Stadium', 'Inglewood, CA', -118.35, 33.96, '#c3c9ce', '#c9202e', '#22262b', 'K'],
  ['Washington', 'Frosts', 'FedExField', 'Landover, MD', -76.86, 38.91, '#eef5f8', '#2f7fb5', '#2f7fb5', 'F'],
  ['New York', 'Blades', 'HP Stadium', 'Elmont, NY', -73.71, 40.7, '#2b3a42', '#8fd3c6', '#8fd3c6', 'B'],
  ['Detroit', 'Abyss', 'Nebula Field', 'Detroit, MI', -83.05, 42.33, '#08203e', '#3f8fd2', '#3f8fd2', 'A'],
  ['Indiana', 'Icicles', 'Korrupt Alley', 'Indianapolis, IN', -86.16, 39.77, '#bfe3f2', '#0f4c75', '#0f4c75', 'I'],
  ['Houston', 'Kings', 'Guardian Stadium', 'Houston, TX', -95.37, 29.76, '#e8b023', '#7d1128', '#7d1128', 'K'],
  ['Minnesota', 'Drivers', 'KeyBank Field', 'St. Paul, MN', -93.09, 44.95, '#f2f2f2', '#d62828', '#1b1b1b', 'D'],
  ['Montana', 'Maniacs', 'Lexus Field', 'Helena, MT', -112.04, 46.59, '#f26a1b', '#1b2a41', '#1b2a41', 'M'],
  ['Denver', 'Destroyers', 'Microsoft Field', 'Denver, CO', -104.99, 39.74, '#5b6770', '#f58220', '#f58220', 'D'],
  ['Arizona', 'Ligers', 'Domino Field', 'Tucson, AZ', -110.97, 32.22, '#d9952b', '#3b1f0e', '#3b1f0e', 'L'],
  ['New York', 'Stars', 'Coke Stadium', 'Manhattan, NY', -73.97, 40.78, '#d7263d', '#ffffff', '#1b2a5b', 'S'],
  ['Jacksonville', 'Hurricanes', 'Interline Field', 'Jacksonville, FL', -81.66, 30.33, '#0f7173', '#f2a541', '#f2a541', 'H'],
  ['Concord', '46ers', 'adidas Field', 'Concord, NH', -71.54, 43.21, '#8c1c2b', '#e0c27b', '#e0c27b', '46'],
  ['Buffalo', 'Daggers', 'Under Armour Superdome', 'Niagara Falls, NY', -79.05, 43.09, '#123c9c', '#e5e8ec', '#8e98a5', 'D'],
  ['Boston', 'Tiles', 'Under Armour Field', 'Boston, MA', -71.06, 42.36, '#2a9d8f', '#f1ece2', '#264653', 'T'],
  ['Fort Worth', 'Cuts', 'Ferrari Superdome', 'Arlington, TX', -97.11, 32.74, '#14213d', '#d9dee6', '#b7bfca', 'C'],
  ['Cincinnati', 'Murderers', 'Indie Field', 'Cincinnati, OH', -84.51, 39.1, '#2a0d10', '#c1121f', '#c1121f', 'M'],
  ['Los Angeles', 'Airlets', 'IMDb Field', 'Inglewood, CA', -118.33, 33.95, '#f7c948', '#1b4f72', '#1b4f72', 'A'],
  ['Philadelphia', 'Blood', 'Crown Stadium', 'Philadelphia, PA', -75.17, 39.95, '#7a0c16', '#1b1b1b', '#1b1b1b', 'B'],
  ['Pittsburgh', 'Dolphins', 'Conrail Field', 'Pittsburgh, PA', -80, 40.44, '#f4b400', '#16191d', '#16191d', 'D'],
  ['Central City', 'Currents', 'Alcott Stadium', 'Omaha, NE', -95.94, 41.26, '#1976a3', '#f2e394', '#0f3e57', 'C'],
  ['Reno', 'Rats', 'Rat Field', 'Lake Tahoe, NV', -119.94, 39.1, '#6e6a64', '#e6a3a0', '#2a2826', 'R'],
  ['Seattle', 'Lasers', 'Maybach Field', 'Seattle, WA', -122.33, 47.61, '#ef3e36', '#0b2b26', '#0b2b26', 'L'],
];
export const teams = rows.map(([city, name, stadium, place, lon, lat, shell, stripe, mask, decal]) => ({
  id: (city + '-' + name).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  city, name, stadium, place, lon, lat, shell, stripe, mask, decal,
}));
export const team = (n) => teams.find((t) => t.name === n);

// Set `next` to a future date and a live countdown shows up by itself on the home and Ultimate Bowl pages.
export const next = { title: 'Ultimate Bowl 58', iso: '2024-06-15', day: 'June 15, 2024', a: 'Icicles', b: 'Knives' };

export const bowls = [
  { no: '58', when: 'June 15, 2024', a: 'Indiana Icicles', b: 'Los Angeles Knives', where: '', score: '' },
  { no: 'LVII', when: 'October 5, 2023', a: 'Miami Orcas', b: 'Reno Rats', where: 'Microsoft Field, Denver', score: '36–32' },
  { no: 'LI', when: 'November 11, 2022', a: 'Concord 46ers', b: 'Tampa Bay Sharks', where: 'Khasan Field', score: '' },
];

export const dates = [
  ['2024', 'Jun 15', 'Ultimate Bowl 58', 'Indiana Icicles vs Los Angeles Knives'],
  ['2023', 'Oct 5', 'Ultimate Bowl LVII', 'Miami Orcas vs Reno Rats, 12:30 PM, Microsoft Field, Denver'],
  ['2022', 'Nov 11', 'Ultimate Bowl LI', 'Concord 46ers vs Tampa Bay Sharks, 12:30 PM, Khasan Field'],
  ['2022', 'Apr 8', 'April Rock and Roll', 'The second one'],
  ['2021', 'Jul 2', 'Super Bowl', 'The next one after Super Bowl 51'],
  ['2021', 'May 25', 'CEO vote opens', 'Lukas Osborne or Russell Hernandez, until July 6'],
  ['2021', 'May 7', 'Super Bowl', 'Two in one year. Nobody stopped us.'],
  ['2021', 'Apr 23', 'Last SNFL regular season game', 'A Friday'],
  ['2021', 'Apr 2', 'April Rock and Roll', 'The first one'],
];

export const agents = [
  ['Hex King', 1], ['James Hontar', 1], ['Jameson Unks', 1], ['Isaiah Johnson', 1], ['John Douglas', 1],
  ['Doren Alpha', 0, 'Not available right now'], ['Patrick Veshaun', 0, 'May become a free agent. Not yet, though.'],
];
export const hiring = ['Tampa Bay Sharks', 'Baltimore Cubes', 'Kansas City Swift', 'Los Angeles Horns'];
export const leagues = ['FNFL', 'AFL', 'NFKL', 'SNFL', 'NKFL', 'KGSL', 'KNABL', 'QNABL', 'NBL', 'ANKFL', 'NJFKAL'];

export const hubs = [
  ['Seattle', 'Headquarters', '47.61° N', '47.613169,-122.342064'], ['Auckland', 'New Zealand', '36.86° S', '-36.86007,174.706121'],
  ['Melbourne', 'Australia', '37.97° S', '-37.974016,145.053135'], ['New York', 'New York', '40.70° N', '40.697852,-73.979681'],
  ['Los Angeles', 'California', '34.02° N', '34.02107,-118.411732'], ['San Diego', 'California', '32.83° N', '32.825025,-117.108978'],
  ['Fort Worth', 'Texas', '32.80° N', '32.80116,-97.289319'], ['Fort Lauderdale', 'Florida', '26.14° N', '26.141134,-80.145567'],
  ['Green Bay', 'Wisconsin', '44.52° N', '44.522968,-87.990495'], ['Untitled location', 'The Arctic Ocean', '83.21° N', '83.205583,-123.184861'],
];
