require('dotenv').config();
const bcrypt = require('bcrypt');
const { Sequelize } = require('sequelize');
const tmdb = require('../services/tmdbService');

// ─── Ensure MySQL database exists ───────────────────────────────
async function ensureDatabase() {
  const tmp = new Sequelize('', process.env.DB_USER, process.env.DB_PASS, {
    host: process.env.DB_HOST, dialect: 'mysql', logging: false,
  });
  try {
    await tmp.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`);
    console.log(`✅ Database "${process.env.DB_NAME}" ensured`);
  } catch (e) { console.error('❌ DB create failed:', e.message); }
  finally { await tmp.close(); }
}

// ─── Hardcoded TMDB posters for when no API key is available ────
function fallbackMovies(catMap) {
  const P = 'https://image.tmdb.org/t/p/w500';
  const B = 'https://image.tmdb.org/t/p/original';
  const V1 = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
  const V2 = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4';
  const V3 = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4';

  return [
    // ── USA / Hollywood ──
    { title:'The Dark Knight', description:'When the menace known as the Joker wreaks havoc on Gotham, Batman must accept one of the greatest tests to fight injustice.', thumbnail:`${P}/qJ2tW6WMUDux911BTUgMe1nX7Il.jpg`, banner:`${B}/nMKdUUepR0i5zn0y1T4CsSB5ez.jpg`, videoUrl:V1, rating:9.0, year:2008, popularity:980, duration:152, releaseDate:new Date('2008-07-18'), genres:JSON.stringify(['Action','Crime','Drama']), language:'en', country:'USA', director:'Christopher Nolan', cast:JSON.stringify(['Christian Bale','Heath Ledger','Aaron Eckhart']), featured:true, trending:true, categoryId:catMap['Action'], tmdbId:155 },
    { title:'Inception', description:'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into a CEO\'s mind.', thumbnail:`${P}/ljsZTbVsrQSqZgWeep2B1QiDKuh.jpg`, banner:`${B}/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg`, videoUrl:V2, rating:8.8, year:2010, popularity:950, duration:148, releaseDate:new Date('2010-07-16'), genres:JSON.stringify(['Action','Sci-Fi','Thriller']), language:'en', country:'USA', director:'Christopher Nolan', cast:JSON.stringify(['Leonardo DiCaprio','Joseph Gordon-Levitt','Elliot Page']), featured:true, trending:true, categoryId:catMap['Sci-Fi'], tmdbId:27205 },
    { title:'Interstellar', description:'Explorers travel through a wormhole in space to ensure humanity\'s survival.', thumbnail:`${P}/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg`, banner:`${B}/xJHokMbljvjADYdit5fK1DVfjko.jpg`, videoUrl:V3, rating:8.7, year:2014, popularity:940, duration:169, releaseDate:new Date('2014-11-07'), genres:JSON.stringify(['Adventure','Drama','Sci-Fi']), language:'en', country:'USA', director:'Christopher Nolan', cast:JSON.stringify(['Matthew McConaughey','Anne Hathaway','Jessica Chastain']), featured:true, trending:true, categoryId:catMap['Sci-Fi'], tmdbId:157336 },
    { title:'The Shawshank Redemption', description:'Two imprisoned men bond over years, finding solace and redemption through acts of common decency.', thumbnail:`${P}/9cjIGRQLI6fF1fmpBwfMfOd1KkR.jpg`, banner:`${B}/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg`, videoUrl:V1, rating:9.3, year:1994, popularity:920, duration:142, releaseDate:new Date('1994-09-23'), genres:JSON.stringify(['Drama']), language:'en', country:'USA', director:'Frank Darabont', cast:JSON.stringify(['Tim Robbins','Morgan Freeman']), featured:false, trending:false, categoryId:catMap['Drama'], tmdbId:278 },
    { title:'Avengers: Endgame', description:'The Avengers assemble once more to reverse Thanos\' actions and restore balance to the universe.', thumbnail:`${P}/or06FN3Dka5tukK1e9sl16pB3iy.jpg`, banner:`${B}/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg`, videoUrl:V2, rating:8.4, year:2019, popularity:970, duration:181, releaseDate:new Date('2019-04-26'), genres:JSON.stringify(['Action','Adventure','Drama']), language:'en', country:'USA', director:'Anthony Russo, Joe Russo', cast:JSON.stringify(['Robert Downey Jr.','Chris Evans','Scarlett Johansson']), featured:true, trending:true, categoryId:catMap['Action'], tmdbId:299534 },
    { title:'The Matrix', description:'A computer hacker discovers the true nature of his reality and his role in the war against its controllers.', thumbnail:`${P}/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg`, banner:`${B}/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg`, videoUrl:V3, rating:8.7, year:1999, popularity:890, duration:136, releaseDate:new Date('1999-03-31'), genres:JSON.stringify(['Action','Sci-Fi']), language:'en', country:'USA', director:'The Wachowskis', cast:JSON.stringify(['Keanu Reeves','Laurence Fishburne','Carrie-Anne Moss']), featured:false, trending:true, categoryId:catMap['Sci-Fi'], tmdbId:603 },
    { title:'Joker', description:'A mentally troubled stand-up comedian embarks on a downward spiral that leads to the creation of an iconic villain.', thumbnail:`${P}/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg`, banner:`${B}/n6bUvigpRFqSwmPp1m2YMDNq4Qs.jpg`, videoUrl:V1, rating:8.4, year:2019, popularity:910, duration:122, releaseDate:new Date('2019-10-04'), genres:JSON.stringify(['Crime','Drama','Thriller']), language:'en', country:'USA', director:'Todd Phillips', cast:JSON.stringify(['Joaquin Phoenix','Robert De Niro']), featured:false, trending:true, categoryId:catMap['Thriller'], tmdbId:475557 },
    { title:'Oppenheimer', description:'The story of J. Robert Oppenheimer and the creation of the atomic bomb during WWII.', thumbnail:`${P}/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg`, banner:`${B}/nb3xI8XI3w4pMVZ38VijbsyBqP4.jpg`, videoUrl:V2, rating:8.5, year:2023, popularity:960, duration:180, releaseDate:new Date('2023-07-21'), genres:JSON.stringify(['Biography','Drama','History']), language:'en', country:'USA', director:'Christopher Nolan', cast:JSON.stringify(['Cillian Murphy','Emily Blunt','Robert Downey Jr.']), featured:true, trending:true, categoryId:catMap['Drama'], tmdbId:872585 },
    { title:'Dune: Part Two', description:'Paul Atreides unites with the Fremen to seek revenge against the conspirators who destroyed his family.', thumbnail:`${P}/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg`, banner:`${B}/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg`, videoUrl:V3, rating:8.6, year:2024, popularity:955, duration:166, releaseDate:new Date('2024-03-01'), genres:JSON.stringify(['Action','Adventure','Sci-Fi']), language:'en', country:'USA', director:'Denis Villeneuve', cast:JSON.stringify(['Timothée Chalamet','Zendaya','Austin Butler']), featured:true, trending:true, categoryId:catMap['Sci-Fi'], tmdbId:693134 },
    { title:'Spider-Man: Across the Spider-Verse', description:'Miles Morales catapults across the multiverse, encountering a team of Spider-People.', thumbnail:`${P}/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg`, banner:`${B}/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg`, videoUrl:V1, rating:8.7, year:2023, popularity:930, duration:140, releaseDate:new Date('2023-06-02'), genres:JSON.stringify(['Animation','Action','Adventure']), language:'en', country:'USA', director:'Joaquim Dos Santos', cast:JSON.stringify(['Shameik Moore','Hailee Steinfeld','Oscar Isaac']), featured:false, trending:true, categoryId:catMap['Animation'], tmdbId:569094 },
    { title:'John Wick: Chapter 4', description:'John Wick uncovers a path to defeating The High Table but must face powerful new enemies.', thumbnail:`${P}/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg`, banner:`${B}/h8gHn0OzBoKcXnCmyXhcK4Fv1Vu.jpg`, videoUrl:V2, rating:7.7, year:2023, popularity:900, duration:169, releaseDate:new Date('2023-03-24'), genres:JSON.stringify(['Action','Crime','Thriller']), language:'en', country:'USA', director:'Chad Stahelski', cast:JSON.stringify(['Keanu Reeves','Donnie Yen']), featured:false, trending:true, categoryId:catMap['Action'], tmdbId:603692 },
    { title:'Everything Everywhere All at Once', description:'A middle-aged Chinese immigrant is swept into an insane multiverse adventure.', thumbnail:`${P}/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg`, banner:`${B}/fOy2Jurz9k6RnJnMUMRDAgBZz2N.jpg`, videoUrl:V3, rating:8.0, year:2022, popularity:880, duration:139, releaseDate:new Date('2022-03-25'), genres:JSON.stringify(['Action','Adventure','Comedy']), language:'en', country:'USA', director:'Daniel Kwan, Daniel Scheinert', cast:JSON.stringify(['Michelle Yeoh','Stephanie Hsu','Ke Huy Quan']), featured:false, trending:true, categoryId:catMap['Comedy'], tmdbId:545611 },

    // ── India / Bollywood ──
    { title:'RRR', description:'A fictitious story about two legendary revolutionaries fighting for India in the 1920s.', thumbnail:`${P}/nEufeZYpKOHU0fGNBMVBtdYXvmR.jpg`, banner:`${B}/tIX6j3NzadlY2hY0F0zB6y0Fmpe.jpg`, videoUrl:V1, rating:7.8, year:2022, popularity:880, duration:187, releaseDate:new Date('2022-03-25'), genres:JSON.stringify(['Action','Drama']), language:'hi', country:'India', director:'S.S. Rajamouli', cast:JSON.stringify(['N.T. Rama Rao Jr.','Ram Charan','Alia Bhatt']), featured:true, trending:true, categoryId:catMap['Action'], tmdbId:579974 },
    { title:'Dangal', description:'Former wrestler Mahavir Singh Phogat trains his daughters to become world-class female wrestlers.', thumbnail:`${P}/fYtHxTxlhzD4QWfEbrC1rypysQb.jpg`, banner:`${B}/z5IKAxiM2OCNr0AFLTu7mAbBPkx.jpg`, videoUrl:V2, rating:8.4, year:2016, popularity:850, duration:161, releaseDate:new Date('2016-12-23'), genres:JSON.stringify(['Action','Biography','Drama']), language:'hi', country:'India', director:'Nitesh Tiwari', cast:JSON.stringify(['Aamir Khan','Fatima Sana Shaikh']), featured:false, trending:false, categoryId:catMap['Drama'], tmdbId:360814 },
    { title:'3 Idiots', description:'Two friends search for their long-lost companion through memories of engineering college.', thumbnail:`${P}/66A9MqXOyVFCssoloscw79z8Tew.jpg`, banner:`${B}/dkLsJekpzwm2FNfi3raEDfkL7q3.jpg`, videoUrl:V3, rating:8.4, year:2009, popularity:860, duration:170, releaseDate:new Date('2009-12-25'), genres:JSON.stringify(['Comedy','Drama']), language:'hi', country:'India', director:'Rajkumar Hirani', cast:JSON.stringify(['Aamir Khan','R. Madhavan','Sharman Joshi']), featured:false, trending:false, categoryId:catMap['Comedy'], tmdbId:20453 },
    { title:'Jawan', description:'A high-octane action thriller where a common man driven by vengeance takes on the most powerful.', thumbnail:`${P}/jHJtjFKgJV0FyqkyWKsFYgpuFPP.jpg`, banner:`${B}/mTfh0LcHF5MRV5aCGSJiUGkUV7K.jpg`, videoUrl:V1, rating:7.2, year:2023, popularity:870, duration:169, releaseDate:new Date('2023-09-07'), genres:JSON.stringify(['Action','Thriller']), language:'hi', country:'India', director:'Atlee Kumar', cast:JSON.stringify(['Shah Rukh Khan','Nayanthara']), featured:false, trending:true, categoryId:catMap['Action'], tmdbId:843527 },

    // ── South Korea ──
    { title:'Parasite', description:'Greed and class discrimination threaten the newly formed symbiotic relationship between two families.', thumbnail:`${P}/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg`, banner:`${B}/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg`, videoUrl:V2, rating:8.6, year:2019, popularity:925, duration:132, releaseDate:new Date('2019-05-30'), genres:JSON.stringify(['Comedy','Drama','Thriller']), language:'ko', country:'South Korea', director:'Bong Joon-ho', cast:JSON.stringify(['Song Kang-ho','Lee Sun-kyun']), featured:true, trending:true, categoryId:catMap['Thriller'], tmdbId:496243 },
    { title:'Train to Busan', description:'While a zombie virus breaks out, passengers struggle to survive on the train from Seoul to Busan.', thumbnail:`${P}/dCiGksKBISahIkRUEe34CollPw4.jpg`, banner:`${B}/jcH4hIpYPoC4w4oO2XhGRMqFfMF.jpg`, videoUrl:V3, rating:7.6, year:2016, popularity:860, duration:118, releaseDate:new Date('2016-07-20'), genres:JSON.stringify(['Action','Horror','Thriller']), language:'ko', country:'South Korea', director:'Yeon Sang-ho', cast:JSON.stringify(['Gong Yoo','Ma Dong-seok']), featured:false, trending:false, categoryId:catMap['Horror'], tmdbId:396535 },
    { title:'Oldboy', description:'After 15 years of imprisonment, Oh Dae-su is released and embarks on a desperate quest for revenge.', thumbnail:`${P}/pWDtjs568ZfOTMbURQBYuT4Qxka.jpg`, banner:`${B}/x7rkKvYY0CkHIM47s1YJwcafxGR.jpg`, videoUrl:V1, rating:8.4, year:2003, popularity:830, duration:120, releaseDate:new Date('2003-11-21'), genres:JSON.stringify(['Action','Drama','Mystery']), language:'ko', country:'South Korea', director:'Park Chan-wook', cast:JSON.stringify(['Choi Min-sik','Yoo Ji-tae']), featured:false, trending:false, categoryId:catMap['Thriller'], tmdbId:670 },

    // ── Pakistan ──
    { title:'The Legend of Maula Jatt', description:'The greatest rivalry in Punjab\'s history. Maula Jatt takes on the ruthless Noori Natt.', thumbnail:`${P}/wh1ISnPYVqCzlYGOmLdqs82J3uA.jpg`, banner:`${B}/8p3bYKoVL3CMi7uboYLo3vVyIHH.jpg`, videoUrl:V2, rating:7.5, year:2022, popularity:780, duration:152, releaseDate:new Date('2022-10-13'), genres:JSON.stringify(['Action','Drama']), language:'ur', country:'Pakistan', director:'Bilal Lashari', cast:JSON.stringify(['Fawad Khan','Hamza Ali Abbasi','Mahira Khan']), featured:true, trending:true, categoryId:catMap['Action'], tmdbId:843241 },
    { title:'Khel Khel Mein', description:'Friends gather for dinner but secrets unravel when they play a phone-message sharing game.', thumbnail:`${P}/m5P8gGk5e2Kxn9bRDvpAC0eSvnR.jpg`, banner:`${B}/dJBsH0mA1kXHfLQK3n7ajvZZQwz.jpg`, videoUrl:V3, rating:6.8, year:2021, popularity:650, duration:128, releaseDate:new Date('2021-11-19'), genres:JSON.stringify(['Comedy','Drama']), language:'ur', country:'Pakistan', director:'Nabeel Qureshi', cast:JSON.stringify(['Sajal Aly','Bilal Abbas Khan']), featured:false, trending:false, categoryId:catMap['Comedy'] },

    // ── Japan ──
    { title:'Your Name', description:'Two strangers linked in a bizarre way must find each other before a comet destroys civilization.', thumbnail:`${P}/q719jXXEzOoYaps6babgKnONONX.jpg`, banner:`${B}/dIWwZW7dJJtqC6CgWzYkNVKIUm2.jpg`, videoUrl:V1, rating:8.4, year:2016, popularity:840, duration:106, releaseDate:new Date('2016-08-26'), genres:JSON.stringify(['Animation','Drama','Fantasy']), language:'ja', country:'Japan', director:'Makoto Shinkai', cast:JSON.stringify(['Ryunosuke Kamiki','Mone Kamishiraishi']), featured:false, trending:true, categoryId:catMap['Animation'], tmdbId:372058 },
    { title:'Spirited Away', description:'10-year-old Chihiro enters the world of spirits and must work in a bathhouse to free her parents.', thumbnail:`${P}/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg`, banner:`${B}/Ab8mkHmkYADjU7wQiOkia9BzGvS.jpg`, videoUrl:V2, rating:8.6, year:2001, popularity:870, duration:125, releaseDate:new Date('2001-07-20'), genres:JSON.stringify(['Animation','Adventure','Family']), language:'ja', country:'Japan', director:'Hayao Miyazaki', cast:JSON.stringify(['Rumi Hiiragi','Miyu Irino']), featured:false, trending:false, categoryId:catMap['Animation'], tmdbId:129 },

    // ── UK ──
    { title:'1917', description:'Two young soldiers must deliver a message to stop a doomed attack and save hundreds of lives.', thumbnail:`${P}/iZf0KyrE25z1sage4SYFDuE5vsA.jpg`, banner:`${B}/2WgieNR1tGHlpJUsolbVzbUbE1O.jpg`, videoUrl:V3, rating:8.3, year:2019, popularity:870, duration:119, releaseDate:new Date('2019-12-25'), genres:JSON.stringify(['Drama','War']), language:'en', country:'UK', director:'Sam Mendes', cast:JSON.stringify(['George MacKay','Dean-Charles Chapman']), featured:false, trending:false, categoryId:catMap['Drama'], tmdbId:530915 },
  ];
}

// ─── Main seed routine ──────────────────────────────────────────
async function runSeed() {
  try {
    await ensureDatabase();
    const { sequelize, User, Category, Movie, Music } = require('../models');
    await sequelize.sync({ force: true });
    console.log('✅ Tables synced');

    // Categories
    const cats = ['Action','Drama','Comedy','Horror','Sci-Fi','Romance','Thriller','Documentary','Animation','Music'];
    await Category.bulkCreate(cats.map(n => ({ name: n })), { ignoreDuplicates: true });
    const stored = await Category.findAll();
    const catMap = stored.reduce((m, c) => ({ ...m, [c.name]: c.id }), {});
    console.log('✅ Categories:', Object.keys(catMap).join(', '));

    // Admin user
    const pw = await bcrypt.hash('Admin@1234', 12);
    await User.findOrCreate({ where:{ email:'admin@netflixclone.local' }, defaults:{ email:'admin@netflixclone.local', password:pw, role:'admin' } });
    console.log('✅ Admin user ready');

    // ── MOVIES: Try TMDB API first, fallback to hardcoded ──
    let movieCount = 0;

    if (tmdb.hasApiKey()) {
      console.log('🌐 TMDB API key detected — fetching real movie data...');

      const [trending, popular, topRated] = await Promise.all([
        tmdb.fetchTrendingMovies(1),
        tmdb.fetchPopularMovies(1),
        tmdb.fetchTopRatedMovies(1),
      ]);

      // Merge & deduplicate by TMDB id
      const seen = new Set();
      const allResults = [];
      for (const item of [...trending, ...popular, ...topRated]) {
        if (!seen.has(item.id) && item.poster_path) {
          seen.add(item.id);
          allResults.push(item);
        }
      }

      console.log(`🌐 Got ${allResults.length} unique movies from TMDB`);

      // Mark first 10 trending items
      const trendingIds = new Set(trending.slice(0, 12).map(t => t.id));

      for (const raw of allResults) {
        const normalized = tmdb.normalizeMovie(raw);
        // Resolve categoryId from genre
        const catName = normalized.categoryName || 'Action';
        const resolvedCat = catMap[catName] || catMap['Action'] || 1;

        await Movie.findOrCreate({
          where: { tmdbId: raw.id },
          defaults: {
            ...normalized,
            categoryId: resolvedCat,
            trending: trendingIds.has(raw.id),
            featured: trendingIds.has(raw.id) && raw.vote_average >= 7.5,
          },
        });
        movieCount++;
      }
    } else {
      console.log('⚠️  No TMDB API key — using hardcoded movies with real TMDB posters');
      const movies = fallbackMovies(catMap);
      for (const m of movies) {
        await Movie.findOrCreate({ where:{ title: m.title }, defaults: m });
        movieCount++;
      }
    }
    console.log(`✅ ${movieCount} movies seeded`);

    // ── MUSIC ──
    const musicThumb = (id) => `https://picsum.photos/seed/music${id}/300/300`;
    const musicItems = [
      { title:'Blinding Lights', artist:'The Weeknd', albumCover:musicThumb(1), audioUrl:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', category:'Pop', country:'USA', duration:200, featured:true },
      { title:'Shape of You', artist:'Ed Sheeran', albumCover:musicThumb(2), audioUrl:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', category:'Pop', country:'UK', duration:233, featured:true },
      { title:'Bohemian Rhapsody', artist:'Queen', albumCover:musicThumb(3), audioUrl:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', category:'Rock', country:'UK', duration:354, featured:true },
      { title:'Dynamite', artist:'BTS', albumCover:musicThumb(4), audioUrl:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', category:'K-Pop', country:'South Korea', duration:199, featured:true },
      { title:'Tum Hi Ho', artist:'Arijit Singh', albumCover:musicThumb(5), audioUrl:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', category:'Bollywood', country:'India', duration:261, featured:true },
      { title:'Pasoori', artist:'Ali Sethi & Shae Gill', albumCover:musicThumb(6), audioUrl:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3', category:'Coke Studio', country:'Pakistan', duration:233, featured:true },
      { title:'Levitating', artist:'Dua Lipa', albumCover:musicThumb(7), audioUrl:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3', category:'Pop', country:'UK', duration:203, featured:false },
      { title:'Butter', artist:'BTS', albumCover:musicThumb(8), audioUrl:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', category:'K-Pop', country:'South Korea', duration:164, featured:false },
      { title:'Kal Ho Naa Ho', artist:'Sonu Nigam', albumCover:musicThumb(9), audioUrl:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3', category:'Bollywood', country:'India', duration:319, featured:false },
      { title:'Lose Yourself', artist:'Eminem', albumCover:musicThumb(10), audioUrl:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3', category:'Hip-Hop', country:'USA', duration:326, featured:true },
      { title:'Gangnam Style', artist:'PSY', albumCover:musicThumb(11), audioUrl:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3', category:'K-Pop', country:'South Korea', duration:219, featured:false },
      { title:'Dil Dil Pakistan', artist:'Vital Signs', albumCover:musicThumb(12), audioUrl:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3', category:'National', country:'Pakistan', duration:293, featured:false },
    ];
    for (const m of musicItems) {
      await Music.findOrCreate({ where:{ title:m.title, artist:m.artist }, defaults:m });
    }
    console.log(`✅ ${musicItems.length} music items seeded`);

    console.log('\n🎉 SEED COMPLETE!\n');
    process.exit(0);
  } catch (e) {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  }
}

runSeed();
